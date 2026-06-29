"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";

interface ProjectGalleryModalProps {
  title: string;
  images: string[];
  initialIndex?: number;
  onClose: () => void;
}

export function ProjectGalleryModal({
  title,
  images,
  initialIndex = 0,
  onClose,
}: ProjectGalleryModalProps) {
  const t = useTranslations("projects");
  const [index, setIndex] = useState(initialIndex);
  const [imageError, setImageError] = useState(false);

  const goPrev = useCallback(() => {
    setImageError(false);
    setIndex((current) => (current - 1 + images.length) % images.length);
  }, [images.length]);

  const goNext = useCallback(() => {
    setImageError(false);
    setIndex((current) => (current + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    setIndex(initialIndex);
    setImageError(false);
  }, [initialIndex, images]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose, goPrev, goNext]);

  const currentSrc = images[index];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-stone-950/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-stone-900/5 px-5 py-4">
          <div>
            <p className="font-serif text-base text-ink">{title}</p>
            <p className="mt-0.5 text-xs tracking-wide text-stone-400">
              {t("galleryCounter", { current: index + 1, total: images.length })}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-4 py-1.5 text-sm text-stone-500 transition-colors hover:bg-stone-900/5 hover:text-ink"
          >
            {t("galleryClose")}
          </button>
        </div>

        <div className="relative flex min-h-[240px] flex-1 items-center justify-center bg-stone-50 sm:min-h-[420px]">
          {!imageError ? (
            <Image
              src={currentSrc}
              alt={`${title} ${index + 1}`}
              width={1200}
              height={675}
              className="max-h-[60vh] w-auto max-w-full object-contain p-6"
              onError={() => setImageError(true)}
              priority
            />
          ) : (
            <p className="px-6 text-sm text-stone-400">{t("galleryImageMissing")}</p>
          )}

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-stone-900/10 bg-white px-3.5 py-2.5 text-sm shadow-soft transition-all hover:shadow-elevated"
                aria-label={t("galleryPrev")}
              >
                ←
              </button>
              <button
                type="button"
                onClick={goNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-stone-900/10 bg-white px-3.5 py-2.5 text-sm shadow-soft transition-all hover:shadow-elevated"
                aria-label={t("galleryNext")}
              >
                →
              </button>
            </>
          )}
        </div>

        {images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto border-t border-stone-900/5 bg-white p-4">
            {images.map((src, thumbIndex) => (
              <button
                key={src}
                type="button"
                onClick={() => {
                  setImageError(false);
                  setIndex(thumbIndex);
                }}
                className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                  thumbIndex === index
                    ? "border-accent shadow-sm"
                    : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image src={src} alt="" fill className="object-cover" sizes="96px" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
