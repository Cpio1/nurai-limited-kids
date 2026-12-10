import { About } from "@/components/About";
import { Clubs } from "@/components/Clubs";
import { Contacts } from "@/components/Contacts";
import { Wave } from "@/components/decor/Wave";
import { Documents } from "@/components/Documents";
import { Education } from "@/components/Education";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Groups } from "@/components/Groups";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Infrastructure } from "@/components/Infrastructure";
import { Nutrition } from "@/components/Nutrition";
import { WhatsAppButton } from "@/components/WhatsAppButton";

/** Цвета фонов секций (совпадают с классами bg-* в компонентах) — для волн-переходов. */
const C = {
  paper: "#fffdf7",
  sun: "#fff5d1",
  sky: "#e5f4ff",
  peach: "#fff0e5",
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Wave from={C.paper} to={C.sun} variant={0} />
        <Groups />
        <Wave from={C.sun} to={C.sky} variant={1} />
        <Education />
        <Wave from={C.sky} to={C.paper} variant={2} />
        <Clubs />
        <Wave from={C.paper} to={C.peach} variant={0} flip />
        <Nutrition />
        <Wave from={C.peach} to={C.sky} variant={1} flip />
        <Infrastructure />
        <Wave from={C.sky} to={C.paper} variant={2} flip />
        <Gallery />
        <Wave from={C.paper} to={C.sun} variant={0} />
        <Documents />
        <Wave from={C.sun} to={C.sky} variant={1} />
        <Contacts />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
