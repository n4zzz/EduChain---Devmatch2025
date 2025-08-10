// Contract configuration and addresses
export interface ContractAddresses {
  AccessControl: string
  InstitutionManager: string
  CredentialRegistry: string
  EduChainFactory: string
}

// Network configurations
export const NETWORK_CONFIGS = {
  // Local development
  localhost: {
    chainId: 31337,
    name: 'Localhost',
    rpcUrl: 'http://127.0.0.1:8545',
    blockExplorer: 'http://localhost:8545'
  },
  
  // Ethereum Sepolia Testnet
  sepolia: {
    chainId: 11155111,
    name: 'Sepolia Testnet',
    rpcUrl: 'https://sepolia.infura.io/v3/YOUR_INFURA_KEY',
    blockExplorer: 'https://sepolia.etherscan.io'
  },
  
  // Polygon Mumbai Testnet
  mumbai: {
    chainId: 80001,
    name: 'Mumbai Testnet',
    rpcUrl: 'https://polygon-mumbai.infura.io/v3/YOUR_INFURA_KEY',
    blockExplorer: 'https://mumbai.polygonscan.com'
  },
  
  // Ethereum Mainnet
  mainnet: {
    chainId: 1,
    name: 'Ethereum Mainnet',
    rpcUrl: 'https://mainnet.infura.io/v3/YOUR_INFURA_KEY',
    blockExplorer: 'https://etherscan.io'
  }
}

// Contract addresses for different networks
export const CONTRACT_ADDRESSES: Record<string, ContractAddresses> = {
  // Localhost addresses (will be populated after deployment)
  localhost: {
    AccessControl: '',
    InstitutionManager: '',
    CredentialRegistry: '',
    EduChainFactory: ''
  },
  
  // Sepolia testnet addresses (will be populated after deployment)
  sepolia: {
    AccessControl: '',
    InstitutionManager: '',
    CredentialRegistry: '',
    EduChainFactory: ''
  },
  
  // Mumbai testnet addresses (will be populated after deployment)
  mumbai: {
    AccessControl: '',
    InstitutionManager: '',
    CredentialRegistry: '',
    EduChainFactory: ''
  },
  
  // Mainnet addresses (will be populated after deployment)
  mainnet: {
    AccessControl: '',
    InstitutionManager: '',
    CredentialRegistry: '',
    EduChainFactory: ''
  }
}

// Get contract addresses for current network
export const getContractAddresses = (chainId: number): ContractAddresses | null => {
  const networkName = Object.keys(NETWORK_CONFIGS).find(
    key => NETWORK_CONFIGS[key as keyof typeof NETWORK_CONFIGS].chainId === chainId
  )
  
  if (!networkName) {
    console.error(`Unsupported network with chainId: ${chainId}`)
    return null
  }
  
  return CONTRACT_ADDRESSES[networkName]
}

// Get network config by chain ID
export const getNetworkConfig = (chainId: number) => {
  return Object.values(NETWORK_CONFIGS).find(config => config.chainId === chainId)
}

// Check if network is supported
export const isSupportedNetwork = (chainId: number): boolean => {
  return Object.values(NETWORK_CONFIGS).some(config => config.chainId === chainId)
}

// Default network for development
export const DEFAULT_NETWORK = 'localhost'

// Contract deployment status
export const isContractDeployed = (chainId: number): boolean => {
  const addresses = getContractAddresses(chainId)
  return addresses ? Object.values(addresses).every(addr => addr !== '') : false
}
