import Home from "./Componenet/Home";
import CourseExplore from "./Componenet/CourseExplore";
import VideoSection from "./Componenet/VideoSection";
import JoinCodeWorld from "./Componenet/JoinCodeWorld";
import CommunitySection from "./Componenet/CommunitySection";
import PracticeSection from "./Componenet/PracticeSection";
import FeatureSection from "./Componenet/FeatureSection";
import CallToAction from "./Componenet/CallToAction";
import Footer from "./Componenet/Footer";

export default function Page() {
  return (
    <div style={{ width: "100%", maxWidth: "100vw", overflowX: "hidden" }}>
      <Home />
      <CourseExplore />
      <VideoSection />
      <JoinCodeWorld />
      <CommunitySection />
      <PracticeSection />
      <FeatureSection />
      <CallToAction />
      <Footer />
    </div>
  );
}
