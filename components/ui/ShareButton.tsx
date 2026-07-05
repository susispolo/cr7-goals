"use client";

import { Share2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface ShareButtonProps {
  title: string;
  text: string;
  url?: string;
}

export default function ShareButton({ title, text, url }: ShareButtonProps) {
  const { t } = useLanguage();
  const shareUrl = url || (typeof window !== "undefined" ? window.location.href : "");

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url: shareUrl });
      } catch {
        // User cancelled or error
      }
    } else {
      await navigator.clipboard.writeText(`${title}\n${text}\n${shareUrl}`);
      alert(t.share.copied);
    }
  };

  return (
    <button onClick={handleShare} className="share-btn" aria-label={t.share.label}>
      <Share2 className="w-4 h-4" />
      <span>{t.share.label}</span>
    </button>
  );
}
