import { Skeleton } from "@/components/ui/skeleton";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Bookmark,
  Mail,
  Search,
  Send,
  ShoppingBag,
  Star,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { SiInstagram, SiPinterest, SiX } from "react-icons/si";
import type { Product } from "./backend.d";
import { useCategories, useProductsByCategory } from "./hooks/useQueries";

const queryClient = new QueryClient();

const SKELETON_IDS = ["a", "b", "c", "d", "e", "f", "g", "h"];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${
            i <= Math.round(rating)
              ? "fill-star text-star"
              : "fill-muted text-muted-foreground/30"
          }`}
        />
      ))}
    </div>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const seedId = Number(product.id) || index + 1;
  const imgSrc =
    product.imageUrl || `https://picsum.photos/seed/${seedId}/400/300`;

  return (
    <motion.article
      data-ocid={`product.item.${index + 1}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="bg-card rounded-2xl shadow-card hover:shadow-card-hover transition-shadow duration-200 flex flex-col overflow-hidden group"
    >
      <div className="relative overflow-hidden">
        <img
          src={imgSrc}
          alt={product.title}
          className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              `https://picsum.photos/seed/${seedId + 100}/400/300`;
          }}
        />
        {product.badge && (
          <span className="absolute top-2 left-2 bg-orange text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
            {product.badge}
          </span>
        )}
      </div>
      <div className="flex flex-col flex-1 p-4 gap-2">
        <h3 className="text-sm font-semibold text-foreground line-clamp-2 leading-snug">
          {product.title}
        </h3>
        <div className="flex items-center gap-1.5">
          <StarRating rating={product.rating} />
          <span className="text-[11px] text-muted-foreground">
            ({Number(product.reviewCount).toLocaleString()})
          </span>
        </div>
        <div className="flex items-baseline justify-between mt-auto pt-1">
          <span className="text-[11px] text-muted-foreground">Price:</span>
          <span className="text-sm font-bold text-foreground">
            {product.price}
          </span>
        </div>
        <span className="text-[11px] text-muted-foreground capitalize">
          {product.category}
        </span>
        <a
          data-ocid={`product.button.${index + 1}`}
          href={product.amazonLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 w-full bg-orange hover:bg-orange-hover text-white font-semibold text-sm py-2.5 rounded-full text-center transition-colors duration-150 block"
        >
          Shop on Amazon
        </a>
      </div>
    </motion.article>
  );
}

function SkeletonCard() {
  return (
    <div className="bg-card rounded-2xl shadow-card overflow-hidden">
      <Skeleton className="w-full aspect-[4/3]" />
      <div className="p-4 flex flex-col gap-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-24 mt-1" />
        <Skeleton className="h-9 w-full mt-2 rounded-full" />
      </div>
    </div>
  );
}

