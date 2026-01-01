
import React, { useState, useMemo } from 'react';
import { useAppContext } from '../App';
import { DreamNFT, MarketplaceSort } from '../types';
// Added mockBackend to the imports from utils to fix the reference error on line 35
import { formatEth, truncateAddress, mockBackend } from '../utils';

const Marketplace: React.FC = () => {
  const { marketData, updateMarketItem, currentUser, fetchMarketData } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('All');
  const [sort, setSort] = useState<MarketplaceSort>({ by: 'timestamp', direction: 'desc' });
  const [selectedNFT, setSelectedNFT] = useState<DreamNFT | null>(null);

  const filteredData = useMemo(() => {
    let data = marketData.filter(nft => 
      (selectedStyle === 'All' || nft.style === selectedStyle) &&
      (nft.prompt.toLowerCase().includes(searchQuery.toLowerCase()) || 
       nft.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())))
    );

    return data.sort((a, b) => {
      const fieldA = a[sort.by] ?? 0;
      const fieldB = b[sort.by] ?? 0;
      return sort.direction === 'asc' 
        ? (fieldA > fieldB ? 1 : -1) 
        : (fieldA < fieldB ? 1 : -1);
    });
  }, [marketData, searchQuery, selectedStyle, sort]);

  const styles = ['All', ...new Set(marketData.map(d => d.style))];

  const handleBuy = async (nft: DreamNFT) => {
    if (!currentUser) return alert("Connect Identity First");
    try {
      await mockBackend.buyNFT(nft.tokenId, currentUser.walletAddress, nft.priceEth || 0);
      await fetchMarketData();
      alert("Asset Settled Successfully!");
    } catch (e) {
      alert("Settlement Failed");
    }
  };

  return (
    <div className="space-y-6">
      <section className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96 group">
          <i className="fa-solid fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400"></i>
          <input 
            type="text" 
            placeholder="Search neural patterns..."
            className="w-full bg-[#161b2b] border border-slate-800 rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500 transition-all outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex gap-2 overflow-x-auto w-full md:w-auto custom-scrollbar pb-2">
          {styles.map(style => (
            <button
              key={style}
              onClick={() => setSelectedStyle(style)}
              className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                selectedStyle === style 
                ? 'bg-cyan-500 text-white' 
                : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800'
              }`}
            >
              {style}
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredData.map(nft => (
          <div 
            key={nft.tokenId}
            className="bg-[#161b2b] border border-slate-800 rounded-3xl overflow-hidden group hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500"
          >
            <div className="relative h-64 overflow-hidden">
              <img 
                src={nft.visualizationUrl} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                alt="dream"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f1a] to-transparent opacity-60"></div>
              
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-lg text-[10px] font-black text-cyan-400 border border-cyan-500/30">
                  {nft.style}
                </span>
                <span className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-lg text-[10px] font-black text-purple-400 border border-purple-500/30">
                  RARITY: {nft.rarityScore}
                </span>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <h3 className="font-black text-lg line-clamp-1 group-hover:text-cyan-400 transition-colors">
                {nft.prompt}
              </h3>
              
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-slate-700"></div>
                  <span className="text-slate-500">{truncateAddress(nft.owner)}</span>
                </div>
                <div className="text-right">
                  <p className="text-slate-500 uppercase font-black text-[9px]">Floor Price</p>
                  <p className="text-cyan-400 font-bold">{nft.priceEth ? `${nft.priceEth} ETH` : 'Not for Sale'}</p>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button 
                  onClick={() => setSelectedNFT(nft)}
                  className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold transition-all text-sm"
                >
                  View Data
                </button>
                {nft.isForSale && nft.owner !== currentUser?.walletAddress && (
                  <button 
                    onClick={() => handleBuy(nft)}
                    className="flex-1 py-3 bg-cyan-600 hover:bg-cyan-500 rounded-xl font-bold transition-all text-sm text-white"
                  >
                    Acquire
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedNFT && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm" onClick={() => setSelectedNFT(null)}></div>
          <div className="bg-[#161b2b] w-full max-w-4xl max-h-[90vh] overflow-y-auto custom-scrollbar rounded-3xl border border-slate-800 z-10 p-8">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="lg:w-1/2">
                <img src={selectedNFT.visualizationUrl} className="w-full rounded-2xl shadow-2xl" alt="preview" />
              </div>
              <div className="lg:w-1/2 space-y-6">
                <header className="flex justify-between items-start">
                  <div>
                    <span className="text-cyan-400 font-black text-xs uppercase tracking-widest">{selectedNFT.style} Pattern</span>
                    <h2 className="text-3xl font-black mt-1">{selectedNFT.prompt}</h2>
                  </div>
                  <button onClick={() => setSelectedNFT(null)} className="p-2 hover:bg-slate-800 rounded-full">
                    <i className="fa-solid fa-xmark text-xl"></i>
                  </button>
                </header>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700">
                    <p className="text-[10px] text-slate-500 uppercase font-black">Creator</p>
                    <p className="font-mono text-sm">{truncateAddress(selectedNFT.creator)}</p>
                  </div>
                  <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700">
                    <p className="text-[10px] text-slate-500 uppercase font-black">Minted On</p>
                    <p className="font-mono text-sm">{new Date(selectedNFT.timestampMinted).toLocaleDateString()}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-black text-sm uppercase text-slate-500 mb-2">Neural Description</h4>
                  <p className="text-slate-300 leading-relaxed italic text-sm">
                    {selectedNFT.description || "This neural pattern encapsulates deep-seated subconscious visions materialized through agentic processing logic."}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-800">
                  <div className="flex justify-between items-end mb-6">
                    <div>
                      <p className="text-slate-500 font-black uppercase text-xs mb-1">Current Valuation</p>
                      <p className="text-4xl font-black text-cyan-400">{selectedNFT.priceEth ? `${selectedNFT.priceEth} ETH` : 'N/A'}</p>
                    </div>
                    {selectedNFT.lastSoldPriceEth && (
                      <div className="text-right">
                        <p className="text-slate-500 font-black uppercase text-[10px] mb-1">Last Traded</p>
                        <p className="text-xl font-black text-purple-400">{selectedNFT.lastSoldPriceEth} ETH</p>
                      </div>
                    )}
                  </div>
                  
                  {selectedNFT.isForSale && selectedNFT.owner !== currentUser?.walletAddress ? (
                    <button 
                      onClick={() => handleBuy(selectedNFT)}
                      className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-2xl font-black text-xl transition-all shadow-xl shadow-cyan-500/20"
                    >
                      EXECUTE SETTLEMENT
                    </button>
                  ) : (
                    <div className="bg-slate-800/50 p-4 rounded-2xl text-center text-slate-500 font-bold border border-slate-700 border-dashed">
                      Asset Not Available for Immediate Secondary Trade
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-12">
               <h4 className="font-black text-xl mb-6">Immutable Transaction History</h4>
               <div className="space-y-4">
                 {selectedNFT.history.map((h, i) => (
                   <div key={i} className="flex items-center gap-6 p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${h.type === 'mint' ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'}`}>
                        <i className={`fa-solid ${h.type === 'mint' ? 'fa-plus' : 'fa-hand-holding-dollar'}`}></i>
                      </div>
                      <div className="flex-1">
                        <p className="font-bold">{h.details}</p>
                        <p className="text-[10px] text-slate-500 font-mono uppercase">{h.transactionId || 'INTERNAL_BLOCK_LOG'}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sm">{new Date(h.timestamp).toLocaleString()}</p>
                        <p className="text-[10px] text-green-500 font-black uppercase">Verified</p>
                      </div>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Marketplace;
