export type AlbumId =
  | "weddings"
  | "quinceaneras"
  | "birthdays"
  | "graduations"
  | "specialevents"
  | "centerpieces"
  | "foamcutouts"
  | "pinatas"
  | "balloons"
  | "rentals";

export type GalleryPhoto = {
  src: string;
  alt: string;
};

export type Album = {
  id: AlbumId;
  title: string;
  subtitle: string;
  photos: GalleryPhoto[];
};

export const ALBUM_IDS: AlbumId[] = [
  "weddings",
  "quinceaneras",
  "birthdays",
  "graduations",
  "specialevents",
  "centerpieces",
  "foamcutouts",
  "pinatas",
  "balloons",
  "rentals",
];

const photos = {
  decoration1: {
    src: "/images/decoration1.jpg",
    alt: "Reception hall with purple uplighting, round tables, and covered chairs",
  },
  decoration2: {
    src: "/images/decoration2.jpg",
    alt: "Dessert table beneath a blush, burgundy, and gold balloon garland",
  },
  decoration3: {
    src: "/images/decoration3.jpg",
    alt: "Gold sequin backdrop with custom foam letters spelling ANGELA",
  },
  decoration4: {
    src: "/images/decoration4.jpg",
    alt: "Blush and rose-gold sequin head table with a gold throne",
  },
  decoration5: {
    src: "/images/decoration5.jpg",
    alt: "Navy and gold quinceañera head table with a gold throne",
  },
  decoration6: {
    src: "/images/decoration6.jpg",
    alt: "Purple and silver balloon arch over a garden birthday table",
  },
  decoration7: {
    src: "/images/decoration7.jpg",
    alt: "Quinceañera head table with gold drapery, butterflies, and a throne",
  },
  decoration8: {
    src: "/images/decoration8.jpg",
    alt: "Rainbow balloon arch and foam letters for a class of 2023 graduation",
  },
  decoration9: {
    src: "/images/decoration9.jpg",
    alt: "Ballroom with black linens, gold sashes, and crystal centerpieces",
  },
  decoration10: {
    src: "/images/decoration10.jpg",
    alt: "Black and gold table setting with a crystal centerpiece",
  },
  decoration11: {
    src: "/images/decoration11.jpg",
    alt: "Black and hot-pink head table with draped backdrop",
  },
  decoration12: {
    src: "/images/decoration12.jpg",
    alt: "Ivory reception with gold sashes and tall floral centerpieces",
  },
  decoration13: {
    src: "/images/decoration13.jpg",
    alt: "Reception tables with red rose centerpieces and ivory ceiling draping",
  },
  decoration14: {
    src: "/images/decoration14.jpg",
    alt: "Black tables with red sashes and gold sequin runners",
  },
  decoration15: {
    src: "/images/decoration15.jpg",
    alt: "Black and gold sequin stage with red and gold ceiling drapery",
  },
  pinata1: {
    src: "/images/pinata1.jpg",
    alt: "Custom number-one cowgirl piñata with the name Roxanna",
  },
  pinata2: {
    src: "/images/pinata2.jpg",
    alt: "SpongeBob and Patrick character piñata",
  },
  pinata3: {
    src: "/images/pinata3.jpg",
    alt: "Mario face piñata with a red cap",
  },
  pinata4: {
    src: "/images/pinata4.jpg",
    alt: "Full-body Sonic the Hedgehog piñata",
  },
  pinata5: {
    src: "/images/pinata5.jpg",
    alt: "Mickey Mouse head piñata in black and red",
  },
  pinata6: {
    src: "/images/pinata6.jpg",
    alt: "Minnie Mouse head piñata with a pink bow",
  },
  pinata7: {
    src: "/images/pinata7.jpg",
    alt: "Custom ambulance piñata in white and red",
  },
  pinata8: {
    src: "/images/pinata8.jpg",
    alt: "Grogu-inspired character piñata in green and brown",
  },
  pinata9: {
    src: "/images/pinata9.jpg",
    alt: "Hello Kitty piñata in a pink dress",
  },
  pinata10: {
    src: "/images/pinata10.jpg",
    alt: "Round Paw Patrol piñata with a rainbow fringe",
  },
  pinata11: {
    src: "/images/pinata11.jpg",
    alt: "Round Disney Princess piñata with a pink fringe",
  },
  pinata12: {
    src: "/images/pinata12.jpg",
    alt: "Round Hello Kitty piñata with a pastel flower fringe",
  },
  pinata13: {
    src: "/images/pinata13.jpg",
    alt: "Round Spider-Man piñata with a blue fringe",
  },
  pinata14: {
    src: "/images/pinata14.jpg",
    alt: "Sonic the Hedgehog head piñata",
  },
  sageIvory: {
    src: "/images/gallery/sage-ivory-circle-backdrop.jpg",
    alt: "Sage and ivory draped circle backdrop with white roses",
  },
  whiteDrape: {
    src: "/images/gallery/white-drape-mr-mrs-table.jpg",
    alt: "White draped backdrop with a sweetheart table and gold vases",
  },
  litBackdrop: {
    src: "/images/gallery/lit-backdrop-red-roses.jpg",
    alt: "Head table with a twinkle-light backdrop and red rose arrangements",
  },
  hexagonArch: {
    src: "/images/gallery/outdoor-hexagon-arch-red-roses.jpg",
    alt: "Outdoor hexagon arch with red roses over a draped table",
  },
  redGoldLoveseat: {
    src: "/images/gallery/red-gold-loveseat-backdrop.jpg",
    alt: "Red and gold sequin backdrop with a gold carved loveseat",
  },
  redGoldCanopy: {
    src: "/images/gallery/red-gold-sweetheart-canopy.jpg",
    alt: "Red and gold sequin canopy over a sweetheart table",
  },
  emeraldGold: {
    src: "/images/gallery/emerald-gold-reception.jpg",
    alt: "Reception with gold chargers, emerald runners, and gold Chiavari chairs",
  },
  goldThrones: {
    src: "/images/gallery/gold-thrones-flower-wall.jpg",
    alt: "Gold thrones beneath a rose flower wall with red drapery",
  },
  anniversary: {
    src: "/images/gallery/blush-ivory-ceiling-anniversary.jpg",
    alt: "Blush and ivory ceiling draping over a 25th anniversary reception",
  },
  butterflyTable: {
    src: "/images/gallery/butterfly-sweetheart-table.jpg",
    alt: "Sweetheart table with butterflies, candelabra, and lace head tables",
  },
  ceremonyAisle: {
    src: "/images/gallery/ceremony-aisle-sage-backdrop.jpg",
    alt: "Ceremony aisle with gold Chiavari chairs and a sage circle backdrop",
  },
  barnReception: {
    src: "/images/gallery/blush-gold-barn-reception.jpg",
    alt: "Barn reception with gold chargers, blush napkins, and pampas centerpieces",
  },
} as const;

