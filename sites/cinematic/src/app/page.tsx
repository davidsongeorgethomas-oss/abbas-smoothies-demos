import { Suspense } from "react";
import { OrderProvider } from "@/lib/order";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Preloader } from "@/components/Preloader";
import { AddedToast, Cursor, MobileBar, Nav } from "@/components/Chrome";
import { Hero } from "@/components/Hero";
import { OrderDrawer } from "@/components/OrderDrawer";
import { ShopPhotos } from "@/components/ShopPhotos";
import { ColourChooser } from "@/components/ColourChooser";
import { Bistachio, Colour, Croffles, Film, Footer, Lineup, Menu, Ticker, Visit } from "@/components/Sections";

export default function Home() {
  return (
    <OrderProvider>
      <SmoothScroll />
      <Preloader />
      <Cursor />
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <Suspense>
          <Lineup />
        </Suspense>
        <Suspense>
          <Film />
        </Suspense>
        <Suspense>
          <Colour />
        </Suspense>
        <Suspense>
          <Croffles />
        </Suspense>
        <Suspense>
          <Bistachio />
        </Suspense>
        <Suspense>
          <Menu />
        </Suspense>
        <Suspense>
          <ShopPhotos />
          <Visit />
        </Suspense>
      </main>
      <Suspense>
        <Footer />
      </Suspense>
      <MobileBar />
      <AddedToast />
      <OrderDrawer />
      <ColourChooser />
    </OrderProvider>
  );
}
