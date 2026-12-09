"use client";

import { motion } from "framer-motion";
import PhotoGallery from "../components/PhotoGallery";

const firstClassFestPhotos = [
  { src: "/assets/photography/events/JEF06265_graded.jpg", alt: "FirstClassFest Merch Pop-Up photo 1" },
  { src: "/assets/photography/events/JEF06273_graded.jpg", alt: "FirstClassFest Merch Pop-Up photo 2" },
  { src: "/assets/photography/events/JEF06294_graded.jpg", alt: "FirstClassFest Merch Pop-Up photo 3" },
  { src: "/assets/photography/events/JEF06296_graded.jpg", alt: "FirstClassFest Merch Pop-Up photo 4" },
  { src: "/assets/photography/events/JEF06308_graded.jpg", alt: "FirstClassFest Merch Pop-Up photo 5" },
  { src: "/assets/photography/events/JEF06314_graded.JPG", alt: "FirstClassFest Merch Pop-Up photo 6" },
];

const utmPhotos = [
  // TODO: add photos for UTM Beyond the Cycle (11/23)
];

export default function EventPhotography() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="text-4xl font-light mb-12">Event Photography</h1>

      <div className="mb-16">
        <h2 className="text-2xl font-light mb-6 text-zinc-200">FirstClassFest Merch Pop-Up (08/23)</h2>
        <PhotoGallery photos={firstClassFestPhotos} />
      </div>

      <div className="mb-16">
        <h2 className="text-2xl font-light mb-6 text-zinc-200">UTM Beyond the Cycle (11/23)</h2>
        <PhotoGallery photos={utmPhotos} />
      </div>
    </motion.div>
  );
}
