import assert from "node:assert/strict";
import test from "node:test";

import {
  createRecommendationFeed,
  isRecommendedVideo,
} from "../src/hooks/tv/recommendationFeed.ts";

const video = (id, extra = {}) => ({id, type: "video", title: id, ...extra});
const videos = (prefix, count) =>
  Array.from({length: count}, (_, index) => video(`${prefix}${index}`));
const ids = batch => batch.map(item => item.id);
const noRelated = async () => ({items: []});

test("keeps only plain videos that were not watched to the end", () => {
  assert.ok(isRecommendedVideo(video("a")));
  assert.ok(
    isRecommendedVideo(video("a", {thumbnailOverlays: {videoProgress: 0.4}})),
  );
  assert.ok(
    !isRecommendedVideo(video("a", {thumbnailOverlays: {videoProgress: 1}})),
  );
  assert.ok(!isRecommendedVideo(video("")));
  for (const type of ["reel", "mix", "playlist", "channel"]) {
    assert.ok(!isRecommendedVideo({id: "a", type}), type);
  }
});

test("reads the home pages first, then their rows, then related videos", async () => {
  const requests = [];
  const load = (name, page) => async () => {
    requests.push(name);
    return page;
  };
  const feed = createRecommendationFeed(
    {
      home: load("home", {
        items: videos("home", 2),
        rows: [load("row", {items: videos("row", 2)})],
        nextPage: load("page 2", {items: videos("page", 2)}),
      }),
      related: async item => {
        requests.push(`related to ${item.id}`);
        return {items: videos(`${item.id}-`, 2)};
      },
    },
    {batchSize: 2},
  );

  assert.deepEqual(ids(await feed.next()), ["home0", "home1"]);
  assert.deepEqual(ids(await feed.next()), ["page0", "page1"]);
  assert.deepEqual(ids(await feed.next()), ["row0", "row1"]);
  assert.deepEqual(ids(await feed.next()), ["home0-0", "home0-1"]);
  assert.deepEqual(requests, ["home", "page 2", "row", "related to home0"]);
});

test("never shows a video twice and never ends a batch on duplicates", async () => {
  const feed = createRecommendationFeed(
    {
      home: async () => ({
        items: [video("a"), video("b"), video("a")],
        nextPage: async () => ({items: [video("b"), video("a")]}),
      }),
      related: async item => ({
        items: item.id === "a" ? [video("b")] : [video("a"), video("c")],
      }),
    },
    {batchSize: 1},
  );

  assert.deepEqual(ids(await feed.next()), ["a", "b"]);
  // The next page and the videos related to "a" bring nothing new, so the same
  // batch goes on until it has something that lengthens the list.
  assert.deepEqual(ids(await feed.next()), ["c"]);
});

test("keeps going for as long as related videos bring something new", async () => {
  let counter = 0;
  const feed = createRecommendationFeed({
    home: async () => ({items: videos("home", 5)}),
    related: async () => ({
      items: Array.from({length: 30}, () => video(`v${counter++}`)),
    }),
  });
  const shown = new Set();

  for (let batch = 0; batch < 100; batch += 1) {
    const items = ids(await feed.next());
    assert.ok(items.length > 0, `batch ${batch}`);
    items.forEach(id => shown.add(id));
  }
  assert.ok(shown.size >= 100 * 24);
});

test("answers an account without recommendations with an empty batch", async () => {
  const feed = createRecommendationFeed({
    home: async () => ({items: []}),
    related: noRelated,
  });

  assert.deepEqual(await feed.next(), []);
  assert.deepEqual(await feed.next(), []);
});

test("skips a failing source as long as another one delivers", async () => {
  const feed = createRecommendationFeed(
    {
      home: async () => ({
        items: videos("home", 2),
        rows: [
          async () => {
            throw new Error("broken row");
          },
          async () => ({items: videos("row", 2)}),
        ],
      }),
      related: noRelated,
    },
    {batchSize: 2},
  );

  await feed.next();
  assert.deepEqual(ids(await feed.next()), ["row0", "row1"]);
});

test("reports a failure and loads the same page once it works again", async () => {
  let online = false;
  const feed = createRecommendationFeed(
    {
      home: async () => {
        if (!online) {
          throw new Error("offline");
        }
        return {items: videos("home", 2)};
      },
      related: noRelated,
    },
    {maxRequests: 1},
  );

  await assert.rejects(feed.next(), /offline/);
  online = true;
  assert.deepEqual(ids(await feed.next()), ["home0", "home1"]);
});