export const albums: Album[] = [
  {
    id: "weddings",
    title: "Weddings",
    subtitle: "Ceremonies & receptions",
    photos: [
      photos.decoration4,
      photos.decoration12,
      photos.ceremonyAisle,
      photos.emeraldGold,
      photos.whiteDrape,
      photos.barnReception,
      photos.sageIvory,
      photos.hexagonArch,
      photos.litBackdrop,
    ],
  },
  {
    id: "quinceaneras",
    title: "Quinceañeras",
    subtitle: "Thrones, drapery & head tables",
    photos: [
      photos.decoration5,
      photos.decoration7,
      photos.goldThrones,
      photos.redGoldLoveseat,
      photos.redGoldCanopy,
      photos.butterflyTable,
    ],
  },
  {
    id: "birthdays",
    title: "Birthday Parties",
    subtitle: "Balloon installs & dessert tables",
    photos: [photos.decoration2, photos.decoration6],
  },
  {
    id: "graduations",
    title: "Graduations",
    subtitle: "Class colors & milestone setups",
    photos: [photos.decoration8],
  },
  {
    id: "specialevents",
    title: "Special Events",
    subtitle: "Galas, anniversaries & themed nights",
    photos: [
      photos.decoration1,
      photos.decoration3,
      photos.decoration9,
      photos.decoration11,
      photos.decoration13,
      photos.decoration14,
      photos.decoration15,
      photos.anniversary,
    ],
  },
  {
    id: "centerpieces",
    title: "Custom Centerpieces",
    subtitle: "Tablescapes & floral details",
    photos: [
      photos.decoration10,
      photos.decoration9,
      photos.decoration12,
      photos.decoration13,
      photos.decoration14,
      photos.barnReception,
    ],
  },
  {
    id: "foamcutouts",
    title: "Custom Foam Cutouts",
    subtitle: "Names, numbers & letters",
    photos: [photos.decoration3, photos.decoration8],
  },
  {
    id: "pinatas",
    title: "Custom Piñatas",
    subtitle: "Any size, theme, or character",
    photos: [
      photos.pinata1,
      photos.pinata2,
      photos.pinata3,
      photos.pinata4,
      photos.pinata5,
      photos.pinata6,
      photos.pinata7,
      photos.pinata8,
      photos.pinata9,
      photos.pinata10,
      photos.pinata11,
      photos.pinata12,
      photos.pinata13,
      photos.pinata14,
    ],
  },
  {
    id: "balloons",
    title: "Balloons",
    subtitle: "Arches, garlands & columns",
    photos: [photos.decoration2, photos.decoration6, photos.decoration8],
  },
  {
    id: "rentals",
    title: "Rentals",
    subtitle: "Tables, chairs & event setups",
    photos: [
      photos.decoration1,
      photos.decoration9,
      photos.decoration10,
      photos.decoration12,
      photos.decoration13,
      photos.decoration14,
      photos.decoration15,
      photos.ceremonyAisle,
      photos.emeraldGold,
      photos.whiteDrape,
      photos.barnReception,
      photos.anniversary,
    ],
  },
];

