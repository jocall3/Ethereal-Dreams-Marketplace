
import React, { useMemo } from 'react';
import { useAppContext } from '../App';
// Added truncateAddress to the imports from utils to fix the reference error on line 64
import { formatEth, truncateAddress } from '../utils';

const Dashboard: React.FC = () => {
  const { marketData, userProfiles } = useAppContext();

  const stats = useMemo(() => {
    const totalAssets = marketData.length;
    const assetsForSale = marketData.filter(d => d.isForSale).length;
    const totalVolume = marketData.reduce((acc, d) => acc + (d.lastSoldPriceEth || 0), 0);
    const avgRarity = marketData.reduce((acc, d) => acc + d.rarityScore, 0) / (totalAssets || 1);
    
    return [
      { label: 'Total Assets', value: totalAssets, icon: 'fa-layer-group', color: 'text-blue-400' },
      { label: 'Market Liquidity', value: `${assetsForSale} Active`, icon: 'fa-faucet', color: 'text-cyan-400' },
      { label: 'Total Volume', value: `${totalVolume.toFixed(2)} ETH`, icon: 'fa-chart-area', color: 'text-green-400' },
      { label: 'Avg System Rarity', value: avgRarity.toFixed(1), icon: 'fa-gem', color: 'text-purple-400' },
    ];
  }, [marketData]);

  const recentActivity = useMemo(() => {
    return marketData
      .flatMap(d => d.history)
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 10);
  }, [marketData]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-[#161b2b] border border-slate-800 p-6 rounded-3xl shadow-lg relative overflow-hidden group">
            <div className={`absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform ${stat.color}`}>
              <i className={`fa-solid ${stat.icon} text-8xl`}></i>
            </div>
            <div className="relative">
              <p className="text-slate-500 font-black uppercase text-[10px] tracking-widest mb-1">{stat.label}</p>
              <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-[#161b2b] border border-slate-800 rounded-3xl p-8 shadow-lg">
          <header className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-black">Agentic Transaction Monitor</h3>
            <span className="px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-[10px] font-black uppercase flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Live Feed
            </span>
          </header>

          <div className="space-y-4">
            {recentActivity.map((activity, i) => (
              <div key={i} className="flex items-center gap-6 p-4 bg-[#0b0f1a] rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors group">
                 <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400 group-hover:bg-cyan-500 group-hover:text-white transition-all">
                    <i className={`fa-solid ${activity.type === 'mint' ? 'fa-wand-magic' : 'fa-hand-holding-dollar'}`}></i>
                 </div>
                 <div className="flex-1">
                    <p className="font-bold text-slate-200">{activity.details}</p>
                    <div className="flex gap-4 mt-1">
                      <span className="text-[10px] text-slate-500 font-mono uppercase">ID: {truncateAddress(activity.transactionId || 'INTERNAL_LOG')}</span>
                      <span className="text-[10px] text-cyan-500 font-mono uppercase">{activity.type} operation</span>
                    </div>
                 </div>
                 <div className="text-right">
                    <p className="font-black text-sm text-slate-400">{new Date(activity.timestamp).toLocaleTimeString()}</p>
                    <p className="text-[10px] text-slate-600 font-bold">{new Date(activity.timestamp).toLocaleDateString()}</p>
                 </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#1e1b4b] to-[#312e81] rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-10">
             <i className="fa-solid fa-robot text-[200px]"></i>
           </div>
           
           <h3 className="text-2xl font-black mb-4">Neural Infrastructure Insights</h3>
           <p className="text-slate-300 text-sm leading-relaxed mb-8">
             System-wide analysis detected a surge in <b>Cyberpunk</b> and <b>Surrealist</b> pattern generation. 
             Agentic monitors suggest increasing liquidity in the secondary materialization rails.
           </p>

           <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs font-black uppercase mb-2">
                  <span>Network Capacity</span>
                  <span>92%</span>
                </div>
                <div className="h-2 bg-black/30 rounded-full">
                  <div className="h-full w-[92%] bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-black uppercase mb-2">
                  <span>Integrity Verification</span>
                  <span>100%</span>
                </div>
                <div className="h-2 bg-black/30 rounded-full">
                  <div className="h-full w-full bg-green-400 rounded-full shadow-lg shadow-green-400/50"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-black uppercase mb-2">
                  <span>AI Core Efficiency</span>
                  <span>78%</span>
                </div>
                <div className="h-2 bg-black/30 rounded-full">
                  <div className="h-full w-[78%] bg-purple-400 rounded-full shadow-lg shadow-purple-400/50"></div>
                </div>
              </div>
           </div>

           <button className="w-full mt-10 py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl font-black text-sm transition-all backdrop-blur-md">
             GENERATE SYSTEM REPORT
           </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
