import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objApiEndpoint = defineObject({
  apiName: "ApiEndpoint",
  displayName: "API Endpoint",
  pluralDisplayName: "API Endpoints",
  description: "A cloud control-plane API endpoint definition with wire-format specification, protocol binding, and lifecycle state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointPath: str(),
    httpMethod: str(),
    wireFormat: str(),
    protocolVersion: str(),
    isActive: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCloudProvider = defineObject({
  apiName: "CloudProvider",
  displayName: "Cloud Provider",
  pluralDisplayName: "Cloud Providers",
  description: "A cloud service provider (AWS, Azure, GCP, Kubernetes) with its control-plane surface and seed configuration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    regionCode: str(),
    authMode: str(),
    isEgressPermitted: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPortabilityCheck = defineObject({
  apiName: "PortabilityCheck",
  displayName: "Portability Check",
  pluralDisplayName: "Portability Checks",
  description: "A cross-provider portability verification run comparing wire-format fidelity and behavioral equivalence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkStatus: str(),
    coverageRatio: dbl(),
    driftScore: dbl(),
    ranAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeedDataset = defineObject({
  apiName: "SeedDataset",
  displayName: "Seed Dataset",
  pluralDisplayName: "Seed Datasets",
  description: "A seed dataset file (EDN) used to populate provider-specific fixtures for verification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datasetName: str(),
    resourceCount: int(),
    isLoaded: bool(),
    loadedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSignatureVerifier = defineObject({
  apiName: "SignatureVerifier",
  displayName: "Signature Verifier",
  pluralDisplayName: "Signature Verifiers",
  description: "An independently implemented signature verification component (SigV4, bearer, etc.) used to validate request authenticity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    algorithm: str(),
    conformanceScore: dbl(),
    isVerified: bool(),
    verifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWireFormatSpec = defineObject({
  apiName: "WireFormatSpec",
  displayName: "Wire Format Specification",
  pluralDisplayName: "Wire Format Specifications",
  description: "A specification defining the exact wire-format structure for a cloud API response envelope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    formatName: str(),
    envelopeTag: str(),
    memberTag: str(),
    errorEnvelopeTag: str(),
    isCanonical: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProviderEndpoints = defineLink({
  apiName: "providerEndpoints",
  one: {
    object: objCloudProvider,
    metadata: {
      apiName: "endpoints",
      displayName: "endpoints",
      pluralDisplayName: "endpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApiEndpoint,
    metadata: {
      apiName: "provider",
      displayName: "provider",
      pluralDisplayName: "provider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEndpointWireFormat = defineLink({
  apiName: "endpointWireFormat",
  one: {
    object: objApiEndpoint,
    metadata: {
      apiName: "wireFormatSpecs",
      displayName: "wireFormatSpecs",
      pluralDisplayName: "wireFormatSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWireFormatSpec,
    metadata: {
      apiName: "endpoint",
      displayName: "endpoint",
      pluralDisplayName: "endpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProviderSeedDatasets = defineLink({
  apiName: "providerSeedDatasets",
  one: {
    object: objCloudProvider,
    metadata: {
      apiName: "seedDatasets",
      displayName: "seedDatasets",
      pluralDisplayName: "seedDatasets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeedDataset,
    metadata: {
      apiName: "provider",
      displayName: "provider",
      pluralDisplayName: "provider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerifierChecks = defineLink({
  apiName: "verifierChecks",
  one: {
    object: objSignatureVerifier,
    metadata: {
      apiName: "portabilityChecks",
      displayName: "portabilityChecks",
      pluralDisplayName: "portabilityChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPortabilityCheck,
    metadata: {
      apiName: "verifier",
      displayName: "verifier",
      pluralDisplayName: "verifier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCheckEndpoints = defineLink({
  apiName: "checkEndpoints",
  one: {
    object: objPortabilityCheck,
    metadata: {
      apiName: "checkedEndpoints",
      displayName: "checkedEndpoints",
      pluralDisplayName: "checkedEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApiEndpoint,
    metadata: {
      apiName: "check",
      displayName: "check",
      pluralDisplayName: "check",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "opencloudWireVerificationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "opencloudWireVerificationGovernedRecords",
      displayName: "opencloudWireVerificationGovernedRecords",
      pluralDisplayName: "opencloudWireVerificationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApiEndpoint,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "opencloudWireVerificationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "opencloudWireVerificationDomainItems",
      displayName: "opencloudWireVerificationDomainItems",
      pluralDisplayName: "opencloudWireVerificationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApiEndpoint,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterCloudProvider = defineCreateObjectAction({
  objectType: objCloudProvider,
  apiName: "register-cloud-provider",
  displayName: "Register Cloud Provider",
  description: "Registers a new cloud provider (AWS, Azure, GCP, Kubernetes) with its control-plane surface and authentication mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    regionCode: reqStr(),
    authMode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeprecateApiEndpoint = defineCreateObjectAction({
  objectType: objApiEndpoint,
  apiName: "deprecate-api-endpoint",
  displayName: "Deprecate API Endpoint",
  description: "Marks an API endpoint as inactive, preventing new requests from being routed to it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    endpointPath: reqStr(),
    httpMethod: reqStr(),
    wireFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLoadSeedDataset = defineCreateObjectAction({
  objectType: objSeedDataset,
  apiName: "load-seed-dataset",
  displayName: "Load Seed Dataset",
  description: "Loads a seed dataset (EDN file) into the verification server to populate provider-specific fixtures.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datasetName: reqStr(),
    resourceCount: reqInt(),
    isLoaded: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunPortabilityCheck = defineCreateObjectAction({
  objectType: objPortabilityCheck,
  apiName: "run-portability-check",
  displayName: "Run Portability Check",
  description: "Initiates a cross-provider portability verification run comparing wire-format fidelity and behavioral equivalence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkStatus: reqStr(),
    coverageRatio: reqDbl(),
    driftScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateSignatureVerifier = defineCreateObjectAction({
  objectType: objSignatureVerifier,
  apiName: "activate-signature-verifier",
  displayName: "Activate Signature Verifier",
  description: "Activates a signature verifier after it has passed conformance testing against the official test suite.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    algorithm: reqStr(),
    conformanceScore: reqDbl(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
