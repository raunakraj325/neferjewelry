import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import products from "@/data/products.json";
import ProductCard from "@/components/ProductCard";
import { Search } from "lucide-react";

const categories = ["All", "Chain", "Rings", "Earrings", "Nose Pin", "Bracelet","abc"];

const CatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    let result = products;
    if (activeCategory !== "All") result = result.filter((p) => p.category === activeCategory);
    if (search) result = result.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
    return result;
  }, [activeCategory, search]);

  const handleCategoryClick = (cat: string) => {
    setActiveCategory(cat);
    if (cat === "All") searchParams.delete("category");
    else searchParams.set("category", cat);
    setSearchParams(searchParams);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-display text-4xl font-bold text-center mb-2">Our Collection</h1>
      <p className="text-muted-foreground text-center mb-10">Browse our curated jewelry pieces</p>

      {/* Search */}
      <div className="max-w-md mx-auto mb-8 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search jewelry..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-card border border-border rounded-sm text-sm focus:outline-none focus:border-gold transition-colors"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryClick(cat)}
            className={`px-5 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors ${
              activeCategory === cat
                ? "bg-gold-gradient text-primary-foreground"
                : "border border-border text-muted-foreground hover:border-gold hover:text-gold"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Products */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} id={p.id} name={p.name} price={p.price} mrp={p.mrp} discount={p.discount} category={p.category} image={p.images[0]} />
          ))}
        </div>
      ) : (
        <p className="text-center text-muted-foreground py-20">No products found.</p>
      )}
    </div>
  );
};

export default CatalogPage;
