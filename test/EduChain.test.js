const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("EduChain System", function () {
  let factory, accessControl, institutionManager, credentialRegistry;
  let owner, admin, institution1, institution2, student1, student2, verifier;

  beforeEach(async function () {
    // Get signers
    [owner, admin, institution1, institution2, student1, student2, verifier] = await ethers.getSigners();

    // Deploy factory
    const EduChainFactory = await ethers.getContractFactory("EduChainFactory");
    factory = await EduChainFactory.deploy();
    await factory.deployed();

    // Deploy all contracts
    await factory.deployContracts();
    
    // Get contract addresses
    const [accessControlAddr, institutionManagerAddr, credentialRegistryAddr] = 
      await factory.getContractAddresses();

    // Get contract instances
    const AccessControl = await ethers.getContractFactory("AccessControl");
    const InstitutionManager = await ethers.getContractFactory("InstitutionManager");
    const CredentialRegistry = await ethers.getContractFactory("CredentialRegistry");

    accessControl = AccessControl.attach(accessControlAddr);
    institutionManager = InstitutionManager.attach(institutionManagerAddr);
    credentialRegistry = CredentialRegistry.attach(credentialRegistryAddr);

    // Setup initial admin
    await factory.setupInitialAdmins([admin.address]);
  });

  describe("AccessControl", function () {
    it("Should set up initial admin correctly", async function () {
      const adminRole = await accessControl.ADMIN_ROLE();
      expect(await accessControl.hasRole(adminRole, owner.address)).to.be.true;
      expect(await accessControl.hasRole(adminRole, admin.address)).to.be.true;
    });

    it("Should allow admin to grant roles", async function () {
      const institutionRole = await accessControl.INSTITUTION_ROLE();
      
      await accessControl.connect(admin).grantRole(institutionRole, institution1.address);
      expect(await accessControl.hasRole(institutionRole, institution1.address)).to.be.true;
    });

    it("Should not allow non-admin to grant roles", async function () {
      const institutionRole = await accessControl.INSTITUTION_ROLE();
      
      await expect(
        accessControl.connect(student1).grantRole(institutionRole, institution1.address)
      ).to.be.revertedWith("AccessControl: account is missing role");
    });
  });

  describe("InstitutionManager", function () {
    beforeEach(async function () {
      // Grant admin role to admin account
      const adminRole = await accessControl.ADMIN_ROLE();
      await accessControl.connect(owner).grantRole(adminRole, admin.address);
    });

    it("Should register institution correctly", async function () {
      await institutionManager.connect(admin).registerInstitution(
        institution1.address,
        "INST-001",
        "Test University",
        "test@university.edu",
        "logo.png",
        "123 Test St",
        "555-0123",
        "https://test.edu",
        "Accredited",
        "Dr. Test",
        "dr.test@university.edu"
      );

      const institution = await institutionManager.getInstitution(institution1.address);
      expect(institution.name).to.equal("Test University");
      expect(institution.id).to.equal("INST-001");
      expect(institution.status).to.equal(0); // Pending
    });

    it("Should update institution status", async function () {
      // Register institution first
      await institutionManager.connect(admin).registerInstitution(
        institution1.address,
        "INST-001",
        "Test University",
        "test@university.edu",
        "logo.png",
        "123 Test St",
        "555-0123",
        "https://test.edu",
        "Accredited",
        "Dr. Test",
        "dr.test@university.edu"
      );

      // Update status to active
      await institutionManager.connect(admin).updateInstitutionStatus(
        institution1.address,
        1, // Active
        "Approved for credential issuance"
      );

      const institution = await institutionManager.getInstitution(institution1.address);
      expect(institution.status).to.equal(1); // Active
    });

    it("Should not allow non-admin to register institution", async function () {
      await expect(
        institutionManager.connect(student1).registerInstitution(
          institution1.address,
          "INST-001",
          "Test University",
          "test@university.edu",
          "logo.png",
          "123 Test St",
          "555-0123",
          "https://test.edu",
          "Accredited",
          "Dr. Test",
          "dr.test@university.edu"
        )
      ).to.be.revertedWith("Only admin can perform this action");
    });
  });

  describe("CredentialRegistry", function () {
    beforeEach(async function () {
      // Setup admin and register active institution
      const adminRole = await accessControl.ADMIN_ROLE();
      await accessControl.connect(owner).grantRole(adminRole, admin.address);

      await institutionManager.connect(admin).registerInstitution(
        institution1.address,
        "INST-001",
        "Test University",
        "test@university.edu",
        "logo.png",
        "123 Test St",
        "555-0123",
        "https://test.edu",
        "Accredited",
        "Dr. Test",
        "dr.test@university.edu"
      );

      await institutionManager.connect(admin).updateInstitutionStatus(
        institution1.address,
        1, // Active
        "Approved"
      );

      // Grant verifier role
      const verifierRole = await accessControl.VERIFIER_ROLE();
      await accessControl.connect(admin).grantRole(verifierRole, verifier.address);
    });

    it("Should issue credential correctly", async function () {
      const graduationDate = Math.floor(Date.now() / 1000);
      
      await credentialRegistry.connect(institution1).issueCredential(
        "CRED-001",
        "STU-001",
        student1.address,
        0, // Degree
        "Bachelor of Science",
        graduationDate,
        "3.8",
        "John Doe",
        "john@example.com",
        "QmTestHash"
      );

      const credential = await credentialRegistry.getCredential("CRED-001");
      expect(credential.title).to.equal("Bachelor of Science");
      expect(credential.studentWallet).to.equal(student1.address);
      expect(credential.status).to.equal(0); // Pending
    });

    it("Should verify credential correctly", async function () {
      const graduationDate = Math.floor(Date.now() / 1000);
      
      // Issue credential
      await credentialRegistry.connect(institution1).issueCredential(
        "CRED-001",
        "STU-001",
        student1.address,
        0, // Degree
        "Bachelor of Science",
        graduationDate,
        "3.8",
        "John Doe",
        "john@example.com",
        "QmTestHash"
      );

      // Verify credential
      await credentialRegistry.connect(verifier).verifyCredential("CRED-001");

      const credential = await credentialRegistry.getCredential("CRED-001");
      expect(credential.status).to.equal(1); // Verified
    });

    it("Should get student credentials", async function () {
      const graduationDate = Math.floor(Date.now() / 1000);
      
      // Issue multiple credentials
      await credentialRegistry.connect(institution1).issueCredential(
        "CRED-001",
        "STU-001",
        student1.address,
        0, // Degree
        "Bachelor of Science",
        graduationDate,
        "3.8",
        "John Doe",
        "john@example.com",
        "QmTestHash1"
      );

      await credentialRegistry.connect(institution1).issueCredential(
        "CRED-002",
        "STU-001",
        student1.address,
        1, // Certificate
        "Web Development Certificate",
        graduationDate,
        "4.0",
        "John Doe",
        "john@example.com",
        "QmTestHash2"
      );

      const studentCredentials = await credentialRegistry.getStudentCredentials(student1.address);
      expect(studentCredentials.length).to.equal(2);
      expect(studentCredentials).to.include("CRED-001");
      expect(studentCredentials).to.include("CRED-002");
    });

    it("Should verify credential authenticity", async function () {
      const graduationDate = Math.floor(Date.now() / 1000);
      
      // Issue and verify credential
      await credentialRegistry.connect(institution1).issueCredential(
        "CRED-001",
        "STU-001",
        student1.address,
        0, // Degree
        "Bachelor of Science",
        graduationDate,
        "3.8",
        "John Doe",
        "john@example.com",
        "QmTestHash"
      );

      await credentialRegistry.connect(verifier).verifyCredential("CRED-001");

      // Check authenticity
      const isAuthentic = await credentialRegistry.verifyCredentialAuthenticity(
        "CRED-001",
        student1.address,
        institution1.address
      );

      expect(isAuthentic).to.be.true;
    });

    it("Should not allow non-institution to issue credentials", async function () {
      const graduationDate = Math.floor(Date.now() / 1000);
      
      await expect(
        credentialRegistry.connect(student1).issueCredential(
          "CRED-001",
          "STU-001",
          student1.address,
          0, // Degree
          "Bachelor of Science",
          graduationDate,
          "3.8",
          "John Doe",
          "john@example.com",
          "QmTestHash"
        )
      ).to.be.revertedWith("Only active institution can perform this action");
    });
  });

  describe("Integration Tests", function () {
    it("Should handle complete credential lifecycle", async function () {
      // Setup
      const adminRole = await accessControl.ADMIN_ROLE();
      const verifierRole = await accessControl.VERIFIER_ROLE();
      
      await accessControl.connect(owner).grantRole(adminRole, admin.address);
      await accessControl.connect(admin).grantRole(verifierRole, verifier.address);

      // Register and activate institution
      await institutionManager.connect(admin).registerInstitution(
        institution1.address,
        "INST-001",
        "Test University",
        "test@university.edu",
        "logo.png",
        "123 Test St",
        "555-0123",
        "https://test.edu",
        "Accredited",
        "Dr. Test",
        "dr.test@university.edu"
      );

      await institutionManager.connect(admin).updateInstitutionStatus(
        institution1.address,
        1, // Active
        "Approved"
      );

      // Issue credential
      const graduationDate = Math.floor(Date.now() / 1000);
      await credentialRegistry.connect(institution1).issueCredential(
        "CRED-001",
        "STU-001",
        student1.address,
        0, // Degree
        "Bachelor of Science",
        graduationDate,
        "3.8",
        "John Doe",
        "john@example.com",
        "QmTestHash"
      );

      // Verify credential
      await credentialRegistry.connect(verifier).verifyCredential("CRED-001");

      // Check final state
      const credential = await credentialRegistry.getCredential("CRED-001");
      const isAuthentic = await credentialRegistry.verifyCredentialAuthenticity(
        "CRED-001",
        student1.address,
        institution1.address
      );

      expect(credential.status).to.equal(1); // Verified
      expect(isAuthentic).to.be.true;
    });
  });
});
