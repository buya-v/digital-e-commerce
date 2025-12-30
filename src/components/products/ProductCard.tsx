import { motion } from 'framer-motion';
import { ShoppingCart, Check } from 'lucide-react';
import { Product } from '../../lib/types';
import { formatCurrency } from '../../lib/utils';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useCartStore } from '../../store/useStore';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem, items } = useCartStore();
  const isInCart = items.some(i => i.id === product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, boxShadow: '0 10px 30px -10px rgba(99,102,241,0.2)' }}
      transition={{ duration: 0.3 }}
      className="group relative bg-surface rounded-2xl border border-slate-800 overflow-hidden flex flex-col h-full"
    >
      {/* Thumbnail */}
      <div className="aspect-video w-full overflow-hidden bg-slate-900 relative">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
        />
        <div className="absolute top-3 right-3 flex gap-2">
          {product.tags.map(tag => (
            <Badge key={tag} className="bg-background/80 backdrop-blur-md">
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-white leading-tight">{product.title}</h3>
        </div>
        <div className="flex gap-4 text-xs text-slate-400 font-mono mb-4">
          <span>{product.format}</span>
          <span className="w-px h-4 bg-slate-700" />
          <span>{product.fileSize}</span>
        </div>
        <p className="text-sm text-slate-400 mb-6 line-clamp-2 flex-grow">
          {product.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-800">
          <span className="text-xl font-bold text-white">
            {formatCurrency(product.price)}
          </span>
          <Button
            size="sm"
            variant={isInCart ? 'secondary' : 'primary'}
            onClick={() => addItem(product)}
            disabled={isInCart}
          >
            {isInCart ? (
              <><Check className="w-4 h-4" /> Added</>
            ) : (
              <><ShoppingCart className="w-4 h-4" /> Add</>
            )}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};