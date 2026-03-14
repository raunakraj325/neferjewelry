import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";

const CartPage = () => {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
        <h1 className="font-display text-2xl font-bold mb-2">Your cart is empty</h1>
        <p className="text-muted-foreground mb-6">Discover our beautiful jewelry collection</p>
        <Link
          to="/catalog"
          className="inline-flex items-center gap-2 bg-gold-gradient text-primary-foreground px-8 py-3 text-sm font-semibold uppercase tracking-wider rounded-sm"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="font-display text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="space-y-4 mb-8">
        {items.map((item) => (
          <div key={`${item.id}-${item.size}`} className="flex items-center gap-4 p-4 bg-card border border-border rounded-sm">
            <Link to={`/product/${item.id}`} className="shrink-0">
              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-sm border border-border hover:opacity-80 transition-opacity" />
            </Link>
            <div className="flex-1 min-w-0">
              <Link to={`/product/${item.id}`} className="hover:text-gold transition-colors">
                <h3 className="font-display font-semibold text-sm truncate">{item.name}</h3>
              </Link>
              <p className="text-xs text-muted-foreground">Size: {item.size}</p>
              <p className="text-sm font-semibold text-gold">₹{item.price.toLocaleString("en-IN")}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                className="w-8 h-8 flex items-center justify-center border border-border rounded-sm hover:border-gold"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                className="w-8 h-8 flex items-center justify-center border border-border rounded-sm hover:border-gold"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
            <button onClick={() => removeFromCart(item.id, item.size)} className="text-muted-foreground hover:text-destructive">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="border-t border-border pt-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Total</p>
          <p className="text-2xl font-bold text-gold">₹{totalPrice.toLocaleString("en-IN")}</p>
        </div>
        <Link
          to="/checkout"
          className="inline-flex items-center gap-2 bg-gold-gradient text-primary-foreground px-8 py-3 text-sm font-semibold uppercase tracking-wider rounded-sm"
        >
          Checkout <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};

export default CartPage;
