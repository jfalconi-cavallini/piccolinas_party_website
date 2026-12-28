"use client";

import { useState } from "react";
import Image from "next/image";
import { useReveal } from "@/hooks/useReveal";
import { albumPhotoCount, galleryAlbumHref, openGalleryAlbum, photoCountLabel, type AlbumId } from "@/lib/gallery";

type Tab = "decorations" | "foamcutouts" | "pinatas";

const tabAlbum: Record<Tab, AlbumId> = {
  decorations: "centerpieces",
  foamcutouts: "foamcutouts",
  pinatas: "pinatas",
};

const decorItems = [
  { id: 1, src: "/images/decoration10.jpg", name: "Crystal Centerpiece Setting", tag: "Custom" },
  { id: 2, src: "/images/decoration9.jpg", name: "Black & Gold Ballroom Tables", tag: null },
  { id: 3, src: "/images/decoration12.jpg", name: "Ivory Floral Centerpieces", tag: null },
  { id: 4, src: "/images/decoration13.jpg", name: "Red Rose Centerpieces", tag: "Custom" },
  { id: 5, src: "/images/decoration14.jpg", name: "Gold Sequin Table Details", tag: null },
  { id: 6, src: "/images/gallery/blush-gold-barn-reception.jpg", name: "Pampas & Blush Centerpieces", tag: null },
];

const foamCutoutItems = [
  { id: 1, src: "/images/decoration3.jpg", name: "Custom Name Letters", tag: "Popular" },
  { id: 2, src: "/images/decoration8.jpg", name: "Graduation Foam Letters", tag: null },
];

const pinatas = [
  { id: 1, src: "/images/pinata1.jpg", name: "Number One Cowgirl Piñata", tag: "Bestseller" },
  { id: 2, src: "/images/pinata2.jpg", name: "SpongeBob & Patrick Piñata", tag: null },
  { id: 3, src: "/images/pinata3.jpg", name: "Mario Piñata", tag: null },
  { id: 4, src: "/images/pinata4.jpg", name: "Sonic Piñata", tag: "Bestseller" },
  { id: 5, src: "/images/pinata5.jpg", name: "Mickey Mouse Piñata", tag: null },
  { id: 6, src: "/images/pinata6.jpg", name: "Minnie Mouse Piñata", tag: null },
  { id: 7, src: "/images/pinata7.jpg", name: "Ambulance Piñata", tag: "New" },
  { id: 8, src: "/images/pinata8.jpg", name: "Grogu Character Piñata", tag: "Bestseller" },
  { id: 9, src: "/images/pinata9.jpg", name: "Hello Kitty Piñata", tag: null },
  { id: 10, src: "/images/pinata10.jpg", name: "Paw Patrol Piñata", tag: null },
  { id: 11, src: "/images/pinata11.jpg", name: "Disney Princess Piñata", tag: null },
  { id: 12, src: "/images/pinata12.jpg", name: "Hello Kitty Round Piñata", tag: "Bestseller" },
  { id: 13, src: "/images/pinata13.jpg", name: "Spider-Man Piñata", tag: null },
  { id: 14, src: "/images/pinata14.jpg", name: "Sonic Head Piñata", tag: "New" },
];

const tabLabels: Record<Tab, string> = {
  decorations: "Centerpieces",
  foamcutouts: "Foam Cutouts",
  pinatas: "Piñatas",
};

