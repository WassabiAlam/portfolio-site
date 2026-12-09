"use client";

import { motion } from "framer-motion";
import PhotoGallery from "../components/PhotoGallery";

const firstClassFestPhotos = [
  { src: "/assets/photography/events/firstclassfest-merch-popup-01.jpg", alt: "FirstClassFest Merch Pop-Up photo 1" },
  { src: "/assets/photography/events/firstclassfest-merch-popup-02.jpg", alt: "FirstClassFest Merch Pop-Up photo 2" },
  { src: "/assets/photography/events/firstclassfest-merch-popup-03.jpg", alt: "FirstClassFest Merch Pop-Up photo 3" },
  { src: "/assets/photography/events/firstclassfest-merch-popup-04.jpg", alt: "FirstClassFest Merch Pop-Up photo 4" },
  { src: "/assets/photography/events/firstclassfest-merch-popup-05.jpg", alt: "FirstClassFest Merch Pop-Up photo 5" },
  { src: "/assets/photography/events/firstclassfest-merch-popup-06.jpg", alt: "FirstClassFest Merch Pop-Up photo 6" },
];

const utmPhotos = [
  { src: "/assets/photography/events/utm-beyond-cycle-01.jpg", alt: "UTM Beyond the Cycle (11/23) photo 1" },
  { src: "/assets/photography/events/utm-beyond-cycle-02.jpg", alt: "UTM Beyond the Cycle (11/23) photo 2" },
  { src: "/assets/photography/events/utm-beyond-cycle-03.jpg", alt: "UTM Beyond the Cycle (11/23) photo 3" },
  { src: "/assets/photography/events/utm-beyond-cycle-04.jpg", alt: "UTM Beyond the Cycle (11/23) photo 4" },
  { src: "/assets/photography/events/utm-beyond-cycle-05.jpg", alt: "UTM Beyond the Cycle (11/23) photo 5" },
  { src: "/assets/photography/events/utm-beyond-cycle-06.jpg", alt: "UTM Beyond the Cycle (11/23) photo 6" },
  { src: "/assets/photography/events/utm-beyond-cycle-07.jpg", alt: "UTM Beyond the Cycle (11/23) photo 7" },
  { src: "/assets/photography/events/utm-beyond-cycle-08.jpg", alt: "UTM Beyond the Cycle (11/23) photo 8" },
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
