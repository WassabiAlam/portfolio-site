"use client";

import { motion } from "framer-motion";
import PhotoGallery from "../components/PhotoGallery";

const vaxConcertPhotos = [
  { src: "/assets/photography/concerts/vax-concert-01.jpg", alt: "Vax Concert photo 1" },
  { src: "/assets/photography/concerts/vax-concert-02.jpg", alt: "Vax Concert photo 2" },
  { src: "/assets/photography/concerts/vax-concert-03.jpg", alt: "Vax Concert photo 3" },
  { src: "/assets/photography/concerts/vax-concert-04.jpg", alt: "Vax Concert photo 4" },
  { src: "/assets/photography/concerts/vax-concert-05.jpg", alt: "Vax Concert photo 5" },
  { src: "/assets/photography/concerts/vax-concert-06.jpg", alt: "Vax Concert photo 6" },
  { src: "/assets/photography/concerts/vax-concert-07.jpg", alt: "Vax Concert photo 7" },
  { src: "/assets/photography/concerts/vax-concert-08.jpg", alt: "Vax Concert photo 8" },
  { src: "/assets/photography/concerts/vax-concert-09.jpg", alt: "Vax Concert photo 9" },
  { src: "/assets/photography/concerts/vax-concert-10.jpg", alt: "Vax Concert photo 10" },
  { src: "/assets/photography/concerts/vax-concert-11.jpg", alt: "Vax Concert photo 11" },
  { src: "/assets/photography/concerts/vax-concert-12.jpg", alt: "Vax Concert photo 12" },
  { src: "/assets/photography/concerts/vax-concert-13.jpg", alt: "Vax Concert photo 13" },
  { src: "/assets/photography/concerts/vax-concert-14.jpg", alt: "Vax Concert photo 14" },
  { src: "/assets/photography/concerts/vax-concert-15.jpg", alt: "Vax Concert photo 15" },
  { src: "/assets/photography/concerts/vax-concert-16.jpg", alt: "Vax Concert photo 16" },
  { src: "/assets/photography/concerts/vax-concert-17.jpg", alt: "Vax Concert photo 17" },
  { src: "/assets/photography/concerts/vax-concert-18.jpg", alt: "Vax Concert photo 18" },
  { src: "/assets/photography/concerts/vax-concert-19.jpg", alt: "Vax Concert photo 19" },
  { src: "/assets/photography/concerts/vax-concert-20.jpg", alt: "Vax Concert photo 20" },
];

const dstrbnzConcertPhotos = [
  { src: "/assets/photography/concerts/dstrbnz-concert-01.jpg", alt: "DSTRBNZ Concert photo 1" },
  { src: "/assets/photography/concerts/dstrbnz-concert-02.jpg", alt: "DSTRBNZ Concert photo 2" },
  { src: "/assets/photography/concerts/dstrbnz-concert-03.jpg", alt: "DSTRBNZ Concert photo 3" },
  { src: "/assets/photography/concerts/dstrbnz-concert-04.jpg", alt: "DSTRBNZ Concert photo 4" },
  { src: "/assets/photography/concerts/dstrbnz-concert-05.jpg", alt: "DSTRBNZ Concert photo 5" },
  { src: "/assets/photography/concerts/dstrbnz-concert-06.jpg", alt: "DSTRBNZ Concert photo 6" },
  { src: "/assets/photography/concerts/dstrbnz-concert-07.jpg", alt: "DSTRBNZ Concert photo 7" },
  { src: "/assets/photography/concerts/dstrbnz-concert-08.jpg", alt: "DSTRBNZ Concert photo 8" },
];

