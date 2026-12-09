import { Suspense } from "react";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Loader } from "@/components/Loader";
import { Nav } from "@/components/Nav";
import { OrderProvider } from "@/components/OrderSheet";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Story } from "@/components/Story";
import { DrumRoll } from "@/components/DrumRoll";
import { Signatures } from "@/components/Signatures";
import { Shakes } from "@/components/Shakes";
import { Croffles } from "@/components/Croffles";
import { Menu } from "@/components/Menu";
import { Visit } from "@/components/Visit";
import { Footer, InstaStrip } from "@/components/InstaFooter";
import { ShopPhotos } from "@/components/ShopPhotos";
import { ColourChooser } from "@/components/ColourChooser";

export default function Home() {
  return (
    <OrderProvider>
      <SmoothScroll />
      <Loader />
      <Nav />
      <main id="main">
        <Hero />
        <Marquee className="-mt-4 bg-ink text-mango" />
        <Suspense><Story /></Suspense>
        <Suspense><DrumRoll /></Suspense>
        <Suspense><Signatures /></Suspense>
        <Suspense><Shakes /></Suspense>
        <Suspense><Croffles /></Suspense>
        <Suspense><Menu /></Suspense>
        <ShopPhotos />
        <Suspense><Visit /></Suspense>
        <Suspense><InstaStrip /></Suspense>
      </main>
      <Suspense>
        <Footer />
      </Suspense>
      <ColourChooser />
    </OrderProvider>
  );
}
