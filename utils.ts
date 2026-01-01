
import { DreamNFT, UserProfile, TransactionHistoryItem, TransactionStatus, UserRole, MintRequestParams } from './types';
import { MARKETPLACE_CONFIG } from './constants';

export const formatEth = (amount: number): string => `${amount.toFixed(4)} ETH`;

export const formatTimestamp = (timestamp: number): string => new Date(timestamp).toLocaleString();

export const truncateAddress = (address: string, chars = 6): string => {
  if (address.length <= chars * 2 + 2) return address;
  return `${address.substring(0, chars + 2)}...${address.substring(address.length - chars)}`;
};

export const generateRandomWalletAddress = (): string => {
  return `0x${[...Array(40)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`;
};

export const generateRandomTags = (count: number): string[] => {
  const availableTags = ['dreamscape', 'ethereal', 'digitalart', 'surrealism', 'fantasy', 'abstract', 'nftart', 'blockchain', 'imagination', 'cyberpunk', 'nature', 'cityscape'];
  return availableTags.sort(() => 0.5 - Math.random()).slice(0, count);
};

export const generateMockDreamNFT = (ownerAddress: string, creatorAddress: string, promptText?: string, isForSale: boolean = false): DreamNFT => {
  const tokenId = `0x${[...Array(64)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`;
  const style = MARKETPLACE_CONFIG.SUPPORTED_DREAM_STYLES[Math.floor(Math.random() * MARKETPLACE_CONFIG.SUPPORTED_DREAM_STYLES.length)];
  const rarityScore = Math.floor(Math.random() * 100);
  const priceEth = isForSale ? parseFloat((Math.random() * 5 + 0.1).toFixed(4)) : undefined;

  return {
    tokenId,
    prompt: promptText || `A ${style.toLowerCase()} dream of a digital universe.`,
    neuralPatternUrl: `/dreams/data/${tokenId}.bin`,
    visualizationUrl: `https://picsum.photos/seed/${tokenId.substring(2, 10)}/600/600`,
    owner: ownerAddress,
    creator: creatorAddress,
    isForSale,
    priceEth,
    timestampMinted: Date.now() - Math.random() * 100000000,
    tags: generateRandomTags(3),
    style,
    rarityScore,
    licensingOption: 'personal',
    hasHighResAccess: true,
    history: [{
      type: 'mint',
      timestamp: Date.now() - 500000,
      initiator: creatorAddress,
      targetNFT: tokenId,
      details: `Minted by ${truncateAddress(creatorAddress)}`,
      status: 'completed'
    }],
    viewCount: Math.floor(Math.random() * 1000),
    likeCount: Math.floor(Math.random() * 200),
    currentBidders: []
  };
};

export const generateMockUserProfile = (walletAddress?: string): UserProfile => {
  const address = walletAddress || generateRandomWalletAddress();
  return {
    walletAddress: address,
    username: `Dreamer_${Math.floor(Math.random() * 10000)}`,
    profilePictureUrl: `https://api.dicebear.com/7.x/pixel-art/svg?seed=${address}`,
    bio: "Passionate digital explorer.",
    joinedTimestamp: Date.now(),
    ownedNFTs: [],
    favoriteNFTs: [],
    balanceEth: 10 + Math.random() * 20,
    notificationSettings: { newBid: true, saleConfirmation: true, dreamMinted: true },
    isVerified: Math.random() > 0.5,
    roles: ['user', 'creator']
  };
};

export const generateManyMockDreamsAndUsers = (numDreams: number, numUsers: number) => {
  const users: { [address: string]: UserProfile } = {};
  const dreams: { [tokenId: string]: DreamNFT } = {};
  const addresses: string[] = [];

  for (let i = 0; i < numUsers; i++) {
    const user = generateMockUserProfile();
    users[user.walletAddress] = user;
    addresses.push(user.walletAddress);
  }

  for (let i = 0; i < numDreams; i++) {
    const owner = addresses[Math.floor(Math.random() * addresses.length)];
    const dream = generateMockDreamNFT(owner, owner, undefined, Math.random() > 0.3);
    dreams[dream.tokenId] = dream;
    users[owner].ownedNFTs.push(dream.tokenId);
  }

  return { users, dreams };
};

export const mockBackend = (() => {
  const { users, dreams } = generateManyMockDreamsAndUsers(48, 10);
  
  return {
    fetchDreamNFTs: async () => {
      await new Promise(r => setTimeout(r, 600));
      return Object.values(dreams).sort((a, b) => b.timestampMinted - a.timestampMinted);
    },
    fetchUserProfile: async (address: string) => {
      if (!users[address]) users[address] = generateMockUserProfile(address);
      return users[address];
    },
    getAllUserProfiles: async () => Object.values(users),
    mintDreamNFT: async (params: MintRequestParams, minterAddress: string) => {
      await new Promise(r => setTimeout(r, 2000));
      const nft = generateMockDreamNFT(minterAddress, minterAddress, params.prompt, false);
      nft.style = params.style;
      nft.tags = params.tags;
      dreams[nft.tokenId] = nft;
      return nft;
    },
    buyNFT: async (tokenId: string, buyerAddress: string, amountEth: number) => {
      await new Promise(r => setTimeout(r, 1500));
      const dream = dreams[tokenId];
      if (!dream) throw new Error("NFT not found");
      dream.owner = buyerAddress;
      dream.isForSale = false;
      dream.lastSoldPriceEth = amountEth;
      dream.history.push({
        type: 'sale',
        timestamp: Date.now(),
        initiator: buyerAddress,
        targetNFT: tokenId,
        details: `Purchased by ${truncateAddress(buyerAddress)} for ${amountEth} ETH`,
        status: 'completed'
      });
      return dream;
    },
    updateUserProfile: async (addr: string, up: Partial<UserProfile>) => {
      users[addr] = { ...users[addr], ...up };
      return users[addr];
    }
  };
})();