const anarchyfestPhotos = [
  { src: "/assets/photography/concerts/anarchyfest-01.jpg", alt: "ANARCHYFEST (10/30) photo 1" },
  { src: "/assets/photography/concerts/anarchyfest-02.jpg", alt: "ANARCHYFEST (10/30) photo 2" },
  { src: "/assets/photography/concerts/anarchyfest-03.jpg", alt: "ANARCHYFEST (10/30) photo 3" },
  { src: "/assets/photography/concerts/anarchyfest-04.jpg", alt: "ANARCHYFEST (10/30) photo 4" },
  { src: "/assets/photography/concerts/anarchyfest-05.jpg", alt: "ANARCHYFEST (10/30) photo 5" },
  { src: "/assets/photography/concerts/anarchyfest-06.jpg", alt: "ANARCHYFEST (10/30) photo 6" },
  { src: "/assets/photography/concerts/anarchyfest-07.jpg", alt: "ANARCHYFEST (10/30) photo 7" },
  { src: "/assets/photography/concerts/anarchyfest-08.jpg", alt: "ANARCHYFEST (10/30) photo 8" },
  { src: "/assets/photography/concerts/anarchyfest-09.jpg", alt: "ANARCHYFEST (10/30) photo 9" },
];

const midwxstPhotos = [
  { src: "/assets/photography/concerts/midwxst-solitude-silence-tour-01.jpg", alt: "Midwxst The Solitude in Silence Tour (11/24) photo 1" },
  { src: "/assets/photography/concerts/midwxst-solitude-silence-tour-02.jpg", alt: "Midwxst The Solitude in Silence Tour (11/24) photo 2" },
  { src: "/assets/photography/concerts/midwxst-solitude-silence-tour-03.jpg", alt: "Midwxst The Solitude in Silence Tour (11/24) photo 3" },
  { src: "/assets/photography/concerts/midwxst-solitude-silence-tour-04.jpg", alt: "Midwxst The Solitude in Silence Tour (11/24) photo 4" },
  { src: "/assets/photography/concerts/midwxst-solitude-silence-tour-05.jpg", alt: "Midwxst The Solitude in Silence Tour (11/24) photo 5" },
  { src: "/assets/photography/concerts/midwxst-solitude-silence-tour-06.jpg", alt: "Midwxst The Solitude in Silence Tour (11/24) photo 6" },
  { src: "/assets/photography/concerts/midwxst-solitude-silence-tour-07.jpg", alt: "Midwxst The Solitude in Silence Tour (11/24) photo 7" },
  { src: "/assets/photography/concerts/midwxst-solitude-silence-tour-08.jpg", alt: "Midwxst The Solitude in Silence Tour (11/24) photo 8" },
  { src: "/assets/photography/concerts/midwxst-solitude-silence-tour-09.jpg", alt: "Midwxst The Solitude in Silence Tour (11/24) photo 9" },
  { src: "/assets/photography/concerts/midwxst-solitude-silence-tour-10.jpg", alt: "Midwxst The Solitude in Silence Tour (11/24) photo 10" },
  { src: "/assets/photography/concerts/midwxst-solitude-silence-tour-11.jpg", alt: "Midwxst The Solitude in Silence Tour (11/24) photo 11" },
  { src: "/assets/photography/concerts/midwxst-solitude-silence-tour-12.jpg", alt: "Midwxst The Solitude in Silence Tour (11/24) photo 12" },
  { src: "/assets/photography/concerts/midwxst-solitude-silence-tour-13.jpg", alt: "Midwxst The Solitude in Silence Tour (11/24) photo 13" },
  { src: "/assets/photography/concerts/midwxst-solitude-silence-tour-14.jpg", alt: "Midwxst The Solitude in Silence Tour (11/24) photo 14" },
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
        <h2 className="text-2xl font-light mb-6 text-zinc-200">Vax Concert (Date TBD)</h2>
        <PhotoGallery photos={vaxConcertPhotos} />
      </div>

      <div className="mb-16">
        <h2 className="text-2xl font-light mb-6 text-zinc-200">DSTRBNZ Concert (Date TBD)</h2>
        <PhotoGallery photos={dstrbnzConcertPhotos} />
      </div>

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