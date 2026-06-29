"use client";

import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { ProjectGalleryModal } from "@/components/ProjectGalleryModal";

interface HeroPhotoCollageProps {
  name: string;
  profileImage: string;
  lifePhotos?: string[];
}

export function HeroPhotoCollage({
  name,
  profileImage,
  lifePhotos = [],
}: HeroPhotoCollageProps) {
  const t = useTranslations("hero");
  const [profileError, setProfileError] = useState(false);
  const [hiddenLifePhotos, setHiddenLifePhotos] = useState<Set<string>>(new Set());
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryStartIndex, setGalleryStartIndex] = useState(0);

  const visibleLifePhotos = lifePhotos.filter((src) => !hiddenLifePhotos.has(src));

  const hideLifePhoto = (src: string) => {
    setHiddenLifePhotos((current) => new Set(current).add(src));
  };

  const openGallery = (index: number) => {
    setGalleryStartIndex(index);
    setGalleryOpen(true);
  };

  const renderLifePhoto = (src: string, index: number, className: string) => (
    <button
      key={src}
      type="button"
      onClick={() => openGallery(index)}
      className={`hero-photo-thumb group relative overflow-hidden bg-stone-200 ring-1 ring-stone-900/8 transition-all hover:ring-accent/40 ${className}`}
      aria-label={`${t("viewPhoto")} ${index + 1}`}
    >
      <Image
        src={src}
        alt={`${name} ${index + 1}`}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-105"
        sizes="104px"
        onError={() => hideLifePhoto(src)}
      />
      <span className="absolute inset-0 bg-stone-900/0 transition-colors group-hover:bg-stone-900/10" />
    </button>
  );

  return (
    <>
      <div className="hero-photo-cluster mx-auto w-full max-w-sm lg:mx-0 lg:max-w-none">
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-center md:gap-5 lg:justify-end">
          <div className="hero-photo-main relative shrink-0">
            {profileImage && !profileError ? (
              <div className="relative h-[18rem] w-[13.5rem] overflow-hidden rounded-2xl bg-stone-200 shadow-elevated ring-1 ring-stone-900/8 sm:h-[19rem] sm:w-[14.5rem]">
                <Image
                  src={profileImage}
                  alt={name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 768px) 216px, 232px"
                  priority
                  onError={() => setProfileError(true)}
                />
              </div>
            ) : (
              <div
                className="flex h-[18rem] w-[13.5rem] items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-white/80 text-3xl font-serif text-stone-400 sm:h-[19rem] sm:w-[14.5rem]"
                aria-hidden="true"
              >
                SC
              </div>
            )}
          </div>

          {visibleLifePhotos.length > 0 && (
            <>
              <div className="hidden w-[14rem] shrink-0 grid-cols-2 gap-3 md:grid">
                {visibleLifePhotos.map((src, index) =>
                  renderLifePhoto(src, index, "aspect-[4/5] cursor-pointer rounded-xl")
                )}
              </div>

              <div className="flex w-full gap-2.5 overflow-x-auto pb-1 md:hidden">
                {visibleLifePhotos.map((src, index) =>
                  renderLifePhoto(src, index, "h-32 w-24 shrink-0 cursor-pointer rounded-lg")
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {galleryOpen && visibleLifePhotos.length > 0 && (
        <ProjectGalleryModal
          title={t("lifeGalleryTitle")}
          images={visibleLifePhotos}
          initialIndex={galleryStartIndex}
          onClose={() => setGalleryOpen(false)}
        />
      )}
    </>
  );
}
