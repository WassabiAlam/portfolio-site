"use client";

import { motion } from "framer-motion";
import PhotoGallery from "../components/PhotoGallery";

const generalPhotos = [
  { src: "/assets/photography/general/general-photo-01.jpg", alt: "General photo 1" },
  { src: "/assets/photography/general/general-photo-02.jpg", alt: "General photo 2" },
  { src: "/assets/photography/general/general-photo-03.jpg", alt: "General photo 3" },
  { src: "/assets/photography/general/general-photo-04.jpg", alt: "General photo 4" },
  { src: "/assets/photography/general/general-photo-05.jpg", alt: "General photo 5" },
  { src: "/assets/photography/general/general-photo-06.jpg", alt: "General photo 6" },
  { src: "/assets/photography/general/general-photo-07.jpg", alt: "General photo 7" },
  { src: "/assets/photography/general/general-photo-08.jpg", alt: "General photo 8" },
  { src: "/assets/photography/general/general-photo-09.jpg", alt: "General photo 9" },
  { src: "/assets/photography/general/general-photo-10.jpg", alt: "General photo 10" },
];

export default function GeneralPhotography() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="text-4xl font-light mb-8">General Photography</h1>
      {generalPhotos.length > 0 ? (
        <PhotoGallery photos={generalPhotos} />
      ) : (
        <p className="text-zinc-400">No photos added to general gallery yet.</p>
      )}
    </motion.div>
  );
}
