"use client";

import { useMemo, useState } from "react";

export type ListingGalleryPhoto = {
  url: string;
  alt: string | null;
  order: number;
};

function sortPhotos(photos: ListingGalleryPhoto[]) {
  return [...photos].sort((a, b) => a.order - b.order);
}

export function ListingGallery({
  coverImageUrl,
  photos
}: {
  coverImageUrl: string | null;
  photos: ListingGalleryPhoto[];
}) {
  const ordered = useMemo(() => sortPhotos(photos), [photos]);
  const initial = ordered.find((photo) => photo.url === coverImageUrl) ?? ordered[0] ?? null;

  const [selectedUrl, setSelectedUrl] = useState<string | null>(initial?.url ?? coverImageUrl);
  const selected = ordered.find((photo) => photo.url === selectedUrl) ?? initial;

  const thumbnails = ordered.length ? ordered : coverImageUrl ? [{ url: coverImageUrl, alt: null, order: 0 }] : [];

  if (!thumbnails.length) {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-600">
        No photos available.
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between gap-4">
        <div className="text-sm font-medium text-slate-900">Photos</div>
        {selected?.url ? (
          <a
            className="text-sm text-slate-600 underline-offset-2 hover:text-slate-900 hover:underline"
            href={selected.url}
            target="_blank"
            rel="noreferrer"
          >
            Open
          </a>
        ) : null}
      </div>

      <div className="mt-3 overflow-hidden rounded-md bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={selected?.url ?? thumbnails[0]!.url}
          alt={selected?.alt ?? "Listing photo"}
          className="h-[320px] w-full object-cover"
        />
      </div>

      <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-7">
        {thumbnails.slice(0, 14).map((photo) => {
          const isSelected = photo.url === (selected?.url ?? thumbnails[0]!.url);
          return (
            <button
              key={photo.url}
              type="button"
              onClick={() => setSelectedUrl(photo.url)}
              className={[
                "relative aspect-[4/3] overflow-hidden rounded-md border bg-slate-100 transition",
                isSelected ? "border-slate-900" : "border-slate-200 hover:border-slate-300"
              ].join(" ")}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.url} alt={photo.alt ?? "Listing thumbnail"} className="h-full w-full object-cover" />
            </button>
          );
        })}
      </div>
    </div>
  );
}