function Header({ onSearch }: { onSearch: (q: string) => void }) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img
              src="/assets/generated/amazefinds-icon-transparent.dim_48x48.png"
              alt="AmazeFinds"
              className="w-8 h-8 object-contain"
            />
            <span className="text-lg font-bold text-foreground tracking-tight">
              AmazeFinds
            </span>
          </div>
          {/* Nav */}
          <nav
            className="hidden md:flex items-center gap-6"
            aria-label="Main navigation"
          >
            {["Explore", "Categories", "Gift Ideas", "Deals"].map((item) => (
              <a
                key={item}
                data-ocid={`nav.${item.toLowerCase().replace(" ", "_")}.link`}
                href="/"
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
          {/* Utility icons */}
          <div className="flex items-center gap-3 text-muted-foreground">
            <button
              type="button"
              className="hover:text-foreground transition-colors"
              aria-label="Bookmarks"
            >
              <Bookmark className="w-5 h-5" />
            </button>
            <button
              type="button"
              className="hover:text-foreground transition-colors"
              aria-label="Profile"
            >
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
        {/* Search row */}
        <div className="pb-3">
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              data-ocid="search.input"
              type="text"
              placeholder="Search curated finds…"
              onChange={(e) => onSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-border bg-white text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring shadow-xs"
            />
          </div>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-background py-16 px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto"
      >
        <div className="flex items-center justify-center gap-2 mb-4">
          <ShoppingBag className="w-6 h-6 text-orange" />
          <span className="text-sm font-semibold text-orange uppercase tracking-widest">
            Curated Collections
          </span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight mb-4">
          Discover Amazing Finds
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-lg mx-auto">
          Hand-picked products from Amazon India, curated to help you shop
          smarter. Prices shown in INR.
        </p>
        <a
          data-ocid="hero.primary_button"
          href="#products"
          className="inline-block bg-primary text-white font-semibold px-8 py-3 rounded-full hover:opacity-90 transition-opacity"
        >
          Explore Collections
        </a>
      </motion.div>
    </section>
  );
}

function CategoryChips({
  categories,
  selected,
  onSelect,
}: {
  categories: string[];
  selected: string;
  onSelect: (c: string) => void;
}) {
  const all = ["All", ...categories];
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div
        className="flex items-center gap-2 overflow-x-auto pb-1"
        role="tablist"
        aria-label="Category filter"
      >
        {all.map((cat) => (
          <button
            type="button"
            key={cat}
            data-ocid={`category.${cat.toLowerCase().replace(/[^a-z0-9]/g, "_")}.tab`}
            role="tab"
            aria-selected={selected === cat}
            onClick={() => onSelect(cat)}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              selected === cat
                ? "bg-primary text-white shadow-xs"
                : "bg-white border border-border text-foreground hover:bg-secondary"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}

function ProductGrid({
  products,
  isLoading,
  searchQuery,
}: {
  products: Product[];
  isLoading: boolean;
  searchQuery: string;
}) {
  const filtered = searchQuery
    ? products.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : products;

  return (
    <section
      id="products"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16"
    >
      {isLoading ? (
        <div
          data-ocid="products.loading_state"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {SKELETON_IDS.map((id) => (
            <SkeletonCard key={id} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          data-ocid="products.empty_state"
          className="text-center py-20 text-muted-foreground"
        >
          <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="font-medium">No products found</p>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={filtered.map((p) => String(p.id)).join("-")}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            {filtered.map((product, i) => (
              <ProductCard
                key={String(product.id)}
                product={product}
                index={i}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined"
      ? encodeURIComponent(window.location.hostname)
      : "";

  return (
    <footer className="bg-white border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand + links */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img
                src="/assets/generated/amazefinds-icon-transparent.dim_48x48.png"
                alt="AmazeFinds"
                className="w-6 h-6 object-contain"
              />
              <span className="font-bold text-foreground">AmazeFinds</span>
            </div>
            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
              Curating the best Amazon finds for every lifestyle.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {["About", "Contact", "Terms", "Affiliate Disclosure"].map(
                (link) => (
                  <a
                    key={link}
                    data-ocid={`footer.${link.toLowerCase().replace(" ", "_")}.link`}
                    href="/"
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link}
                  </a>
                ),
              )}
            </div>
          </div>
          {/* Social */}
          <div className="flex flex-col items-start md:items-center">
            <p className="text-sm font-semibold text-foreground mb-3">
              Follow Us
            </p>
            <div className="flex items-center gap-4">
              <a
                data-ocid="footer.pinterest.link"
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="text-muted-foreground hover:text-red-500 transition-colors"
              >
                <SiPinterest className="w-5 h-5" />
              </a>
              <a
                data-ocid="footer.instagram.link"
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <SiInstagram className="w-5 h-5" />
              </a>
              <a
                data-ocid="footer.twitter.link"
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X / Twitter"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <SiX className="w-5 h-5" />
              </a>
            </div>
          </div>
          {/* Newsletter */}
          <div>
            <p className="text-sm font-semibold text-foreground mb-1">
              Stay in the loop
            </p>
            <p className="text-xs text-muted-foreground mb-3">
              Get weekly picks delivered to your inbox.
            </p>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <input
                  data-ocid="newsletter.input"
                  type="email"
                  placeholder="Your email…"
                  className="w-full pl-8 pr-3 py-2 text-sm rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <button
                type="button"
                data-ocid="newsletter.submit_button"
                className="bg-orange hover:bg-orange-hover text-white p-2 rounded-lg transition-colors"
                aria-label="Subscribe"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[11px] text-muted-foreground">
            As an Amazon Associate, we earn from qualifying purchases.
          </p>
          <p className="text-[11px] text-muted-foreground">
            © {year}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function StoreFront() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: categories = [] } = useCategories();
  const { data: products = [], isLoading } =
    useProductsByCategory(selectedCategory);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onSearch={setSearchQuery} />
      <main className="flex-1">
        <Hero />
        <CategoryChips
          categories={categories}
          selected={selectedCategory}
          onSelect={(c) => {
            setSelectedCategory(c);
            setSearchQuery("");
          }}
        />
        <ProductGrid
          products={products}
          isLoading={isLoading}
          searchQuery={searchQuery}
        />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <StoreFront />
    </QueryClientProvider>
  );
}
