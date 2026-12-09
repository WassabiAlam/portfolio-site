import VideographySubPage from "../components/VideographySubPage";
import VideoGallery from "../components/VideoGallery";

export default function General() {
  const videos = [
    { src: "/assets/videography/general/general-videography-01.mp4" },
    { src: "/assets/videography/general/general-videography-02.mp4" },
    { src: "/assets/videography/general/general-videography-03.mp4" },
    { src: "/assets/videography/general/general-videography-04.mp4" },
    { src: "/assets/videography/general/general-videography-05.mp4" },
    { src: "/assets/videography/general/general-videography-06.mp4" },
    { src: "/assets/videography/general/general-videography-07.mp4" },
  ];

  return (
    <VideographySubPage title="General">
      <VideoGallery videos={videos} />
    </VideographySubPage>
  );
}
