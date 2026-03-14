import { useState } from "react";
import { toast } from "sonner";
import { Mail, Phone, MapPin } from "lucide-react";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill all fields");
      return;
    }
    toast.success("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="font-display text-4xl font-bold text-center mb-2">Get in Touch</h1>
      <p className="text-muted-foreground text-center mb-12">We'd love to hear from you</p>

      <div className="grid md:grid-cols-2 gap-12">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5">Name</label>
            <input
              value={form.name}
              onChange={update("name")}
              className="w-full px-4 py-2.5 bg-card border border-border rounded-sm text-sm focus:outline-none focus:border-gold"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={update("email")}
              className="w-full px-4 py-2.5 bg-card border border-border rounded-sm text-sm focus:outline-none focus:border-gold"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider block mb-1.5">Message</label>
            <textarea
              value={form.message}
              onChange={update("message")}
              rows={5}
              className="w-full px-4 py-2.5 bg-card border border-border rounded-sm text-sm focus:outline-none focus:border-gold resize-none"
              placeholder="Your message..."
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gold-gradient text-primary-foreground py-3 text-sm font-semibold uppercase tracking-wider rounded-sm hover:opacity-90"
          >
            Send Message
          </button>
        </form>

        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <Mail className="w-5 h-5 text-gold mt-0.5" />
            <div>
              <h3 className="font-semibold text-sm mb-1">Email</h3>
              <p className="text-muted-foreground text-sm">hello@auora.in</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Phone className="w-5 h-5 text-gold mt-0.5" />
            <div>
              <h3 className="font-semibold text-sm mb-1">Phone</h3>
              <p className="text-muted-foreground text-sm">+91 98765 43210</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <MapPin className="w-5 h-5 text-gold mt-0.5" />
            <div>
              <h3 className="font-semibold text-sm mb-1">Address</h3>
              <p className="text-muted-foreground text-sm">
                AUORA Jewelry Studio<br />
                Bandra West, Mumbai<br />
                Maharashtra 400050, India
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
