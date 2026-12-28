"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useReveal } from "@/hooks/useReveal";
import {
  albums,
  allUniquePhotos,
  getAlbum,
  parseGalleryHash,
  photoCountLabel,
  scrollGalleryTarget,
  TOTAL_PHOTO_COUNT,
  type AlbumId,
  type GalleryPhoto,
} from "@/lib/gallery";

type AlbumFilter = AlbumId | "all";

export default function Gallery() {
  const revealRef = useReveal<HTMLDivElement>();
  const [activeAlbum, setActiveAlbum] = useState<AlbumFilter>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const uniquePhotos = useMemo(() => allUniquePhotos(), []);

  const lightboxPhotos: GalleryPhoto[] = useMemo(() => {
    if (activeAlbum === "all") return uniquePhotos;
    return getAlbum(activeAlbum).photos;
  }, [activeAlbum, uniquePhotos]);

  const selectAlbum = useCallback((album: AlbumFilter, updateHash = true) => {
    setActiveAlbum(album);
    setActiveIndex(null);
    if (!updateHash || typeof window === "undefined") return;
    const hash = album === "all" ? "#gallery" : `#gallery/${album}`;
    if (window.location.hash !== hash) {
      window.history.replaceState(null, "", hash);
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parseGalleryHash(window.location.hash);
      if (!parsed) return;
      setActiveAlbum(parsed);
      setActiveIndex(null);
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);
    window.addEventListener("piccolinas:gallery", syncFromHash);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("popstate", syncFromHash);
      window.removeEventListener("piccolinas:gallery", syncFromHash);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.location.hash.startsWith("#gallery")) return;
    const timer = window.setTimeout(() => {
      scrollGalleryTarget(activeAlbum);
    }, 40);
    return () => window.clearTimeout(timer);
  }, [activeAlbum]);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => {
    setActiveIndex((i) =>
      i === null ? null : (i - 1 + lightboxPhotos.length) % lightboxPhotos.length
    );
  }, [lightboxPhotos.length]);
  const next = useCallback(() => {
    setActiveIndex((i) =>
      i === null ? null : (i + 1) % lightboxPhotos.length
    );
  }, [lightboxPhotos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handler);
    };
  }, [activeIndex, close, prev, next]);

  const openPhoto = (photos: GalleryPhoto[], src: string) => {
    const index = photos.findIndex((photo) => photo.src === src);
    if (index >= 0) setActiveIndex(index);
  };

  return (
    <section id="gallery" className="gallery-section">
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div ref={revealRef} data-reveal style={{ textAlign: "center", marginBottom: activeAlbum === "all" ? 40 : 24 }}>
          <span className="section-eyebrow">Photo Albums</span>
          <h2 className="section-title" style={{ marginBottom: 16, color: "#FDF8F0" }}>
            Browse Every <em style={{ color: "#C9A84C" }}>Album</em>
          </h2>
          {activeAlbum === "all" && (
            <p className="section-subtitle" style={{ color: "rgba(253,248,240,0.65)" }}>
              Tap an album to see every photo in that collection. Tap any picture
              to open it full screen, then swipe or use the arrows to move through the album.
            </p>
          )}
        </div>

        <div className="album-tabs" role="tablist" aria-label="Photo albums">
          <AlbumTab
            label="All"
            count={TOTAL_PHOTO_COUNT}
            active={activeAlbum === "all"}
            onClick={() => selectAlbum("all")}
          />
          {albums.map((album) => (
            <AlbumTab
              key={album.id}
              label={album.title}
              count={album.photos.length}
              active={activeAlbum === album.id}
              onClick={() => selectAlbum(album.id)}
            />
          ))}
        </div>

        {activeAlbum === "all" ? (
          <div className="album-stack">
            {albums.map((album) => (
              <AlbumGroup
                key={album.id}
                title={album.title}
                subtitle={album.subtitle}
                photos={album.photos}
                onOpenAlbum={() => selectAlbum(album.id)}
                onOpenPhoto={(src) => {
                  selectAlbum(album.id, true);
                  const index = album.photos.findIndex((photo) => photo.src === src);
                  if (index >= 0) setActiveIndex(index);
                }}
              />
            ))}
          </div>
        ) : (
          <SelectedAlbum
            albumId={activeAlbum}
            onBack={() => selectAlbum("all")}
            onOpenPhoto={(src) => openPhoto(getAlbum(activeAlbum).photos, src)}
          />
        )}
      </div>

      {activeIndex !== null && lightboxPhotos[activeIndex] && (
        <div
          className="gallery-lightbox"
          onClick={close}
          onTouchStart={(e) => {
            touchStartX.current = e.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
            if (Math.abs(dx) > 40) {
              if (dx < 0) next();
              else prev();
            }
            touchStartX.current = null;
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
        >
          <button type="button" className="lightbox-close" onClick={close}>
            Close
          </button>

          <button
            type="button"
            className="lightbox-nav lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous photo"
          >
            ‹
          </button>

          <button
            type="button"
            className="lightbox-nav lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next photo"
          >
            ›
          </button>

          <div className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
            <Image
              src={lightboxPhotos[activeIndex].src}
              alt={lightboxPhotos[activeIndex].alt}
              fill
              sizes="100vw"
              style={{ objectFit: "contain" }}
              priority
            />
          </div>

          <div className="lightbox-meta">
            <span>
              {activeIndex + 1} / {lightboxPhotos.length}
            </span>
            <p>{lightboxPhotos[activeIndex].alt}</p>
          </div>
        </div>
      )}

      <style>{`
        .gallery-section {
          padding: 120px 40px;
          background: rgba(4,3,1,0.45);
          scroll-margin-top: 84px;
        }
        .album-tabs {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 8px;
          margin-bottom: 40px;
        }
        .album-tab {
          font-family: 'Cinzel', serif;
          font-size: 10px;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          padding: 10px 14px;
          background: transparent;
          color: rgba(253,248,240,0.55);
          border: 1px solid rgba(201,168,76,0.22);
          cursor: pointer;
          transition: all 0.25s ease;
          user-select: none;
          -webkit-user-select: none;
        }
        .album-tab span {
          color: #C9A84C;
          margin-left: 6px;
        }
        .album-tab.active,
        .album-tab:hover {
          color: #FDF8F0;
          border-color: #C9A84C;
          background: rgba(201,168,76,0.08);
        }
        .album-stack {
          display: flex;
          flex-direction: column;
          gap: 48px;
        }
        .album-group-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 16px;
          flex-wrap: wrap;
        }
        .album-group-title {
          font-family: 'Cormorant Garamond', serif;
          font-size: clamp(1.6rem, 3vw, 2.2rem);
          font-weight: 400;
          color: #FDF8F0;
          margin: 0;
        }
        .album-group-sub {
          font-family: 'Lato', sans-serif;
          font-size: 13px;
          color: rgba(253,248,240,0.5);
          margin-top: 4px;
        }
        .album-open-link,
        .album-back-link {
          font-family: 'Cinzel', serif;
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #C9A84C;
          background: none;
          border: none;
          border-bottom: 1px solid rgba(201,168,76,0.45);
          padding: 0 0 3px;
          cursor: pointer;
        }
        .album-photo-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
        }
        .album-photo {
          position: relative;
          aspect-ratio: 1 / 1;
          overflow: hidden;
          cursor: pointer;
          border: none;
          padding: 0;
          background: #120c06;
          user-select: none;
          -webkit-user-select: none;
        }
        .album-photo img {
          transition: transform 0.5s ease;
        }
        .album-photo:hover img {
          transform: scale(1.06);
        }
        .gallery-lightbox {
          position: fixed;
          inset: 0;
          background: rgba(10,8,6,0.96);
          z-index: 9000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 72px 72px 96px;
        }
        .lightbox-close {
          position: absolute;
          top: 20px;
          right: 20px;
          background: none;
          border: 1px solid rgba(201,168,76,0.5);
          color: #C9A84C;
          font-family: 'Cinzel', serif;
          font-size: 11px;
          letter-spacing: 2px;
          padding: 10px 16px;
          cursor: pointer;
          z-index: 2;
        }
        .lightbox-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(10,8,6,0.55);
          border: 1px solid rgba(201,168,76,0.45);
          color: #C9A84C;
          width: 48px;
          height: 48px;
          cursor: pointer;
          font-size: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
        }
        .lightbox-prev { left: 16px; }
        .lightbox-next { right: 16px; }
        .lightbox-frame {
          position: relative;
          width: 100%;
          max-width: 980px;
          height: min(72vh, 720px);
        }
        .lightbox-meta {
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          text-align: center;
          width: min(90vw, 640px);
        }
        .lightbox-meta span {
          font-family: 'Cinzel', serif;
          font-size: 10px;
          letter-spacing: 2px;
          color: rgba(201,168,76,0.75);
        }
        .lightbox-meta p {
          font-family: 'Lato', sans-serif;
          font-size: 13px;
          color: rgba(253,248,240,0.7);
          margin-top: 6px;
          line-height: 1.5;
        }
        #gallery-album {
          scroll-margin-top: 84px;
        }
        @media (max-width: 900px) {
          .album-photo-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 700px) {
          .gallery-section { padding: 80px 20px; }
          .album-tabs {
            flex-wrap: nowrap;
            justify-content: flex-start;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            padding-bottom: 8px;
            margin-bottom: 24px;
          }
          .album-tab { flex: 0 0 auto; }
          .album-photo-grid { grid-template-columns: repeat(2, 1fr); }
          .gallery-lightbox { padding: 64px 12px 148px; }
          .lightbox-nav { width: 44px; height: 44px; top: auto; bottom: 18px; transform: none; }
          .lightbox-prev { left: 16px; }
          .lightbox-next { right: 16px; }
          .lightbox-frame { height: min(54vh, 500px); }
          .lightbox-meta { bottom: 74px; }
        }
      `}</style>
    </section>
  );
}

function AlbumTab({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      className={`album-tab${active ? " active" : ""}`}
      onClick={onClick}
    >
      {label}
      <span>({count})</span>
    </button>
  );
}

function AlbumGroup({
  title,
  subtitle,
  photos,
  onOpenAlbum,
  onOpenPhoto,
}: {
  title: string;
  subtitle: string;
  photos: GalleryPhoto[];
  onOpenAlbum: () => void;
  onOpenPhoto: (src: string) => void;
}) {
  return (
    <section>
      <div className="album-group-header">
        <div>
          <h3 className="album-group-title">
            {title}{" "}
            <em style={{ color: "#C9A84C", fontStyle: "normal" }}>({photos.length})</em>
          </h3>
          <p className="album-group-sub">{subtitle}</p>
        </div>
        <button type="button" className="album-open-link" onClick={onOpenAlbum}>
          View album ({photoCountLabel(photos.length)})
        </button>
      </div>
      <PhotoGrid photos={photos} onOpenPhoto={onOpenPhoto} />
    </section>
  );
}

function SelectedAlbum({
  albumId,
  onBack,
  onOpenPhoto,
}: {
  albumId: AlbumId;
  onBack: () => void;
  onOpenPhoto: (src: string) => void;
}) {
  const album = getAlbum(albumId);
  return (
    <div id="gallery-album">
      <div className="album-group-header">
        <div>
          <button type="button" className="album-back-link" onClick={onBack}>
            ← All albums
          </button>
          <h3 className="album-group-title" style={{ marginTop: 12 }}>
            {album.title}{" "}
            <em style={{ color: "#C9A84C", fontStyle: "normal" }}>({photoCountLabel(album.photos.length)})</em>
          </h3>
          <p className="album-group-sub">{album.subtitle}</p>
        </div>
      </div>
      <PhotoGrid photos={album.photos} onOpenPhoto={onOpenPhoto} />
    </div>
  );
}

function PhotoGrid({
  photos,
  onOpenPhoto,
}: {
  photos: GalleryPhoto[];
  onOpenPhoto: (src: string) => void;
}) {
  return (
    <div className="album-photo-grid">
      {photos.map((photo) => (
        <button
          key={photo.src}
          type="button"
          className="album-photo"
          onClick={() => onOpenPhoto(photo.src)}
          aria-label={`View ${photo.alt}`}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 700px) 50vw, (max-width: 900px) 33vw, 25vw"
            style={{ objectFit: "cover" }}
          />
        </button>
      ))}
    </div>
  );
}
