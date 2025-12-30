import { ShoppingCart, Library, Package } from 'lucide-react';
import { useCartStore } from '../../store/useStore';
import { Button } from '../ui/Button';
import { cn } from '../../lib/utils';

interface NavbarProps {
  currentView: 'marketplace' | 'library';
  setView: (view: 'marketplace' | 'library') => void;
}

export const Navbar = ({ currentView, setView }: NavbarProps) => {
  const { items, setIsOpen } = useCartStore();

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setView('marketplace')}
        >
          <div className="w-8 h-8 bg-gradient-to-tr from-primary to-purple-500 rounded-lg flex items-center justify-center shadow-glow">
            <Package className="text-white w-5 h-5" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">DigiCore<span className="text-primary">.io</span></span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setView('library')}
            className={cn(
              "flex items-center gap-2 px-3 py-2 rounded-lg transition-colors text-sm font-medium",
              currentView === 'library' ? "text-primary bg-primary/10" : "text-slate-400 hover:text-white"
            )}
          >
            <Library className="w-4 h-4" />
            Library
          </button>

          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setIsOpen(true)}
            className="relative"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Cart
            {items.length > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-white text-xs flex items-center justify-center rounded-full border border-background">
                {items.length}
              </span>
            )}
          </Button>
        </div>
      </div>
    </nav>
  );
};