const albumById = new Map(albums.map((album) => [album.id, album]));

export function isAlbumId(value: string): value is AlbumId {
  return ALBUM_IDS.includes(value as AlbumId);
}

export function getAlbum(id: AlbumId): Album {
  const album = albumById.get(id);
  if (!album) {
    throw new Error(`Unknown album: ${id}`);
  }
  return album;
}

export function albumPhotoCount(id: AlbumId): number {
  return getAlbum(id).photos.length;
}

export function photoCountLabel(count: number): string {
  return `${count} ${count === 1 ? "photo" : "photos"}`;
}

export function allUniquePhotos(): GalleryPhoto[] {
  const seen = new Set<string>();
  const unique: GalleryPhoto[] = [];
  for (const album of albums) {
    for (const photo of album.photos) {
      if (!seen.has(photo.src)) {
        seen.add(photo.src);
        unique.push(photo);
      }
    }
  }
  return unique;
}

export function galleryAlbumHref(albumId: AlbumId): string {
  return `#gallery/${albumId}`;
}

export function parseGalleryHash(hash: string): AlbumId | "all" | null {
  const cleaned = hash.replace(/^#/, "");
  if (cleaned === "gallery") return "all";
  const match = cleaned.match(/^gallery\/([a-z]+)$/);
  if (!match) return null;
  return isAlbumId(match[1]) ? match[1] : null;
}

export function scrollGalleryTarget(albumId: AlbumId | "all" = "all") {
  if (typeof window === "undefined") return;
  const targetId = albumId === "all" ? "gallery" : "gallery-album";
  const target = document.getElementById(targetId) ?? document.getElementById("gallery");
  if (!target) return;
  const top = target.getBoundingClientRect().top + window.scrollY - 84;
  window.scrollTo({ top, behavior: "smooth" });
}

export function openGalleryAlbum(albumId: AlbumId | "all" = "all") {
  if (typeof window === "undefined") return;
  const hash = albumId === "all" ? "#gallery" : `#gallery/${albumId}`;
  if (window.location.hash !== hash) {
    window.history.pushState(null, "", hash);
  }
  window.dispatchEvent(new Event("piccolinas:gallery"));
}

export const TOTAL_PHOTO_COUNT = allUniquePhotos().length;
