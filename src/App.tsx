import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import Features from "./components/Features";
import SocialImpact from "./components/SocialImpact";
import RealStories from "./components/RealStories";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Features />
        <SocialImpact />
        <RealStories />
      </main>
      <Footer />
    </div>
  );
}
