
import React, { useState, useEffect, useCallback, useMemo, createContext, useContext } from 'react';
import { UserProfile, DreamNFT, MarketplaceFilters, MarketplaceSort } from './types';
import { generateManyMockDreamsAndUsers, mockBackend, formatEth, truncateAddress } from './utils';
import { MARKETPLACE_CONFIG } from './constants';
import Marketplace from './components/Marketplace';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import MintModal from './components/MintModal';

interface AppContextType {
  currentUser: UserProfile | null;
  setCurrentUser: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  walletConnect: () => Promise<UserProfile>;
  walletDisconnect: () => void;
  isLoadingWallet: boolean;
  marketData: DreamNFT[];
  fetchMarketData: () => Promise<void>;
  updateMarketItem: (tokenId: string, updates: Partial<DreamNFT>) => void;
  addMarketItem: (nft: DreamNFT) => void;
  removeMarketItem: (tokenId: string) => void;
  userProfiles: UserProfile[];
  updateUserProfile: (walletAddress: string, updates: Partial<UserProfile>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within an AppProvider');
  return context;
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [isLoadingWallet, setIsLoadingWallet] = useState(false);
  const [marketData, setMarketData] = useState<DreamNFT[]>([]);
  const [userProfiles, setUserProfiles] = useState<UserProfile[]>([]);
  const [isMintModalOpen, setIsMintModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'marketplace' | 'dashboard' | 'profile'>('marketplace');

  const fetchMarketData = useCallback(async () => {
    try {
      const data = await mockBackend.fetchDreamNFTs();
      setMarketData(data);
      const allUsers = await mockBackend.getAllUserProfiles();
      setUserProfiles(allUsers);
    } catch (error) {
      console.error("Failed to fetch market data:", error);
    }
  }, []);

  useEffect(() => {
    fetchMarketData();
  }, [fetchMarketData]);

  const walletConnect = useCallback(async () => {
    setIsLoadingWallet(true);
    try {
      const address = `0x${[...Array(40)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`;
      const user = await mockBackend.fetchUserProfile(address);
      setCurrentUser(user);
      return user!;
    } finally {
      setIsLoadingWallet(false);
    }
  }, []);

  const walletDisconnect = useCallback(() => setCurrentUser(null), []);

  const updateMarketItem = useCallback((tokenId: string, updates: Partial<DreamNFT>) => {
    setMarketData(prev => prev.map(nft => (nft.tokenId === tokenId ? { ...nft, ...updates } : nft)));
  }, []);

  const addMarketItem = useCallback((nft: DreamNFT) => {
    setMarketData(prev => [nft, ...prev]);
  }, []);

  const removeMarketItem = useCallback((tokenId: string) => {
    setMarketData(prev => prev.filter(nft => nft.tokenId !== tokenId));
  }, []);

  const updateUserProfile = useCallback((walletAddress: string, updates: Partial<UserProfile>) => {
    setUserProfiles(prev => prev.map(p => p.walletAddress === walletAddress ? { ...p, ...updates } : p));
    if (currentUser?.walletAddress === walletAddress) {
      setCurrentUser(prev => prev ? { ...prev, ...updates } : null);
    }
  }, [currentUser]);

  const contextValue = useMemo(() => ({
    currentUser, setCurrentUser, walletConnect, walletDisconnect,
    isLoadingWallet, marketData, fetchMarketData, updateMarketItem,
    addMarketItem, removeMarketItem, userProfiles, updateUserProfile,
  }), [currentUser, isLoadingWallet, marketData, userProfiles, fetchMarketData, updateMarketItem, addMarketItem, removeMarketItem, updateUserProfile]);

  return (
    <AppContext.Provider value={contextValue}>
      <div className="min-h-screen flex flex-col md:flex-row bg-[#0b0f1a] text-slate-100">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onMintClick={() => setIsMintModalOpen(true)} />
        
        <main className="flex-1 overflow-y-auto h-screen custom-scrollbar p-4 md:p-8">
          <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                Ethereal Dreams
              </h1>
              <p className="text-slate-400 text-sm">Next-Gen Digital Asset Infrastructure</p>
            </div>
            
            <div className="flex items-center gap-4 bg-[#161b2b] p-2 rounded-2xl border border-slate-800 shadow-lg">
              {currentUser ? (
                <>
                  <div className="px-4 py-1 border-r border-slate-700">
                    <p className="text-xs text-slate-500 uppercase font-bold">Balance</p>
                    <p className="text-cyan-400 font-mono font-bold">{formatEth(currentUser.balanceEth)}</p>
                  </div>
                  <div className="flex items-center gap-3 pr-2">
                    <img src={currentUser.profilePictureUrl} className="w-10 h-10 rounded-full border-2 border-cyan-500/50" alt="avatar" />
                    <div>
                      <p className="text-sm font-bold">{currentUser.username}</p>
                      <p className="text-[10px] text-slate-500 font-mono">{truncateAddress(currentUser.walletAddress)}</p>
                    </div>
                  </div>
                </>
              ) : (
                <button 
                  onClick={walletConnect}
                  className="px-6 py-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-xl font-bold transition-all"
                >
                  Connect Identity
                </button>
              )}
            </div>
          </header>

          {activeTab === 'marketplace' && <Marketplace />}
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'profile' && <div className="text-center p-20 text-slate-500 italic">User Profile Section Coming Soon...</div>}
        </main>

        <MintModal isOpen={isMintModalOpen} onClose={() => setIsMintModalOpen(false)} />
      </div>
    </AppContext.Provider>
  );
};

export default App;
