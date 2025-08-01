"use client";

import Galaxy from "./_components/Galaxy/Galaxy";
import HeroSection from "./_components/Galaxy/HeroSection";
import MainHeader from "./_components/Galaxy/MainHeader";
import ServicesSection from "./_components/Galaxy/ServicesSection";

export default function Home() {
  return (
    <div className="h-screen flex flex-col justify-between">
      <div className="w-full h-full absolute -z-10">
        <Galaxy density={1} />
      </div>
      <MainHeader />
      <div className="px-30 mx-auto h-">
        <HeroSection />
        <ServicesSection /> 
      </div>
    </div>
  );
}
