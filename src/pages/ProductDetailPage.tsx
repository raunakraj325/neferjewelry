import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import products from "@/data/products.json";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, ArrowLeft, Plus, Minus } from "lucide-react";
import { toast } from "sonner";

const ProductDetailPage = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState("");
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-2xl mb-4">Product not found</h1>
        <Link to="/catalog" className="text-gold hover:underline">Back to catalog</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Please select a size");
      return;
    }
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        size: selectedSize,
      });
    }
    toast.success(`${product.name} (x${quantity}) added to cart!`);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <Link to="/catalog" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-gold mb-8">
        <ArrowLeft className="w-4 h-4" /> Back to Shop
      </Link>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          <div className="aspect-square bg-card border border-border rounded-sm overflow-hidden mb-3 relative">
            <img src={product.images[activeImage]} alt={product.name} className="w-full h-full object-cover" />
            {product.discount > 0 && (
              <span className="absolute top-3 left-3 bg-destructive text-destructive-foreground text-xs font-bold px-3 py-1 rounded-sm">
                {product.discount}% OFF
              </span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-16 h-16 border rounded-sm overflow-hidden ${
                    i === activeImage ? "border-gold" : "border-border"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">{product.category}</p>
          <h1 className="font-display text-3xl font-bold mb-3">{product.name}</h1>
          
          {/* Pricing */}
          <div className="flex items-center gap-3 mb-6">
            <p className="text-2xl font-semibold text-gold">₹{product.price.toLocaleString("en-IN")}</p>
            <p className="text-lg text-muted-foreground line-through">₹{product.mrp.toLocaleString("en-IN")}</p>
            <span className="text-xs font-bold text-destructive bg-destructive/10 px-2 py-1 rounded-sm">
              {product.discount}% OFF
            </span>
          </div>
          
          <p className="text-muted-foreground leading-relaxed mb-8">{product.description}</p>

          {/* Sizes */}
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-wider mb-3">Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 text-xs font-medium border rounded-sm transition-colors ${
                    selectedSize === size
                      ? "border-gold bg-gold text-primary-foreground"
                      : "border-border text-foreground hover:border-gold"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-wider mb-3">Quantity</p>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center border border-border rounded-sm hover:border-gold transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 h-10 flex items-center justify-center border border-border rounded-sm hover:border-gold transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full flex items-center justify-center gap-2 bg-gold-gradient text-primary-foreground py-3 text-sm font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity rounded-sm"
          >
            <ShoppingBag className="w-4 h-4" /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
