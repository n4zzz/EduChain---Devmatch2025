// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "./AccessControl.sol";
import "./InstitutionManager.sol";

/**
 * @title CredentialRegistry
 * @dev Main contract for managing educational credentials on blockchain
 */
contract CredentialRegistry {
    AccessControl public accessControl;
    InstitutionManager public institutionManager;

    enum CredentialStatus { Pending, Verified, Revoked }
    enum CredentialType { Degree, Certificate, Diploma, Transcript }

    struct Credential {
        string id;
        string studentId;
        address studentWallet;
        CredentialType credentialType;
        string title;
        address issuingInstitution;
        string institutionName;
        uint256 issueDate;
        uint256 graduationDate;
        string gpa;
        CredentialStatus status;
        string blockchainHash;
        string studentName;
        string studentEmail;
        string ipfsHash; // For storing documents on IPFS
        bool exists;
    }

    struct Student {
        string id;
        string name;
        string email;
        address walletAddress;
        string[] credentialIds;
        bool exists;
    }

    mapping(string => Credential) public credentials;
    mapping(address => Student) public students;
    mapping(address => string[]) public studentCredentials;
    mapping(address => string[]) public institutionCredentials;
    string[] public allCredentialIds;

    event CredentialIssued(
        string indexed credentialId,
        string indexed studentId,
        address indexed studentWallet,
        address issuingInstitution,
        CredentialType credentialType,
        string title
    );

    event CredentialVerified(
        string indexed credentialId,
        address indexed verifier,
        uint256 timestamp
    );

    event CredentialRevoked(
        string indexed credentialId,
        address indexed revoker,
        uint256 timestamp,
        string reason
    );

    event StudentRegistered(
        string indexed studentId,
        address indexed studentWallet,
        string name,
        string email
    );

    modifier onlyAdmin() {
        require(accessControl.hasRole(accessControl.ADMIN_ROLE(), msg.sender), "Only admin can perform this action");
        _;
    }

    modifier onlyInstitution() {
        require(accessControl.hasRole(accessControl.INSTITUTION_ROLE(), msg.sender), "Only institution can perform this action");
        _;
    }

    modifier onlyActiveInstitution() {
        require(
            accessControl.hasRole(accessControl.INSTITUTION_ROLE(), msg.sender) &&
            institutionManager.isInstitutionActive(msg.sender),
            "Only active institution can perform this action"
        );
        _;
    }

    modifier onlyVerifier() {
        require(accessControl.hasRole(accessControl.VERIFIER_ROLE(), msg.sender), "Only verifier can perform this action");
        _;
    }

    constructor(address _accessControl, address _institutionManager) {
        accessControl = AccessControl(_accessControl);
        institutionManager = InstitutionManager(_institutionManager);
    }

    /**
     * @dev Register a new student
     */
    function registerStudent(
        string memory _studentId,
        string memory _name,
        string memory _email,
        address _walletAddress
    ) external onlyActiveInstitution {
        require(!students[_walletAddress].exists, "Student already registered");

        Student memory newStudent = Student({
            id: _studentId,
            name: _name,
            email: _email,
            walletAddress: _walletAddress,
            credentialIds: new string[](0),
            exists: true
        });

        students[_walletAddress] = newStudent;

        emit StudentRegistered(_studentId, _walletAddress, _name, _email);
    }

    /**
     * @dev Issue a new credential
     */
    function issueCredential(
        string memory _credentialId,
        string memory _studentId,
        address _studentWallet,
        CredentialType _credentialType,
        string memory _title,
        uint256 _graduationDate,
        string memory _gpa,
        string memory _studentName,
        string memory _studentEmail,
        string memory _ipfsHash
    ) external onlyActiveInstitution {
        require(!credentials[_credentialId].exists, "Credential ID already exists");
        require(_studentWallet != address(0), "Invalid student wallet address");

        // Register student if not exists
        if (!students[_studentWallet].exists) {
            registerStudent(_studentId, _studentName, _studentEmail, _studentWallet);
        }

        // Get institution name
        InstitutionManager.Institution memory institution = institutionManager.getInstitution(msg.sender);

        Credential memory newCredential = Credential({
            id: _credentialId,
            studentId: _studentId,
            studentWallet: _studentWallet,
            credentialType: _credentialType,
            title: _title,
            issuingInstitution: msg.sender,
            institutionName: institution.name,
            issueDate: block.timestamp,
            graduationDate: _graduationDate,
            gpa: _gpa,
            status: CredentialStatus.Pending,
            blockchainHash: _generateBlockchainHash(_credentialId, _studentWallet, msg.sender),
            studentName: _studentName,
            studentEmail: _studentEmail,
            ipfsHash: _ipfsHash,
            exists: true
        });

        credentials[_credentialId] = newCredential;
        studentCredentials[_studentWallet].push(_credentialId);
        institutionCredentials[msg.sender].push(_credentialId);
        allCredentialIds.push(_credentialId);

        // Add to student's credential list
        students[_studentWallet].credentialIds.push(_credentialId);

        emit CredentialIssued(_credentialId, _studentId, _studentWallet, msg.sender, _credentialType, _title);
    }

    /**
     * @dev Verify a credential
     */
    function verifyCredential(string memory _credentialId) external onlyVerifier {
        require(credentials[_credentialId].exists, "Credential does not exist");
        require(credentials[_credentialId].status == CredentialStatus.Pending, "Credential already processed");

        credentials[_credentialId].status = CredentialStatus.Verified;

        emit CredentialVerified(_credentialId, msg.sender, block.timestamp);
    }

    /**
     * @dev Revoke a credential
     */
    function revokeCredential(string memory _credentialId, string memory _reason) external {
        require(credentials[_credentialId].exists, "Credential does not exist");
        
        // Only admin or issuing institution can revoke
        require(
            accessControl.hasRole(accessControl.ADMIN_ROLE(), msg.sender) ||
            credentials[_credentialId].issuingInstitution == msg.sender,
            "Only admin or issuing institution can revoke credential"
        );

        credentials[_credentialId].status = CredentialStatus.Revoked;

        emit CredentialRevoked(_credentialId, msg.sender, block.timestamp, _reason);
    }

    /**
     * @dev Get credential by ID
     */
    function getCredential(string memory _credentialId) external view returns (Credential memory) {
        require(credentials[_credentialId].exists, "Credential does not exist");
        return credentials[_credentialId];
    }

    /**
     * @dev Get all credentials for a student
     */
    function getStudentCredentials(address _studentWallet) external view returns (string[] memory) {
        return studentCredentials[_studentWallet];
    }

    /**
     * @dev Get all credentials issued by an institution
     */
    function getInstitutionCredentials(address _institution) external view returns (string[] memory) {
        return institutionCredentials[_institution];
    }

    /**
     * @dev Get student information
     */
    function getStudent(address _studentWallet) external view returns (Student memory) {
        require(students[_studentWallet].exists, "Student does not exist");
        return students[_studentWallet];
    }

    /**
     * @dev Verify credential authenticity
     */
    function verifyCredentialAuthenticity(
        string memory _credentialId,
        address _studentWallet,
        address _issuingInstitution
    ) external view returns (bool) {
        if (!credentials[_credentialId].exists) {
            return false;
        }

        Credential memory cred = credentials[_credentialId];
        
        return (
            cred.studentWallet == _studentWallet &&
            cred.issuingInstitution == _issuingInstitution &&
            cred.status == CredentialStatus.Verified &&
            institutionManager.isInstitutionActive(_issuingInstitution)
        );
    }

    /**
     * @dev Get credentials by status
     */
    function getCredentialsByStatus(CredentialStatus _status) external view returns (string[] memory) {
        uint256 count = 0;
        
        // Count credentials with matching status
        for (uint256 i = 0; i < allCredentialIds.length; i++) {
            if (credentials[allCredentialIds[i]].status == _status) {
                count++;
            }
        }

        // Create array with matching credentials
        string[] memory result = new string[](count);
        uint256 index = 0;
        
        for (uint256 i = 0; i < allCredentialIds.length; i++) {
            if (credentials[allCredentialIds[i]].status == _status) {
                result[index] = allCredentialIds[i];
                index++;
            }
        }

        return result;
    }

    /**
     * @dev Get total number of credentials
     */
    function getTotalCredentials() external view returns (uint256) {
        return allCredentialIds.length;
    }

    /**
     * @dev Generate blockchain hash for credential
     */
    function _generateBlockchainHash(
        string memory _credentialId,
        address _studentWallet,
        address _institution
    ) internal view returns (string memory) {
        bytes32 hash = keccak256(abi.encodePacked(_credentialId, _studentWallet, _institution, block.timestamp));
        return _bytes32ToString(hash);
    }

    /**
     * @dev Convert bytes32 to string
     */
    function _bytes32ToString(bytes32 _bytes32) internal pure returns (string memory) {
        uint8 i = 0;
        while(i < 32 && _bytes32[i] != 0) {
            i++;
        }
        bytes memory bytesArray = new bytes(i);
        for (i = 0; i < 32 && _bytes32[i] != 0; i++) {
            bytesArray[i] = _bytes32[i];
        }
        return string(bytesArray);
    }

    /**
     * @dev Batch verify multiple credentials
     */
    function batchVerifyCredentials(string[] memory _credentialIds) external onlyVerifier {
        for (uint256 i = 0; i < _credentialIds.length; i++) {
            if (credentials[_credentialIds[i]].exists && 
                credentials[_credentialIds[i]].status == CredentialStatus.Pending) {
                credentials[_credentialIds[i]].status = CredentialStatus.Verified;
                emit CredentialVerified(_credentialIds[i], msg.sender, block.timestamp);
            }
        }
    }

    /**
     * @dev Update credential IPFS hash
     */
    function updateCredentialIPFS(string memory _credentialId, string memory _newIpfsHash) external {
        require(credentials[_credentialId].exists, "Credential does not exist");
        require(
            credentials[_credentialId].issuingInstitution == msg.sender ||
            accessControl.hasRole(accessControl.ADMIN_ROLE(), msg.sender),
            "Only issuing institution or admin can update IPFS hash"
        );

        credentials[_credentialId].ipfsHash = _newIpfsHash;
    }
}
