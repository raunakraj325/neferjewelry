import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const CheckoutPage = () => {
  const { items, totalPrice } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", address: "" });

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) {
      toast.error("Please fill all fields");
      return;
    }
    // Store order info for payment page
    sessionStorage.setItem("checkout-info", JSON.stringify(form));
    navigate("/payment");
  };

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <h1 className="font-display text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid md:grid-cols-5 gap-8">
        <form onSubmit={handleSubmit} className="md:col-span-3 space-y-5">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5">Full Name</label>
            <input
              value={form.name}
              onChange={update("name")}
              className="w-full px-4 py-2.5 bg-card border border-border rounded-sm text-sm focus:outline-none focus:border-gold"
              placeholder="Your full name"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5">Phone Number</label>
            <input
              value={form.phone}
              onChange={update("phone")}
              className="w-full px-4 py-2.5 bg-card border border-border rounded-sm text-sm focus:outline-none focus:border-gold"
              placeholder="+91 98765 43210"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5">Shipping Address</label>
            <textarea
              value={form.address}
              onChange={update("address")}
              rows={3}
              className="w-full px-4 py-2.5 bg-card border border-border rounded-sm text-sm focus:outline-none focus:border-gold resize-none"
              placeholder="Full shipping address"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gold-gradient text-primary-foreground py-3 text-sm font-semibold uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity"
          >
            Proceed to Payment
          </button>
        </form>

        <div className="md:col-span-2">
          <div className="bg-card border border-border p-5 rounded-sm">
            <h3 className="font-display font-semibold mb-4">Order Summary</h3>
            <div className="space-y-3 mb-4">
              {items.map((item) => (
                <div key={`${item.id}-${item.size}`} className="flex justify-between text-sm">
                  <span className="text-muted-foreground truncate max-w-[150px]">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-medium">₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border pt-3 flex justify-between font-semibold">
              <span>Total</span>
              <span className="text-gold">₹{totalPrice.toLocaleString("en-IN")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
