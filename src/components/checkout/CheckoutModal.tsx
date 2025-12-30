import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, Lock, Download, AlertCircle, FileKey } from 'lucide-react';
import { useCartStore, useUserStore } from '../../store/useStore';
import { Button } from '../ui/Button';
import { formatCurrency, simulateNetworkDelay, generateLicenseKey } from '../../lib/utils';
import { Purchase } from '../../lib/types';
import { addHours } from 'date-fns';

export const CheckoutModal = () => {
  const { items, isOpen, setIsOpen, clearCart } = useCartStore();
  const { addPurchase } = useUserStore();
  const [step, setStep] = useState<'review' | 'processing' | 'success'>('review');
  const [email, setEmail] = useState('demo@example.com');
  const [error, setError] = useState<string | null>(null);

  const total = items.reduce((sum, item) => sum + item.price, 0);

  const handlePayment = async () => {
    if (!email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }
    
    setStep('processing');
    setError(null);

    try {
      // Resilience: Simulate keeping connection alive (120s timeout simulation logic shortened for UX)
      await simulateNetworkDelay(2500);

      // Generate Artifacts
      const purchase: Purchase = {
        id: Math.random().toString(36).substr(2, 9),
        date: new Date().toISOString(),
        items: [...items],
        total,
        downloadToken: Math.random().toString(36).substr(2),
        licenses: items.map(item => ({
          key: generateLicenseKey(),
          productId: item.id,
          createdAt: new Date().toISOString(),
          expiresAt: addHours(new Date(), 24).toISOString()
        }))
      };

      addPurchase(purchase);
      clearCart();
      setStep('success');
    } catch (err) {
      setStep('review');
      setError('Transaction failed. The resilient layer caught a payment gateway timeout.');
    }
  };

  const close = () => {
    setIsOpen(false);
    setTimeout(() => setStep('review'), 300); // Reset after animation
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="bg-surface border border-slate-700 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-slate-700 bg-slate-900/50">
          <h2 className="text-xl font-bold text-white">Secure Checkout</h2>
          <button onClick={close} className="text-slate-400 hover:text-white"><X className="w-6 h-6" /></button>
        </div>

        {/* Body */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {step === 'review' && (
              <motion.div
                key="review"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                  {items.map(item => (
                    <div key={item.id} className="flex justify-between items-center bg-background/50 p-3 rounded-lg">
                      <div className="flex items-center gap-3">
                        <img src={item.thumbnail} alt="" className="w-10 h-10 rounded object-cover" />
                        <div>
                          <p className="font-medium text-sm">{item.title}</p>
                          <p className="text-xs text-slate-400">{item.format}</p>
                        </div>
                      </div>
                      <p className="font-mono">{formatCurrency(item.price)}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-slate-900/50 p-4 rounded-xl mb-6 space-y-3">
                   <div>
                     <label className="text-xs text-slate-400 uppercase font-semibold block mb-1">Email Address for Delivery</label>
                     <input 
                        type="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-background border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-primary"
                     />
                   </div>
                   <div className="flex justify-between items-center pt-2 border-t border-slate-700">
                     <span className="text-slate-400">Total Due</span>
                     <span className="text-2xl font-bold text-white">{formatCurrency(total)}</span>
                   </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2 text-red-400 text-sm mb-4 bg-red-400/10 p-3 rounded-lg">
                    <AlertCircle className="w-4 h-4" />
                    {error}
                  </div>
                )}

                <Button onClick={handlePayment} className="w-full" size="lg">
                  <Lock className="w-4 h-4" /> Pay Securely
                </Button>
                <p className="text-center text-xs text-slate-500 mt-4">
                  By clicking Pay, you agree to our digital distribution terms. Links expire in 24h.
                </p>
              </motion.div>
            )}

            {step === 'processing' && (
              <motion.div 
                key="processing"
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="relative w-16 h-16 mb-6">
                   <div className="absolute inset-0 border-4 border-slate-700 rounded-full"></div>
                   <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin"></div>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Processing Transaction</h3>
                <p className="text-slate-400">Verifying payment gateway handshake...</p>
                <p className="text-xs text-slate-600 mt-8 font-mono">KEEP_ALIVE: 120s ESTABLISHED</p>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                className="text-center py-4"
              >
                <div className="w-16 h-16 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Download className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Payment Confirmed!</h3>
                <p className="text-slate-400 mb-8">
                  Your digital assets are ready. We've sent a receipt to <span className="text-white">{email}</span>.
                </p>
                <div className="bg-slate-900/80 p-4 rounded-xl mb-6 border border-slate-700">
                  <div className="flex items-center gap-2 text-sm text-indigo-300 mb-2">
                    <FileKey className="w-4 h-4" /> License Keys Generated
                  </div>
                  <p className="text-xs text-slate-500">Assets added to your library.</p>
                </div>
                <Button onClick={close} className="w-full">
                  Access User Library
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};