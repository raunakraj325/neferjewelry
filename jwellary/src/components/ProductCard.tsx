import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  mrp: number;
  discount: number;
  category: string;
  image: string;
}

const ProductCard = ({ id, name, price, mrp, discount, category, image }: ProductCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
  >
    <Link to={`/product/${id}`} className="group block">
      <div className="aspect-square bg-card rounded-sm overflow-hidden mb-3 border border-border relative">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-destructive text-destructive-foreground text-[10px] font-bold px-2 py-0.5 rounded-sm">
            {discount}% OFF
          </span>
        )}
      </div>
      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{category}</p>
      <h3 className="font-display text-base font-medium text-foreground group-hover:text-gold transition-colors">{name}</h3>
      <div className="flex items-center gap-2 mt-1">
        <p className="text-sm font-semibold text-gold">₹{price.toLocaleString("en-IN")}</p>
        <p className="text-xs text-muted-foreground line-through">₹{mrp.toLocaleString("en-IN")}</p>
      </div>
    </Link>
  </motion.div>
);

export default ProductCard;
