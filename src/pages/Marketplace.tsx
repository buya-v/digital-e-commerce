import { ProductCard } from '../components/products/ProductCard';
import { PRODUCTS } from '../store/useStore';
import { Search } from 'lucide-react';

export const Marketplace = () => {
  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="py-12 mb-8 border-b border-slate-800">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold text-white mb-4">
            Premium Digital Assets for <span className="text-primary">Creators</span>
          </h1>
          <p className="text-lg text-slate-400 mb-8">
            Instant delivery of software, 3D models, and educational resources. 
            Securely hosted and verified.
          </p>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search verified assets (e.g., 'Synth', 'React', 'Low Poly')..."
              className="w-full bg-surface border border-slate-700 rounded-xl pl-12 pr-4 py-4 text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
            />
          </div>
        </div>
      </section>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PRODUCTS.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};