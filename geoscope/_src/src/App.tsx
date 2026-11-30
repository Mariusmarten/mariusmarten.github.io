import { Hero } from "./components/Hero";
import { Section2 } from "./components/Section2";
import { SceneExplorer } from "./components/SceneExplorer";
import { Section3 } from "./components/Section3";
import { Section4 } from "./components/Section4";
import { Section5 } from "./components/Section5";
import { Section6 } from "./components/Section6";
import { Section7 } from "./components/Section7";
import { Section8 } from "./components/Section8";
import { Section9 } from "./components/Section9";
import { SideNav } from "./components/SideNav";

export default function App() {
  return (
    <main className="bg-[#1b1b1b] text-white font-['Inter_Tight',_sans-serif]">
      <SideNav />
      <Hero />
      <Section2 />
      <SceneExplorer />
      <Section3 />
      <Section4 />
      <Section8 />
      <Section5 />
      <Section6 />
      <Section7 />
      <Section9 />
    </main>
  );
}
