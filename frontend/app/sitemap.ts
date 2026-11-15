import type { MetadataRoute } from "next";

import { SITE_URL } from "@/lib/config";

const PAGES = [
  { chemin: "", priorite: 1 },
  { chemin: "/accompagnements", priorite: 0.9 },
  { chemin: "/tarifs", priorite: 0.9 },
  { chemin: "/fondatrice", priorite: 0.7 },
  { chemin: "/temoignages", priorite: 0.6 },
  { chemin: "/faq", priorite: 0.6 },
  { chemin: "/contact", priorite: 0.6 },
  { chemin: "/mentions-legales", priorite: 0.2 },
  { chemin: "/cgv", priorite: 0.2 },
  { chemin: "/confidentialite", priorite: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ chemin, priorite }) => ({
    url: `${SITE_URL}${chemin}`,
    changeFrequency: "monthly",
    priority: priorite,
  }));
}
