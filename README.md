# EduChain - Verifiable Education Credentials DApp

A comprehensive blockchain-based platform for issuing, verifying, and managing educational credentials to prevent diploma fraud and increase global accessibility.

## 🚀 Features

### Frontend (React + TypeScript)
- **Modern UI/UX**: Glassmorphism design with responsive layout
- **Wallet Integration**: MetaMask connection with comprehensive error handling
- **Admin Dashboard**: Multi-admin system with role-based authentication
- **Institution Management**: CRUD operations for educational institutions
- **Credential Verification**: Real-time verification system
- **Resume Builder**: Professional resume templates with drag-and-drop functionality

### Blockchain (Solidity Smart Contracts)
- **AccessControl**: Role-based permission system (Admin, Institution, Verifier)
- **InstitutionManager**: Educational institution registry and management
- **CredentialRegistry**: Core credential issuance and verification
- **EduChainFactory**: Deployment and management of all contracts

## 🏗️ Architecture

```
Frontend (React + TypeScript)
    ↓
ethers.js (Blockchain Integration)
    ↓
Smart Contracts (Solidity)
    ↓
Ethereum/Polygon Network
```

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MetaMask browser extension
- Git

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd educhain
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

## 🚀 Development

### Frontend Development
```bash
# Start the development server
npm run dev
```

### Blockchain Development

1. **Start local blockchain**
   ```bash
   npm run node
   ```

2. **Compile contracts**
   ```bash
   npm run compile
   ```

3. **Run tests**
   ```bash
   npm run test
   ```

4. **Deploy to localhost**
   ```bash
   npm run deploy:localhost
   ```

5. **Setup demo data**
   ```bash
   npm run setup-demo
   ```

## 📦 Deployment

### Testnet Deployment

1. **Sepolia Testnet**
   ```bash
   npm run deploy:sepolia
   ```

2. **Mumbai Testnet**
   ```bash
   npm run deploy:mumbai
   ```

### Mainnet Deployment
```bash
# Configure mainnet settings in hardhat.config.js
npm run deploy:mainnet
```

## 🔧 Configuration

### Network Configuration
Edit `hardhat.config.js` to configure networks:

```javascript
networks: {
  sepolia: {
    url: process.env.SEPOLIA_RPC_URL,
    accounts: [process.env.PRIVATE_KEY],
    chainId: 11155111,
  },
  // Add other networks...
}
```

### Contract Addresses
Update `src/contracts/contractConfig.ts` after deployment:

```typescript
export const CONTRACT_ADDRESSES = {
  localhost: {
    AccessControl: "0x...",
    InstitutionManager: "0x...",
    CredentialRegistry: "0x...",
    EduChainFactory: "0x..."
  }
}
```

## 🧪 Testing

### Smart Contract Tests
```bash
npm run test
```

### Frontend Testing
```bash
# Add frontend tests as needed
npm run test:frontend
```

## 📚 Smart Contract Documentation

### AccessControl.sol
- Manages role-based access control
- Roles: ADMIN_ROLE, INSTITUTION_ROLE, VERIFIER_ROLE
- Functions: grantRole, revokeRole, hasRole

### InstitutionManager.sol
- Registers and manages educational institutions
- Status management: Pending, Active, Suspended
- Functions: registerInstitution, updateInstitutionStatus

### CredentialRegistry.sol
- Core credential management
- Credential lifecycle: Issue → Verify → Store
- Functions: issueCredential, verifyCredential, getCredential

### EduChainFactory.sol
- Deploys and manages all contracts
- Centralized contract management
- Functions: deployContracts, getContractAddresses

## 🔐 Security Features

- **Role-based Access Control**: Multi-level permission system
- **Wallet Authentication**: MetaMask integration with session management
- **Data Integrity**: Blockchain immutability
- **Circuit Breaker Protection**: Handles MetaMask rate limiting
- **Input Validation**: Comprehensive data validation

## 🌐 Supported Networks

- **Development**: Localhost (Hardhat)
- **Testnet**: Sepolia, Mumbai
- **Mainnet**: Ethereum, Polygon

## 📊 Gas Optimization

- Optimized contract deployment
- Batch operations for multiple credentials
- Efficient data structures
- Gas reporting enabled

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Check the documentation
- Review the test files for usage examples

## 🎯 Roadmap

- [ ] IPFS integration for document storage
- [ ] Mobile app development
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Integration with major universities
- [ ] NFT credential certificates

---

**Built with ❤️ using React, TypeScript, Solidity, and Hardhat**
