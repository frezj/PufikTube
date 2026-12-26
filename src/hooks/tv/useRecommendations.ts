import {useCallback, useEffect, useRef, useState} from "react";

import {
  createRecommendationFeed,
  type RecommendationFeed,
} from "./recommendationFeed";
import {createRecommendationSources} from "./recommendationSources";

import {useAccountContext} from "@/context/AccountContext";
import {useYoutubeTVContext} from "@/context/YoutubeContext";
import type {VideoData} from "@/extraction/Types";
import Logger from "@/utils/Logger";

const LOGGER = Logger.extend("RECOMMENDATIONS");

/** The data behind the endless "Pufik Recommend" screen. */
export default function useRecommendations() {
  const youtube = useYoutubeTVContext();
  const {loginSuccess} = useAccountContext();
  const feed = useRef<RecommendationFeed>(undefined);
  const [content, setContent] = useState<VideoData[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown>();

  const start = useCallback(async () => {
    if (!youtube) {
      setRefreshing(false);
      return;
    }

    const current = createRecommendationFeed(
      createRecommendationSources(youtube),
    );
    // Whatever an older feed still answers is dropped from here on.
    feed.current = current;
    setError(undefined);

    try {
      const videos = await current.next();
      if (feed.current === current) {
        setContent(videos);
      }
    } catch (reason) {
      if (feed.current === current) {
        LOGGER.warn("Error fetching recommendations: ", reason);
        setError(reason);
      }
    } finally {
      if (feed.current === current) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, [youtube]);

  // The stored account may be signed in after the session exists; what was
  // loaded before that is the feed of a signed-out user.
  useEffect(() => {
    start();
  }, [start, loginSuccess]);

  const fetchMore = useCallback(async () => {
    const current = feed.current;
    if (!current) {
      return;
    }

    const videos = await current.next();
    if (feed.current === current && videos.length > 0) {
      setContent(previous => [...previous, ...videos]);
    }
  }, []);

  const refresh = useCallback(() => {
    setRefreshing(true);
    start();
  }, [start]);

  return {
    content,
    fetchMore,
    refresh,
    refreshing,
    loading: loading || !youtube,
    error,
  };
}
