const { ethers } = require("hardhat");

async function main() {
  console.log("🚀 Starting EduChain deployment...");

  // Get the deployer account
  const [deployer] = await ethers.getSigners();
  console.log("📝 Deploying contracts with account:", deployer.address);
  console.log("💰 Account balance:", (await deployer.getBalance()).toString());

  // Deploy EduChainFactory
  console.log("\n📦 Deploying EduChainFactory...");
  const EduChainFactory = await ethers.getContractFactory("EduChainFactory");
  const factory = await EduChainFactory.deploy();
  await factory.deployed();
  console.log("✅ EduChainFactory deployed to:", factory.address);

  // Deploy all contracts through factory
  console.log("\n🏗️ Deploying all EduChain contracts...");
  const deployTx = await factory.deployContracts();
  await deployTx.wait();
  console.log("✅ All contracts deployed successfully!");

  // Get contract addresses
  const [accessControlAddress, institutionManagerAddress, credentialRegistryAddress] = 
    await factory.getContractAddresses();

  console.log("\n📋 Contract Addresses:");
  console.log("🔐 AccessControl:", accessControlAddress);
  console.log("🏫 InstitutionManager:", institutionManagerAddress);
  console.log("🎓 CredentialRegistry:", credentialRegistryAddress);
  console.log("🏭 EduChainFactory:", factory.address);

  // Setup initial admins (add deployer as admin)
  console.log("\n👑 Setting up initial admin roles...");
  const setupTx = await factory.setupInitialAdmins([deployer.address]);
  await setupTx.wait();
  console.log("✅ Initial admin roles configured!");

  // Verify contracts are working
  console.log("\n🔍 Verifying contract deployment...");
  
  const AccessControl = await ethers.getContractFactory("AccessControl");
  const accessControl = AccessControl.attach(accessControlAddress);
  
  const isAdmin = await accessControl.hasRole(await accessControl.ADMIN_ROLE(), deployer.address);
  console.log("✅ Admin role verification:", isAdmin ? "SUCCESS" : "FAILED");

  // Save deployment info
  const deploymentInfo = {
    network: network.name,
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
    contracts: {
      EduChainFactory: factory.address,
      AccessControl: accessControlAddress,
      InstitutionManager: institutionManagerAddress,
      CredentialRegistry: credentialRegistryAddress
    },
    gasUsed: {
      // These would be filled with actual gas usage in a real deployment
      factory: "Estimated",
      total: "Estimated"
    }
  };

  console.log("\n📄 Deployment Summary:");
  console.log(JSON.stringify(deploymentInfo, null, 2));

  // Save to file
  const fs = require('fs');
  fs.writeFileSync(
    `deployments/${network.name}-deployment.json`,
    JSON.stringify(deploymentInfo, null, 2)
  );

  console.log(`\n💾 Deployment info saved to deployments/${network.name}-deployment.json`);
  console.log("\n🎉 EduChain deployment completed successfully!");
  
  return deploymentInfo;
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Deployment failed:", error);
    process.exit(1);
  });