export default function Shop() {
  const revealRef = useReveal<HTMLDivElement>();
  const [activeTab, setActiveTab] = useState<Tab>("decorations");

  const items =
    activeTab === "pinatas" ? pinatas : activeTab === "foamcutouts" ? foamCutoutItems : decorItems;

  return (
    <section
      id="shop"
      style={{
        padding: "120px 40px",
        background: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(6,4,2,0.76) 6%, rgba(6,4,2,0.76) 94%, rgba(0,0,0,0) 100%)",
      }}
    >
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>

        {/* Header */}
        <div ref={revealRef} data-reveal style={{ textAlign: "center", marginBottom: 56 }}>
          <span className="section-eyebrow">Online Shop</span>
          <h2 className="section-title" style={{ marginBottom: 16, color: "#FDF8F0" }}>
            Shop Our <em style={{ color: "#C9A84C" }}>Collection</em>
          </h2>
          <p className="section-subtitle" style={{ color: "rgba(253,248,240,0.60)" }}>
            Browse our curated selection of handcrafted centerpieces, custom foam cutouts,
            and artisan piñatas — available for pickup in Merced.
          </p>
        </div>

        {/* Editorial tab bar */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 28, flexWrap: "wrap" }}>
          {(["decorations", "foamcutouts", "pinatas"] as Tab[]).map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: 10,
                letterSpacing: "3px",
                textTransform: "uppercase",
                padding: "14px 40px",
                background: "transparent",
                color: activeTab === tab ? "#C9A84C" : "rgba(253,248,240,0.38)",
                border: "none",
                borderBottom: activeTab === tab
                  ? "1px solid #C9A84C"
                  : "1px solid rgba(201,168,76,0.15)",
                borderLeft: i > 0 ? "1px solid rgba(201,168,76,0.1)" : "none",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              {tabLabels[tab]}
            </button>
          ))}
        </div>

        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <a
            href={galleryAlbumHref(tabAlbum[activeTab])}
            onClick={(e) => {
              e.preventDefault();
              openGalleryAlbum(tabAlbum[activeTab]);
            }}
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: 10,
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "#C9A84C",
              textDecoration: "none",
              borderBottom: "1px solid rgba(201,168,76,0.45)",
              paddingBottom: 3,
            }}
          >
            View Album ({photoCountLabel(albumPhotoCount(tabAlbum[activeTab]))})
          </a>
        </div>

        {/* Product grid */}
        <div
          style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}
          className="shop-grid"
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="shop-card"
              style={{
                background: "rgba(16,10,3,0.72)",
                border: "1px solid rgba(201,168,76,0.12)",
                position: "relative",
                cursor: "pointer",
                transition: "all 0.4s ease",
              }}
            >
              {item.tag && (
                <div
                  style={{
                    position: "absolute",
                    top: 12,
                    left: 12,
                    background: "#C9A84C",
                    color: "#1A1A1A",
                    fontFamily: "'Cinzel', serif",
                    fontSize: 9,
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    padding: "4px 10px",
                    zIndex: 2,
                  }}
                >
                  {item.tag}
                </div>
              )}
              <div className="gallery-item" style={{ height: 240, position: "relative", overflow: "hidden" }}>
                <Image
                  src={item.src}
                  alt={item.name}
                  fill
                  style={{ objectFit: "cover", transition: "transform 0.7s ease" }}
                />
              </div>
              <div style={{ padding: "18px 20px 22px" }}>
                <h3
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "1.15rem",
                    fontWeight: 400,
                    color: "#FDF8F0",
                    marginBottom: 12,
                    lineHeight: 1.3,
                  }}
                >
                  {item.name}
                </h3>
                <div style={{ height: 1, width: "100%", background: "rgba(201,168,76,0.1)", marginBottom: 12 }} />
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span
                    style={{
                      fontFamily: "'Lato', sans-serif",
                      fontSize: 10,
                      fontWeight: 300,
                      color: "rgba(253,248,240,0.35)",
                      letterSpacing: "1px",
                      textTransform: "uppercase",
                    }}
                  >
                    Price on Inquiry
                  </span>
                  <a
                    href="#contact"
                    style={{
                      fontFamily: "'Cinzel', serif",
                      fontSize: 9,
                      letterSpacing: "2px",
                      textTransform: "uppercase",
                      color: "#C9A84C",
                      textDecoration: "none",
                      borderBottom: "1px solid rgba(201,168,76,0.4)",
                      paddingBottom: 2,
                      transition: "color 0.3s ease",
                    }}
                  >
                    Inquire
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 64 }}>
          <a href="#contact" className="btn-primary">
            <span>Request Custom Order</span>
          </a>
        </div>
      </div>

      <style>{`
        .shop-card:hover {
          transform: translateY(-5px);
          border-color: rgba(201,168,76,0.28) !important;
          box-shadow: 0 16px 48px rgba(0,0,0,0.4);
        }
        .gallery-item:hover img { transform: scale(1.08); }
        @media (max-width: 1024px) { .shop-grid { grid-template-columns: repeat(3, 1fr) !important; } }
        @media (max-width: 768px) { .shop-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 480px) { .shop-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
