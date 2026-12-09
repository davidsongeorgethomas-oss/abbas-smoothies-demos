import Link from "next/link";
import { JarSVG } from "@/components/JarSVG";

export default function NotFound() {
  return (
    <main id="main" className="grain relative flex min-h-svh flex-col items-center justify-center bg-dragon px-6 text-center text-cream">
      <div className="wobble">
        <JarSVG colors={["#FFF3D6", "#FFF3D6", "#FFF3D6"]} fill={0.08} className="h-56 w-auto" drips={false} label />
      </div>
      <p className="font-display mt-6 text-8xl md:text-9xl">404</p>
      <h1 className="font-display mt-2 text-4xl md:text-6xl">Zis page? Empty.</h1>
      <p className="mt-3 max-w-md text-lg font-semibold">Like a mango smoothie left alone wiz Abbas. Gone, my friend.</p>
      <Link href="/" className="btn mt-8 bg-mango text-ink">
        Back to za smoozies
      </Link>
    </main>
  );
}
