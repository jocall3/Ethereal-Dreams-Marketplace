
export const MARKETPLACE_CONFIG = {
  ITEMS_PER_PAGE: 12,
  MINT_FEE_ETH: 0.05,
  ROYALTY_PERCENTAGE: 5,
  MAX_PROMPT_LENGTH: 256,
  SUPPORTED_DREAM_STYLES: [
    'Abstract', 'Surreal', 'Photorealistic', 'Impressionistic', 'Cyberpunk', 
    'Fantasy', 'Sci-Fi', 'Anime', 'Minimalist', 'Baroque', 
    'Post-Apocalyptic', 'Retro-Futurism', 'Gothic', 'Art Deco'
  ],
  LICENSING_OPTIONS: [
    { id: 'personal', name: 'Personal Use', description: 'For non-commercial, personal projects only. No redistribution or sale.' },
    { id: 'commercial_standard', name: 'Commercial Standard', description: 'For commercial projects, limited to 10,000 reproductions or less. No reselling of the raw asset.' },
    { id: 'commercial_extended', name: 'Commercial Extended', description: 'For unlimited commercial reproductions, merchandise, and broader distribution rights. Specific terms apply.' },
    { id: 'exclusive_full', name: 'Exclusive Full Rights', description: 'Full transfer of all intellectual property rights to the buyer. Highest tier, often for bespoke commissions.' },
  ],
  DEFAULT_WALLET_BALANCE: 10.0,
  MAX_TAGS_PER_NFT: 7,
  MAX_BIO_LENGTH: 500,
  MAX_USERNAME_LENGTH: 30,
  PAYMENT_RAIL_OPTIONS: ['rail_fast', 'rail_batch'],
};
