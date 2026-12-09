import type { Metadata } from "next";
import { Gallery } from "./Gallery";

export const metadata: Metadata = { title: "Component gallery" };

export default function GalleryPage() {
  return <Gallery />;
}
