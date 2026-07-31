import Landing from "@/components/Landing";
import About from "@/components/About";
import WhatIDo from "@/components/WhatIDo";
import Career from "@/components/Career";
import Work from "@/components/Work";
import TechStack from "@/components/TechStack";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import MainContainer from "@/components/MainContainer";

export default function Home() {
  return (
    <MainContainer>
      <Landing />
      <About />
      <WhatIDo />
      <Career />
      <Work />
      <Education />
      <TechStack />
      <Contact />
    </MainContainer>
  );
}
