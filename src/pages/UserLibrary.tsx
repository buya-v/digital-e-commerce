import { useUserStore } from '../store/useStore';
import { Download, Key, Clock, ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

export const UserLibrary = () => {
  const { purchases } = useUserStore();

  if (purchases.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
        <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6">
          <ShieldCheck className="w-10 h-10 text-slate-600" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Library Empty</h2>
        <p className="text-slate-400 max-w-md">
          You haven't purchased any digital assets yet. Once you do, your secure download links and license keys will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <h1 className="text-3xl font-bold text-white mb-8">My Digital Library</h1>
      
      <div className="space-y-6">
        {purchases.map(purchase => (
          <div key={purchase.id} className="bg-surface border border-slate-800 rounded-2xl overflow-hidden">
            {/* Purchase Header */}
            <div className="bg-slate-900/50 px-6 py-4 flex justify-between items-center border-b border-slate-800">
              <div className="flex items-center gap-4">
                <span className="text-sm text-slate-400">Order #{purchase.id}</span>
                <span className="w-px h-4 bg-slate-700" />
                <span className="text-sm text-slate-400">{new Date(purchase.date).toLocaleDateString()}</span>
              </div>
              <Badge variant="success">Paid</Badge>
            </div>

            {/* Items */}
            <div className="divide-y divide-slate-800">
              {purchase.items.map((item, idx) => {
                const license = purchase.licenses.find(l => l.productId === item.id);
                return (
                  <div key={item.id} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-white/5 transition-colors">
                    <div className="flex items-center gap-4">
                      <img src={item.thumbnail} alt="" className="w-16 h-16 rounded-lg object-cover" />
                      <div>
                        <h3 className="font-bold text-white text-lg">{item.title}</h3>
                        <div className="flex items-center gap-3 text-sm text-slate-400 mt-1">
                          <span>v{item.version}</span>
                          <span className="w-1 h-1 bg-slate-600 rounded-full" />
                          <span>{item.fileSize}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-3">
                      <div className="flex gap-2 w-full md:w-auto">
                         <Button size="sm" className="flex-1 md:flex-none">
                           <Download className="w-4 h-4 mr-2" />
                           Download Asset
                         </Button>
                      </div>
                      
                      {license && (
                         <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded px-3 py-1.5">
                           <Key className="w-3 h-3 text-primary" />
                           <code className="font-mono text-xs text-indigo-200">{license.key}</code>
                         </div>
                      )}
                      <div className="flex items-center gap-1 text-xs text-amber-500/80">
                        <Clock className="w-3 h-3" />
                        <span>Link expires in 23h 59m</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};