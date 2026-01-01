
export type UserRole = 'user' | 'creator' | 'admin' | 'agent';

export type TransactionStatus = 'pending' | 'completed' | 'failed' | 'flagged' | 'reconciling';

export interface TransactionHistoryItem {
  type: 'mint' | 'sale' | 'bid_placed' | 'bid_accepted' | 'transfer' | 'listing_cancelled' | 'fraud_flagged' | 'reconciliation_started' | 'agent_remediation';
  timestamp: number;
  initiator: string;
  targetNFT: string;
  details: string;
  amountEth?: number;
  transactionId?: string;
  paymentRail?: string;
  status?: TransactionStatus;
  metadata?: Record<string, any>;
}

export interface DreamNFT {
  tokenId: string;
  prompt: string;
  neuralPatternUrl: string;
  visualizationUrl: string;
  owner: string;
  creator: string;
  priceEth?: number;
  lastSoldPriceEth?: number;
  isForSale: boolean;
  timestampMinted: number;
  tags: string[];
  style: string;
  rarityScore: number;
  licensingOption: 'personal' | 'commercial_standard' | 'commercial_extended' | 'exclusive_full';
  description?: string;
  hasHighResAccess: boolean;
  history: TransactionHistoryItem[];
  viewCount: number;
  likeCount: number;
  currentBidders: string[];
}

export interface UserProfile {
  walletAddress: string;
  username: string;
  profilePictureUrl: string;
  bio: string;
  joinedTimestamp: number;
  ownedNFTs: string[];
  favoriteNFTs: string[];
  balanceEth: number;
  notificationSettings: {
    newBid: boolean;
    saleConfirmation: boolean;
    dreamMinted: boolean;
  };
  isVerified: boolean;
  publicKey?: string;
  roles: UserRole[];
}

export interface MintRequestParams {
  prompt: string;
  style: string;
  privacy: 'public' | 'private';
  licensing: 'personal' | 'commercial_standard' | 'commercial_extended' | 'exclusive_full';
  tags: string[];
  emotionTone: string;
  complexityScore?: number;
}

export interface MarketplaceFilters {
  priceRange: [number, number];
  styles: string[];
  tags: string[];
  owner?: string;
  isForSaleOnly: boolean;
  searchQuery: string;
  minRarity?: number;
}

export interface MarketplaceSort {
  by: 'price' | 'timestamp' | 'rarity' | 'prompt' | 'viewCount' | 'likeCount';
  direction: 'asc' | 'desc';
}
