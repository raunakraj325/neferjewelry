const UPI_ID = "yourupiid@bank";
const BRAND_NAME = "AUORA Jewelry";

interface UpiPaymentButtonsProps {
  amount: number;
}

const upiApps = [
  { name: "Paytm", icon: "💳" },
  { name: "PhonePe", icon: "📱" },
  { name: "Google Pay", icon: "🅖" },
  { name: "Other UPI", icon: "🔗" },
];

const UpiPaymentButtons = ({ amount }: UpiPaymentButtonsProps) => {
  const generateUpiLink = () =>
    `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(BRAND_NAME)}&am=${amount}&cu=INR`;

  return (
    <div className="space-y-3">
      <h3 className="font-display text-lg font-semibold text-foreground">Pay via UPI</h3>
      <p className="text-sm text-muted-foreground">
        Total: <span className="font-semibold text-gold">₹{amount.toLocaleString("en-IN")}</span>
      </p>
      <div className="grid grid-cols-2 gap-3">
        {upiApps.map((app) => (
          <a
            key={app.name}
            href={generateUpiLink()}
            className="flex items-center gap-2 justify-center py-3 px-4 rounded-sm border border-border bg-card hover:border-gold hover:bg-cream transition-colors text-sm font-medium text-foreground"
          >
            <span className="text-lg">{app.icon}</span>
            {app.name}
          </a>
        ))}
      </div>
      <p className="text-xs text-muted-foreground text-center mt-2">
        UPI ID: {UPI_ID}
      </p>
    </div>
  );
};

export default UpiPaymentButtons;
