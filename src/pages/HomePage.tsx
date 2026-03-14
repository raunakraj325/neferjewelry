import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import products from "@/data/products.json";
import ProductCard from "@/components/ProductCard";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-jewelry.jpg";

const categories = [
  { name: "Chain", emoji: "⛓️" },
  { name: "Rings", emoji: "💍" },
  { name: "Earrings", emoji: "✨" },
  { name: "Nose Pin", emoji: "💎" },
  { name: "Bracelet", emoji: "📿" },
];

const HomePage = () => {
  const featured = products.filter((p) => p.featured);

  return (
    <div>
      {/* Hero */}
      <section className="bg-charcoal-gradient text-cream min-h-[80vh] flex items-center relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Luxury jewelry collection" className="w-full h-full object-cover opacity-30" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <p className="text-gold-light text-sm uppercase tracking-[0.3em] mb-4 font-body">Handcrafted with love</p>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight mb-6">
              Jewelry That Tells <span className="italic text-gold-light">Your Story</span>
            </h1>
            <p className="text-cream/70 text-lg mb-8 max-w-lg font-body">
              Discover our collection of handcrafted jewelry — designed for the modern woman who values elegance and authenticity.
            </p>
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 bg-gold-gradient text-primary-foreground px-8 py-3 text-sm font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity rounded-sm"
            >
              Shop Collection <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 container mx-auto px-4">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h2 className="font-display text-3xl font-bold text-center mb-2">Shop by Category</h2>
          <p className="text-muted-foreground text-center mb-12">Find the perfect piece for every occasion</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={`/catalog?category=${cat.name}`}
                className="flex flex-col items-center gap-3 p-6 bg-card border border-border rounded-sm hover:border-gold hover:shadow-lg transition-all group"
              >
                <span className="text-3xl">{cat.emoji}</span>
                <span className="text-sm font-medium uppercase tracking-wider text-foreground group-hover:text-gold transition-colors">
                  {cat.name === "Nose Pin" ? "Nose Pins" : cat.name + "s"}
                </span>
              </Link>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Featured */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-3xl font-bold text-center mb-2">Featured Pieces</h2>
          <p className="text-muted-foreground text-center mb-12">Our most loved designs</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featured.slice(0, 8).map((p) => (
              <ProductCard key={p.id} id={p.id} name={p.name} price={p.price} mrp={p.mrp} discount={p.discount} category={p.category} image={p.images[0]} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 border border-foreground text-foreground px-8 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-foreground hover:text-background transition-colors rounded-sm"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Intro */}
      <section className="py-20 container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl font-bold mb-4">The AUORA Promise</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Every piece in our collection is handcrafted by skilled artisans using ethically sourced materials. 
            We believe jewelry should be more than an accessory — it should be a reflection of your unique spirit.
          </p>
          <Link to="/about" className="text-gold font-semibold text-sm uppercase tracking-wider hover:underline">
            Our Story →
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
