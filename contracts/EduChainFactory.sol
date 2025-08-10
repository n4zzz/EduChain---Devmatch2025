// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "./AccessControl.sol";
import "./InstitutionManager.sol";
import "./CredentialRegistry.sol";

/**
 * @title EduChainFactory
 * @dev Factory contract to deploy and manage all EduChain contracts
 */
contract EduChainFactory {
    AccessControl public accessControl;
    InstitutionManager public institutionManager;
    CredentialRegistry public credentialRegistry;

    address public owner;
    bool public isInitialized;

    event ContractsDeployed(
        address indexed accessControl,
        address indexed institutionManager,
        address indexed credentialRegistry
    );

    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can perform this action");
        _;
    }

    modifier notInitialized() {
        require(!isInitialized, "Contracts already initialized");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    /**
     * @dev Deploy all EduChain contracts
     */
    function deployContracts() external onlyOwner notInitialized {
        // Deploy AccessControl first
        accessControl = new AccessControl();
        
        // Deploy InstitutionManager
        institutionManager = new InstitutionManager(address(accessControl));
        
        // Deploy CredentialRegistry
        credentialRegistry = new CredentialRegistry(
            address(accessControl),
            address(institutionManager)
        );

        isInitialized = true;

        emit ContractsDeployed(
            address(accessControl),
            address(institutionManager),
            address(credentialRegistry)
        );
    }

    /**
     * @dev Get all contract addresses
     */
    function getContractAddresses() external view returns (
        address _accessControl,
        address _institutionManager,
        address _credentialRegistry
    ) {
        return (
            address(accessControl),
            address(institutionManager),
            address(credentialRegistry)
        );
    }

    /**
     * @dev Transfer ownership
     */
    function transferOwnership(address newOwner) external onlyOwner {
        require(newOwner != address(0), "New owner cannot be zero address");
        address previousOwner = owner;
        owner = newOwner;
        emit OwnershipTransferred(previousOwner, newOwner);
    }

    /**
     * @dev Setup initial admin roles (can only be called once after deployment)
     */
    function setupInitialAdmins(address[] memory admins) external onlyOwner {
        require(isInitialized, "Contracts not initialized");
        
        for (uint256 i = 0; i < admins.length; i++) {
            if (admins[i] != address(0)) {
                accessControl.grantRole(accessControl.ADMIN_ROLE(), admins[i]);
            }
        }
    }

    /**
     * @dev Emergency pause functionality (if needed in future)
     */
    function emergencyPause() external onlyOwner {
        // This can be implemented if pause functionality is added to main contracts
        // For now, it's a placeholder for future emergency controls
    }

    /**
     * @dev Get contract version info
     */
    function getVersion() external pure returns (string memory) {
        return "EduChain v1.0.0";
    }
}
