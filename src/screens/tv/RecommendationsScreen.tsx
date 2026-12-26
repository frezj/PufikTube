import React from "react";

import {SectionTitle} from "@/components/library/SectionTitle";
import useRecommendations from "@/hooks/tv/useRecommendations";
import {useTranslation} from "@/localization";
import {MediaFeed} from "@/ui/patterns";

/** Nothing but recommended videos, as a grid without an end. */
export default function RecommendationsScreen() {
  const {content, fetchMore, refresh, refreshing, loading, error} =
    useRecommendations();
  const {t} = useTranslation();

  return (
    <MediaFeed
      ListHeaderComponent={
        <SectionTitle title={t("navigation.recommendations")} />
      }
      error={error}
      items={content}
      loading={loading}
      onEndReached={fetchMore}
      onRefresh={refresh}
      onRetry={refresh}
      refreshing={refreshing}
      testID={"recommendations-feed"}
    />
  );
}
