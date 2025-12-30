import { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Marketplace } from './pages/Marketplace';
import { UserLibrary } from './pages/UserLibrary';
import { CheckoutModal } from './components/checkout/CheckoutModal';
import { ErrorBoundary } from './components/resilience/ErrorBoundary';

function App() {
  // Simple client-side routing for demo purposes
  const [view, setView] = useState<'marketplace' | 'library'>('marketplace');

  return (
    <div className="min-h-screen bg-background text-slate-200 selection:bg-primary/30 selection:text-white">
      <ErrorBoundary>
        <Navbar currentView={view} setView={setView} />
        
        <main className="max-w-7xl mx-auto px-4 pt-24 pb-12">
          {view === 'marketplace' ? <Marketplace /> : <UserLibrary />}
        </main>

        <CheckoutModal />
        
        <footer className="border-t border-slate-800 mt-auto py-12">
          <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
            <p>&copy; 2024 DigiCore E-Commerce Platform. All rights reserved.</p>
            <p className="mt-2">System Status: <span className="text-emerald-500">● Operational</span> (v1.2.0)</p>
          </div>
        </footer>
      </ErrorBoundary>
    </div>
  );
}

export default App;