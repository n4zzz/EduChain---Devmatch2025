const { ethers } = require("hardhat");

async function main() {
  console.log("🎭 Setting up demo data for EduChain...");

  // Get signers
  const [deployer, institution1, institution2, student1, student2] = await ethers.getSigners();
  
  console.log("👤 Deployer:", deployer.address);
  console.log("🏫 Institution 1:", institution1.address);
  console.log("🏫 Institution 2:", institution2.address);
  console.log("🎓 Student 1:", student1.address);
  console.log("🎓 Student 2:", student2.address);

  // Load deployment info
  const fs = require('fs');
  const deploymentPath = `deployments/${network.name}-deployment.json`;
  
  if (!fs.existsSync(deploymentPath)) {
    console.error("❌ Deployment file not found. Please deploy contracts first.");
    return;
  }

  const deployment = JSON.parse(fs.readFileSync(deploymentPath, 'utf8'));
  
  // Get contract instances
  const AccessControl = await ethers.getContractFactory("AccessControl");
  const InstitutionManager = await ethers.getContractFactory("InstitutionManager");
  const CredentialRegistry = await ethers.getContractFactory("CredentialRegistry");

  const accessControl = AccessControl.attach(deployment.contracts.AccessControl);
  const institutionManager = InstitutionManager.attach(deployment.contracts.InstitutionManager);
  const credentialRegistry = CredentialRegistry.attach(deployment.contracts.CredentialRegistry);

  console.log("\n🏫 Registering demo institutions...");

  // Register Institution 1 - Global University of Technology
  try {
    const registerTx1 = await institutionManager.registerInstitution(
      institution1.address,
      "INST-001",
      "Global University of Technology",
      "admin@globaltech.edu",
      "https://images.unsplash.com/photo-1562774053-701939374585?w=100&h=100&fit=crop&crop=center",
      "123 Education Blvd, Tech City, TC 12345",
      "+1 (555) 123-4567",
      "https://globaltech.edu",
      "ABET Accredited",
      "Dr. Sarah Mitchell",
      "sarah.mitchell@globaltech.edu"
    );
    await registerTx1.wait();
    console.log("✅ Global University of Technology registered");

    // Activate the institution
    const activateTx1 = await institutionManager.updateInstitutionStatus(
      institution1.address,
      1, // Active status
      "Premier technology university with excellent track record"
    );
    await activateTx1.wait();
    console.log("✅ Global University of Technology activated");

  } catch (error) {
    console.log("⚠️ Institution 1 already registered or error:", error.message);
  }

  // Register Institution 2 - Metropolitan Business College
  try {
    const registerTx2 = await institutionManager.registerInstitution(
      institution2.address,
      "INST-002",
      "Metropolitan Business College",
      "registrar@metrobusiness.edu",
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=100&h=100&fit=crop&crop=center",
      "456 Commerce Ave, Business District, BD 67890",
      "+1 (555) 987-6543",
      "https://metrobusiness.edu",
      "AACSB Accredited",
      "Prof. Michael Rodriguez",
      "michael.rodriguez@metrobusiness.edu"
    );
    await registerTx2.wait();
    console.log("✅ Metropolitan Business College registered");

    // Activate the institution
    const activateTx2 = await institutionManager.updateInstitutionStatus(
      institution2.address,
      1, // Active status
      "Leading business education institution"
    );
    await activateTx2.wait();
    console.log("✅ Metropolitan Business College activated");

  } catch (error) {
    console.log("⚠️ Institution 2 already registered or error:", error.message);
  }

  console.log("\n🎓 Issuing demo credentials...");

  // Issue credential from Institution 1 to Student 1
  try {
    const issueTx1 = await credentialRegistry.connect(institution1).issueCredential(
      "CRED-001",
      "EDU-2024-001",
      student1.address,
      0, // Degree type
      "Bachelor of Science in Computer Science",
      Math.floor(new Date('2024-05-15').getTime() / 1000), // graduation date
      "3.85",
      "Sarah Johnson",
      "sarah.johnson@email.com",
      "QmSampleIPFSHash1" // Sample IPFS hash
    );
    await issueTx1.wait();
    console.log("✅ Computer Science degree issued to Sarah Johnson");

    // Verify the credential
    const verifyTx1 = await credentialRegistry.verifyCredential("CRED-001");
    await verifyTx1.wait();
    console.log("✅ Computer Science degree verified");

  } catch (error) {
    console.log("⚠️ Credential 1 already issued or error:", error.message);
  }

  // Issue credential from Institution 2 to Student 2
  try {
    const issueTx2 = await credentialRegistry.connect(institution2).issueCredential(
      "CRED-002",
      "EDU-2024-002",
      student2.address,
      0, // Degree type
      "Master of Business Administration",
      Math.floor(new Date('2023-12-20').getTime() / 1000), // graduation date
      "3.92",
      "Michael Chen",
      "michael.chen@email.com",
      "QmSampleIPFSHash2" // Sample IPFS hash
    );
    await issueTx2.wait();
    console.log("✅ MBA degree issued to Michael Chen");

    // Verify the credential
    const verifyTx2 = await credentialRegistry.verifyCredential("CRED-002");
    await verifyTx2.wait();
    console.log("✅ MBA degree verified");

  } catch (error) {
    console.log("⚠️ Credential 2 already issued or error:", error.message);
  }

  // Issue a pending credential for testing
  try {
    const issueTx3 = await credentialRegistry.connect(institution1).issueCredential(
      "CRED-003",
      "EDU-2024-003",
      student1.address,
      1, // Certificate type
      "Advanced Web Development Certificate",
      Math.floor(new Date('2024-08-15').getTime() / 1000), // graduation date
      "4.0",
      "Sarah Johnson",
      "sarah.johnson@email.com",
      "QmSampleIPFSHash3" // Sample IPFS hash
    );
    await issueTx3.wait();
    console.log("✅ Web Development certificate issued (pending verification)");

  } catch (error) {
    console.log("⚠️ Credential 3 already issued or error:", error.message);
  }

  console.log("\n📊 Demo data setup completed!");
  
  // Display summary
  console.log("\n📋 Demo Data Summary:");
  console.log("🏫 Institutions: 2 registered and active");
  console.log("🎓 Students: 2 registered");
  console.log("📜 Credentials: 3 issued (2 verified, 1 pending)");
  
  console.log("\n🔗 Contract Addresses:");
  console.log("AccessControl:", deployment.contracts.AccessControl);
  console.log("InstitutionManager:", deployment.contracts.InstitutionManager);
  console.log("CredentialRegistry:", deployment.contracts.CredentialRegistry);
  
  console.log("\n👥 Demo Accounts:");
  console.log("Admin:", deployer.address);
  console.log("Institution 1 (Global Tech):", institution1.address);
  console.log("Institution 2 (Metro Business):", institution2.address);
  console.log("Student 1 (Sarah Johnson):", student1.address);
  console.log("Student 2 (Michael Chen):", student2.address);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Demo data setup failed:", error);
    process.exit(1);
  });
