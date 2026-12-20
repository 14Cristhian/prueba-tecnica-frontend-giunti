import { BackToTop } from "@/components/layout/BackToTop";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Contact } from "@/components/sections/Contact";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { CatalogProvider } from "@/features/catalog/catalog-context";
import { Catalog } from "@/features/catalog/components/Catalog";
import { CartProvider } from "@/features/cart/cart-context";
import { CartDrawer } from "@/features/cart/components/CartDrawer";
import { PRODUCTS } from "@/data/products";

export default function HomePage() {
  return (
    // CartProvider owns the shopping state; CatalogProvider owns the shared
    // search + category state so the header search and the grid stay in sync.
    <CartProvider products={PRODUCTS}>
      <CatalogProvider products={PRODUCTS}>
        <a
          href="#contenuto"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-primary-600 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Salta al contenuto
        </a>

        <Header />

        <main id="contenuto" tabIndex={-1} className="focus:outline-none">
          <Hero />
          <Features />
          <Catalog />
          <Contact />
        </main>

        <Footer />
        <CartDrawer />
        <BackToTop />
      </CatalogProvider>
    </CartProvider>
  );
}
