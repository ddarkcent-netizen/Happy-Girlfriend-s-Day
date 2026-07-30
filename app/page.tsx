"use client";

import { useEffect, useState } from "react";
import LoadingScreen, { loadingMessages } from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import MusicPlayer from "@/components/MusicPlayer";
import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import VideoMemories from "@/components/VideoMemories";
import Timeline from "@/components/Timeline";
import LoveLetter from "@/components/LoveLetter";
import Reasons from "@/components/Reasons";
import SecretSurprise from "@/components/SecretSurprise";
import Ending from "@/components/Ending";
import Footer from "@/components/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMessageIndex((i) => (i + 1) % loadingMessages.length);
    }, 900);
    const timeout = setTimeout(() => setLoading(false), 2600);
    return () => {
      clearInterval(msgInterval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <>
      <LoadingScreen visible={loading} message={loadingMessages[messageIndex]} />
      <CustomCursor />
      <ScrollProgress />
      <main className="relative">
        <Hero />
        <Gallery />
        <VideoMemories />
        <Timeline />
        <LoveLetter />
        <Reasons />
        <SecretSurprise />
        <Ending />
      </main>
      <Footer />
      <ThemeSwitcher />
      <MusicPlayer />
    </>
  );
}
