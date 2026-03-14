import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-[#023020] text-white">
    <div className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h3 className="font-display text-2xl font-bold mb-4">
            AUORA<span className="text-gold">.</span>
          </h3>
          <p className="text-sm text-white leading-relaxed">
            Handcrafted jewelry for the modern woman. Timeless elegance, contemporary design.
          </p>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider mb-4 text-white">Shop</h4>
          <ul className="space-y-2 text-sm text-white">
            <li><Link to="/catalog?category=Chain" className="hover:text-white transition-colors">Chains</Link></li>
            <li><Link to="/catalog?category=Rings" className="hover:text-white transition-colors">Rings</Link></li>
            <li><Link to="/catalog?category=Earrings" className="hover:text-white transition-colors">Earrings</Link></li>
            <li><Link to="/catalog?category=Nose Pin" className="hover:text-white transition-colors">Nose Pins</Link></li>
            <li><Link to="/catalog?category=Bracelet" className="hover:text-white transition-colors">Bracelets</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider mb-4 text-white">Company</h4>
          <ul className="space-y-2 text-sm text-white">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wider mb-4 text-white">Contact</h4>
          <ul className="space-y-2 text-sm text-white">
            <li>hello@auora.in</li>
            <li>+91 98765 43210</li>
            <li>Mumbai, India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white mt-12 pt-8 text-center text-xs text-white">
        © 2026 AUORA Jewelry. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
