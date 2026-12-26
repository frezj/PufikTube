import type {
  RecommendationLoader,
  RecommendationPage,
  RecommendationSources,
} from "./recommendationFeed";

import {
  parseArrayHorizontalData,
  parseObservedArray,
} from "@/extraction/ArrayExtraction";
import type {HorizontalData} from "@/extraction/ShelfExtraction";
import type {VideoData} from "@/extraction/Types";
import {
  type Helpers,
  HorizontalListContinuation,
  type Innertube,
  Parser,
  YTNodes,
  type YTTV,
} from "@/utils/Youtube";

type RowNode = YTNodes.HorizontalList | HorizontalListContinuation;

function hasContinuation(node: RowNode) {
  return node.is(HorizontalListContinuation)
    ? Boolean(node.continuation)
    : Boolean(node.continuations?.[0]?.continuation);
}

/** Loads the entries behind the end of a row, if it has any. */
function rowLoader(
  youtube: Innertube,
  node: RowNode,
): RecommendationLoader | undefined {
  if (!hasContinuation(node)) {
    return undefined;
  }

  return async () => {
    const result = await youtube.tv.fetchContinuationData(node);

    if (!result?.is(HorizontalListContinuation)) {
      return {items: []};
    }

    const more = rowLoader(youtube, result);
    return {
      items: result.items ? parseObservedArray(result.items) : [],
      rows: more ? [more] : [],
    };
  };
}

function shelvesToPage(
  youtube: Innertube,
  shelves: HorizontalData[],
): RecommendationPage {
  const rows = shelves
    // A row of shorts or playlists only continues with more of the same.
    .filter(shelf => shelf.parsedData.some(item => item.type === "video"))
    .map(shelf => {
      const node = shelf.originalNode;
      const content = node.is(YTNodes.Shelf) ? node.content : undefined;
      return content?.is(YTNodes.HorizontalList)
        ? rowLoader(youtube, content)
        : undefined;
    })
    .filter(loader => loader !== undefined);

  return {items: shelves.flatMap(shelf => shelf.parsedData), rows};
}

function homeToPage(
  youtube: Innertube,
  home: YTTV.HomeFeed,
): RecommendationPage {
  return {
    ...shelvesToPage(youtube, parseArrayHorizontalData(home.sections ?? [])),
    nextPage: home.has_continuation
      ? async () => homeToPage(youtube, await home.getContinuation())
      : undefined,
  };
}

/**
 * The videos YouTube shows below a video. Only the watch next data is
 * requested, so neither streams are resolved nor the watch history is touched.
 */
async function loadRelated(
  youtube: Innertube,
  video: VideoData,
): Promise<RecommendationPage> {
  const response = await new YTNodes.NavigationEndpoint({
    watchNextEndpoint: {videoId: video.id},
  }).call(youtube.actions, {client: "TV"});
  const contents = Parser.parseResponse(response.data).contents?.item();
  const sections: Helpers.YTNode[] = contents?.is(
    YTNodes.SingleColumnWatchNextResults,
  )
    ? (contents.pivot?.contents ?? [])
    : [];

  return shelvesToPage(youtube, parseArrayHorizontalData(sections));
}

/** Where the recommendations of an account come from on the TV client. */
export function createRecommendationSources(
  youtube: Innertube,
): RecommendationSources {
  return {
    home: async () => homeToPage(youtube, await youtube.tv.getHomeFeed()),
    related: video => loadRelated(youtube, video),
  };
}
