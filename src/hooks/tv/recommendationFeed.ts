import type {ElementData, VideoData} from "@/extraction/Types";

/**
 * One response of a recommendation source. The loaders are the ways to get
 * more out of it; a response without loaders is a dead end.
 */
export interface RecommendationPage {
  /** Entries in reading order, not filtered yet. */
  items: ElementData[];
  /** The next page of the feed the response belongs to. */
  nextPage?: RecommendationLoader;
  /** The continuations of the single rows inside the response. */
  rows?: RecommendationLoader[];
}

export type RecommendationLoader = () => Promise<RecommendationPage>;

export interface RecommendationSources {
  /** First page of the account's home feed. */
  home: RecommendationLoader;
  /** Videos YouTube recommends next to the given one. */
  related: (video: VideoData) => Promise<RecommendationPage>;
}

export interface RecommendationFeed {
  /**
   * Loads the next batch of videos that were not in the feed before. An empty
   * batch means that there is nothing left. Rejects only when a request failed
   * and nothing could be loaded instead.
   */
  next: () => Promise<VideoData[]>;
}

export interface RecommendationFeedOptions {
  /**
   * New videos a batch should bring. A list asks for more only after its
   * length has changed, so a batch must never come back empty while there is
   * still something to load.
   */
  batchSize?: number;
  /** Upper limit of requests for one batch. */
  maxRequests?: number;
  /** After that many failures a source is given up. */
  maxAttempts?: number;
}

interface PendingLoader {
  load: RecommendationLoader;
  attempts: number;
}

/** From this share of its length on a video counts as watched. */
const WATCHED_SHARE = 0.9;

/**
 * Keeps plain videos. Shorts, mixes, playlists, and channels have their own
 * places in the app, and a video watched to the end is no recommendation.
 */
export function isRecommendedVideo(item: ElementData): item is VideoData {
  return (
    item.type === "video" &&
    Boolean(item.id) &&
    (item.thumbnailOverlays?.videoProgress ?? 0) < WATCHED_SHARE
  );
}

/**
 * An endless list of recommended videos.
 *
 * The home feed of the TV client ends after a few pages. To keep going, the
 * feed uses three sources, from the most to the least personal one: the pages
 * of the home feed, the continuations of its rows, and then the videos related
 * to the ones already shown. Every related video can be asked again, so the
 * last source practically never runs out.
 */
export function createRecommendationFeed(
  sources: RecommendationSources,
  {
    batchSize = 24,
    maxRequests = 6,
    maxAttempts = 3,
  }: RecommendationFeedOptions = {},
): RecommendationFeed {
  const pages: PendingLoader[] = [{load: sources.home, attempts: 0}];
  const rows: PendingLoader[] = [];
  const seeds: PendingLoader[] = [];
  const seen = new Set<string>();

  const request = async (queue: PendingLoader[]): Promise<VideoData[]> => {
    const pending = queue.shift()!;

    let page: RecommendationPage;
    try {
      page = await pending.load();
    } catch (error) {
      pending.attempts += 1;
      if (pending.attempts < maxAttempts) {
        queue.push(pending);
      }
      throw error;
    }

    if (page.nextPage) {
      pages.push({load: page.nextPage, attempts: 0});
    }
    page.rows?.forEach(load => rows.push({load, attempts: 0}));

    const fresh: VideoData[] = [];
    for (const item of page.items) {
      if (!isRecommendedVideo(item) || seen.has(item.id)) {
        continue;
      }
      seen.add(item.id);
      fresh.push(item);
      seeds.push({load: () => sources.related(item), attempts: 0});
    }
    return fresh;
  };

  const next = async () => {
    const batch: VideoData[] = [];
    let failure: {error: unknown} | undefined;

    for (
      let requests = 0;
      requests < maxRequests && batch.length < batchSize;
      requests += 1
    ) {
      const queue = [pages, rows, seeds].find(entry => entry.length > 0);
      if (!queue) {
        break;
      }

      try {
        batch.push(...(await request(queue)));
      } catch (error) {
        failure = {error};
      }
    }

    if (batch.length === 0 && failure) {
      throw failure.error;
    }
    return batch;
  };

  return {next};
}
