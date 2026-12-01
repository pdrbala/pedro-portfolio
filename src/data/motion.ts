import type { Lang } from "@/i18n/dictionaries";

export interface MotionItem {
  slug: string;
  src?: string; // omitted when only the original post is available
  poster: string;
  orientation: "landscape" | "portrait";
  folder?: string;
  post?: string;
  views?: number;
  likes?: number;
  comments?: number;
  year: string;
  title: string;
  type: string;
}

/**
 * Motion / video work — self-hosted mp4 loops (autoplay muted in the grid,
 * sound in the modal). Titles/types are placeholders from the footage; edit freely.
 * To add a video: drop an optimized mp4 + poster in /public/work and add an entry.
 */
const base = [
  { slug: "showreel", src: "/work/motion-v3.mp4", poster: "/work/motion-v3.jpg", orientation: "landscape", year: "2025" },
  { slug: "DgSKRlphxpQ", folder: "creators", src: "/work/creator-DgSKRlphxpQ.mp4", poster: "/work/creator-DgSKRlphxpQ.jpg", orientation: "portrait", year: "2026", post: "DgSKRlphxpQ", views: 1150, likes: 114, comments: 25 },
  { slug: "Df550w4IOam", folder: "creators", src: "/work/creator-Df550w4IOam.mp4", poster: "/work/creator-Df550w4IOam.jpg", orientation: "portrait", year: "2026", post: "Df550w4IOam", views: 364, likes: 29, comments: 5 },
  { slug: "Df3I_gio5yK", folder: "creators", src: "/work/creator-Df3I_gio5yK.mp4", poster: "/work/creator-Df3I_gio5yK.jpg", orientation: "portrait", year: "2026", post: "Df3I_gio5yK", views: 708, likes: 70, comments: 17 },
  { slug: "Df2XR2bJtDi", folder: "creators", poster: "/work/creator-Df2XR2bJtDi.jpg", orientation: "portrait", year: "2026", post: "Df2XR2bJtDi", likes: 50, comments: 11 },
  { slug: "Df0kcH2st4I", folder: "creators", src: "/work/creator-Df0kcH2st4I.mp4", poster: "/work/creator-Df0kcH2st4I.jpg", orientation: "portrait", year: "2026", post: "Df0kcH2st4I", views: 6342, likes: 439, comments: 66 },

  { slug: "carne-premium", folder: "product", src: "/work/motion-v6.mp4", poster: "/work/motion-v6.jpg", orientation: "landscape", year: "2026" },
  { slug: "aerial", folder: "spaces", src: "/work/motion-v5.mp4", poster: "/work/motion-v5.jpg", orientation: "portrait", year: "2025" },
  { slug: "motion-graphics", folder: "motion", src: "/work/motion-v2.mp4", poster: "/work/motion-v2.jpg", orientation: "portrait", year: "2025" },
  { slug: "real-estate", folder: "spaces", src: "/work/motion-v1.mp4", poster: "/work/motion-v1.jpg", orientation: "portrait", year: "2025" },
  { slug: "sashimi", folder: "atmosphere", src: "/work/tilinto-sashimi.mp4", poster: "/work/tilinto-sashimi.jpg", orientation: "portrait", year: "2025", post: "DgP9hWKssGN", views: 1383, likes: 217, comments: 36 },
  { slug: "lourdes", folder: "atmosphere", src: "/work/tilinto-lourdes.mp4", poster: "/work/tilinto-lourdes.jpg", orientation: "portrait", year: "2025", post: "Df7T1hmlT11", views: 563, likes: 90, comments: 10 },
  { slug: "tilinto", folder: "atmosphere", src: "/work/tilinto-tilinto.mp4", poster: "/work/tilinto-tilinto.jpg", orientation: "portrait", year: "2025", post: "DfulGUatJie", views: 1083, likes: 180, comments: 22 },
] as const;

type Slug = (typeof base)[number]["slug"];

const content: Record<Lang, Record<Slug, { title: string; type: string }>> = {
  en: {
    DgSKRlphxpQ: { title: "Biological terrain", type: "Virgínia Amaral / Editing" },
    Df550w4IOam: { title: "AI retouching", type: "Virgínia Amaral / Editing" },
    Df3I_gio5yK: { title: "Content marathon", type: "Virgínia Amaral / Editing" },
    Df2XR2bJtDi: { title: "RegenGlow invitation", type: "Virgínia Amaral / Editing" },
    Df0kcH2st4I: { title: "Weight loss and the face", type: "Virgínia Amaral / Editing" },
    sashimi: { title: "Watermelon sashimi", type: "Tilinto Bar / Editing" },
    lourdes: { title: "A stop in Lourdes", type: "Tilinto Bar / Editing" },
    tilinto: { title: "Welcome to Tilinto", type: "Tilinto Bar / Editing" },
    showreel: { title: "Showreel", type: "Edit / Reel" },
    "real-estate": { title: "Luxury Real Estate", type: "Real-estate film" },
    "motion-graphics": { title: "Kinetic Lines", type: "Motion graphics" },
    aerial: { title: "Aerial — City", type: "Drone / Aerial" },
    "carne-premium": { title: "Carne Premium", type: "Food / Product film" },
  },
  pt: {
    DgSKRlphxpQ: { title: "Terreno biológico", type: "Virgínia Amaral / Edição" },
    Df550w4IOam: { title: "Retoque com IA", type: "Virgínia Amaral / Edição" },
    Df3I_gio5yK: { title: "Maratona de conteúdo", type: "Virgínia Amaral / Edição" },
    Df2XR2bJtDi: { title: "Convite RegenGlow", type: "Virgínia Amaral / Edição" },
    Df0kcH2st4I: { title: "Emagrecimento e rosto", type: "Virgínia Amaral / Edição" },
    sashimi: { title: "Sashimi de melancia", type: "Tilinto Bar / Edição" },
    lourdes: { title: "Uma parada em Lourdes", type: "Tilinto Bar / Edição" },
    tilinto: { title: "Bem-vindo ao Tilinto", type: "Tilinto Bar / Edição" },
    showreel: { title: "Showreel", type: "Edição / Reel" },
    "real-estate": { title: "Imóvel de Luxo", type: "Vídeo imobiliário" },
    "motion-graphics": { title: "Linhas Cinéticas", type: "Motion graphics" },
    aerial: { title: "Aéreo — Cidade", type: "Drone / Aéreo" },
    "carne-premium": { title: "Carne Premium", type: "Filme food / produto" },
  },
};

export function getMotion(lang: Lang): MotionItem[] {
  return base.map((b) => ({ ...b, ...content[lang][b.slug] }));
}

export const folders = [
  { id: "atmosphere", pt: "Filmes de atmosfera", en: "Atmosphere films", summary: ["views", "likes"] },
  { id: "creators", pt: "Reels de criadores", en: "Creator reels" },
  { id: "spaces", pt: "Espaços e arquitetura", en: "Spaces & architecture" },
  { id: "product", pt: "Filmes de produto", en: "Product films" },
  { id: "motion", pt: "Motion graphics", en: "Motion graphics" },
] as const;

export const statsChecked = "2026-11-29";
