import { useCart } from "@/context/CartContext";
import { useNavigate } from "react-router-dom";
import UpiPaymentButtons from "@/components/UpiPaymentButtons";
import { CheckCircle } from "lucide-react";
import { useState } from "react";

const PaymentPage = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [confirmed, setConfirmed] = useState(false);

  if (items.length === 0 && !confirmed) {
    navigate("/cart");
    return null;
  }

  const handleConfirm = () => {
    setConfirmed(true);
    clearCart();
    sessionStorage.removeItem("checkout-info");
  };

  if (confirmed) {
    return (
      <div className="container mx-auto px-4 py-20 text-center max-w-md">
        <CheckCircle className="w-16 h-16 mx-auto text-gold mb-4" />
        <h1 className="font-display text-2xl font-bold mb-2">Order Placed!</h1>
        <p className="text-muted-foreground mb-6">
          Thank you for your order. We'll confirm once payment is received.
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-gold-gradient text-primary-foreground px-8 py-3 text-sm font-semibold uppercase tracking-wider rounded-sm"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-md">
      <h1 className="font-display text-3xl font-bold mb-8">Payment</h1>

      <div className="bg-card border border-border p-6 rounded-sm mb-6">
        <UpiPaymentButtons amount={totalPrice} />
      </div>

      <button
        onClick={handleConfirm}
        className="w-full bg-gold-gradient text-primary-foreground py-3 text-sm font-semibold uppercase tracking-wider rounded-sm hover:opacity-90"
      >
        I've Completed Payment
      </button>
      <p className="text-xs text-muted-foreground text-center mt-3">
        Click after completing payment via your UPI app
      </p>
    </div>
  );
};

export default PaymentPage;
