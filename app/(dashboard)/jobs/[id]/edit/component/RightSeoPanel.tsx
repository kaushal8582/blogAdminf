import React from "react";
import SeoHealthCard from "./SeoHealthCard";
import SeoMetaCard from "./SeoMetaCard";
import KeywordChips from "./KeywordChips";
import SocialPreviewRow from "./SocialPreviewRow";
import FeaturedImageCard from "./FeaturedImageCard";

export default function RightSeoPanel() {
  return (
    <div className="space-y-4">
      <SeoHealthCard />
      <SeoMetaCard />
      <KeywordChips />
      <SocialPreviewRow />
      <FeaturedImageCard />
    </div>
  );
}
