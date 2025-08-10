// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "./AccessControl.sol";

/**
 * @title InstitutionManager
 * @dev Manages educational institutions in the EduChain system
 */
contract InstitutionManager {
    AccessControl public accessControl;

    enum InstitutionStatus { Pending, Active, Suspended }

    struct Institution {
        string id;
        string name;
        string email;
        string logoUrl;
        string physicalAddress;
        string phone;
        string website;
        string accreditation;
        InstitutionStatus status;
        uint256 dateAdded;
        string adminNotes;
        string contactPerson;
        string contactEmail;
        address walletAddress;
        bool exists;
    }

    mapping(address => Institution) public institutions;
    mapping(string => address) public institutionIdToAddress;
    address[] public institutionAddresses;

    event InstitutionRegistered(
        address indexed institutionAddress,
        string indexed institutionId,
        string name,
        InstitutionStatus status
    );
    
    event InstitutionStatusUpdated(
        address indexed institutionAddress,
        string indexed institutionId,
        InstitutionStatus oldStatus,
        InstitutionStatus newStatus
    );
    
    event InstitutionUpdated(
        address indexed institutionAddress,
        string indexed institutionId,
        string name
    );

    modifier onlyAdmin() {
        require(accessControl.hasRole(accessControl.ADMIN_ROLE(), msg.sender), "Only admin can perform this action");
        _;
    }

    modifier onlyInstitutionOrAdmin(address institutionAddress) {
        require(
            msg.sender == institutionAddress || 
            accessControl.hasRole(accessControl.ADMIN_ROLE(), msg.sender),
            "Only institution owner or admin can perform this action"
        );
        _;
    }

    constructor(address _accessControl) {
        accessControl = AccessControl(_accessControl);
    }

    /**
     * @dev Register a new institution
     */
    function registerInstitution(
        address institutionAddress,
        string memory _id,
        string memory _name,
        string memory _email,
        string memory _logoUrl,
        string memory _physicalAddress,
        string memory _phone,
        string memory _website,
        string memory _accreditation,
        string memory _contactPerson,
        string memory _contactEmail
    ) external onlyAdmin {
        require(!institutions[institutionAddress].exists, "Institution already registered");
        require(institutionIdToAddress[_id] == address(0), "Institution ID already exists");

        Institution memory newInstitution = Institution({
            id: _id,
            name: _name,
            email: _email,
            logoUrl: _logoUrl,
            physicalAddress: _physicalAddress,
            phone: _phone,
            website: _website,
            accreditation: _accreditation,
            status: InstitutionStatus.Pending,
            dateAdded: block.timestamp,
            adminNotes: "",
            contactPerson: _contactPerson,
            contactEmail: _contactEmail,
            walletAddress: institutionAddress,
            exists: true
        });

        institutions[institutionAddress] = newInstitution;
        institutionIdToAddress[_id] = institutionAddress;
        institutionAddresses.push(institutionAddress);

        // Grant institution role
        accessControl.grantRole(accessControl.INSTITUTION_ROLE(), institutionAddress);

        emit InstitutionRegistered(institutionAddress, _id, _name, InstitutionStatus.Pending);
    }

    /**
     * @dev Update institution status
     */
    function updateInstitutionStatus(
        address institutionAddress,
        InstitutionStatus newStatus,
        string memory adminNotes
    ) external onlyAdmin {
        require(institutions[institutionAddress].exists, "Institution does not exist");

        InstitutionStatus oldStatus = institutions[institutionAddress].status;
        institutions[institutionAddress].status = newStatus;
        institutions[institutionAddress].adminNotes = adminNotes;

        // Handle role changes based on status
        if (newStatus == InstitutionStatus.Active) {
            if (!accessControl.hasRole(accessControl.INSTITUTION_ROLE(), institutionAddress)) {
                accessControl.grantRole(accessControl.INSTITUTION_ROLE(), institutionAddress);
            }
        } else if (newStatus == InstitutionStatus.Suspended) {
            if (accessControl.hasRole(accessControl.INSTITUTION_ROLE(), institutionAddress)) {
                accessControl.revokeRole(accessControl.INSTITUTION_ROLE(), institutionAddress);
            }
        }

        emit InstitutionStatusUpdated(institutionAddress, institutions[institutionAddress].id, oldStatus, newStatus);
    }

    /**
     * @dev Update institution information
     */
    function updateInstitution(
        address institutionAddress,
        string memory _name,
        string memory _email,
        string memory _logoUrl,
        string memory _physicalAddress,
        string memory _phone,
        string memory _website,
        string memory _accreditation,
        string memory _contactPerson,
        string memory _contactEmail
    ) external onlyInstitutionOrAdmin(institutionAddress) {
        require(institutions[institutionAddress].exists, "Institution does not exist");

        Institution storage institution = institutions[institutionAddress];
        institution.name = _name;
        institution.email = _email;
        institution.logoUrl = _logoUrl;
        institution.physicalAddress = _physicalAddress;
        institution.phone = _phone;
        institution.website = _website;
        institution.accreditation = _accreditation;
        institution.contactPerson = _contactPerson;
        institution.contactEmail = _contactEmail;

        emit InstitutionUpdated(institutionAddress, institution.id, _name);
    }

    /**
     * @dev Get institution by address
     */
    function getInstitution(address institutionAddress) external view returns (Institution memory) {
        require(institutions[institutionAddress].exists, "Institution does not exist");
        return institutions[institutionAddress];
    }

    /**
     * @dev Get institution by ID
     */
    function getInstitutionById(string memory institutionId) external view returns (Institution memory) {
        address institutionAddress = institutionIdToAddress[institutionId];
        require(institutionAddress != address(0), "Institution ID does not exist");
        return institutions[institutionAddress];
    }

    /**
     * @dev Get all institution addresses
     */
    function getAllInstitutionAddresses() external view returns (address[] memory) {
        return institutionAddresses;
    }

    /**
     * @dev Get institutions by status
     */
    function getInstitutionsByStatus(InstitutionStatus status) external view returns (address[] memory) {
        uint256 count = 0;
        
        // Count institutions with matching status
        for (uint256 i = 0; i < institutionAddresses.length; i++) {
            if (institutions[institutionAddresses[i]].status == status) {
                count++;
            }
        }

        // Create array with matching institutions
        address[] memory result = new address[](count);
        uint256 index = 0;
        
        for (uint256 i = 0; i < institutionAddresses.length; i++) {
            if (institutions[institutionAddresses[i]].status == status) {
                result[index] = institutionAddresses[i];
                index++;
            }
        }

        return result;
    }

    /**
     * @dev Check if institution exists
     */
    function institutionExists(address institutionAddress) external view returns (bool) {
        return institutions[institutionAddress].exists;
    }

    /**
     * @dev Check if institution is active
     */
    function isInstitutionActive(address institutionAddress) external view returns (bool) {
        return institutions[institutionAddress].exists && 
               institutions[institutionAddress].status == InstitutionStatus.Active;
    }

    /**
     * @dev Get total number of institutions
     */
    function getTotalInstitutions() external view returns (uint256) {
        return institutionAddresses.length;
    }
}
