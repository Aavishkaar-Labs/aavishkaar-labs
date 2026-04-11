import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Products } from "@/components/products";
import { Features } from "@/components/features";
import { CTA } from "@/components/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Products />
      <Features />
      <CTA />
    </>
  );
}
