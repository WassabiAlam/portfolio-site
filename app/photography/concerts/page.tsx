"use client";

import { motion } from "framer-motion";
import PhotoGallery from "../components/PhotoGallery";

const anarchyfestPhotos = [
  // Add photos for ANARCHYFEST (10/30)
  { src: "/assets/photography/concerts/ananarchyfest-1.jpg", alt: "ANARCHYFEST (10/30) photo 1" },
  // TODO: add more photos
];

const midwxstPhotos = [
  // Add photos for Midwxst The Solitude in Silence Tour (11/24)
  { src: "/assets/photography/concerts/midwxst-1.jpg", alt: "Midwxst The Solitude in Silence Tour (11/24) photo 1" },
  // TODO: add more photos
];

export default function ConcertsPhotography() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="text-4xl font-light mb-12">Concert Photography</h1>

      <div className="mb-16">
        <h2 className="text-2xl font-light mb-6 text-zinc-200">ANARCHYFEST (10/30)</h2>
        <PhotoGallery photos={anarchyfestPhotos} />
      </div>

      <div className="mb-16">
        <h2 className="text-2xl font-light mb-6 text-zinc-200">Midwxst The Solitude in Silence Tour (11/24)</h2>
        <PhotoGallery photos={midwxstPhotos} />
      </div>
    </motion.div>
  );
}