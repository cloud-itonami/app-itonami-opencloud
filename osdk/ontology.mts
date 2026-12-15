import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-opencloud under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCloudProvider = defineObject({
  apiName: "CloudProvider",
  displayName: "Cloud Provider",
  pluralDisplayName: "Cloud Providers",
  description: "A cloud vendor (AWS, Azure, GCP) whose control-plane API surface is emulated by the opencloud server.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    providerName: str(),
    apiProtocol: str(),
    authMethod: str(),
    isEnabled: bool(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objApiEndpoint = defineObject({
  apiName: "ApiEndpoint",
  displayName: "API Endpoint",
  pluralDisplayName: "API Endpoints",
  description: "A specific control-plane endpoint (e.g., EC2 DescribeInstances, IAM ListUsers) that the server routes and answers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointPath: str(),
    httpMethod: str(),
    responseFormat: str(),
    requiresSignature: bool(),
    errorEnvelopeType: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSignatureVerifier = defineObject({
  apiName: "SignatureVerifier",
  displayName: "Signature Verifier",
  pluralDisplayName: "Signature Verifiers",
  description: "An independently implemented signature verification routine that validates request authenticity without sharing code with any caller.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    algorithm: str(),
    canonicalizationRules: str(),
    conformanceSuiteRef: str(),
    isIndependentlyImplemented: bool(),
    lastValidatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeedDataset = defineObject({
  apiName: "SeedDataset",
  displayName: "Seed Dataset",
  pluralDisplayName: "Seed Datasets",
  description: "A fixture dataset (EDN file) that populates the emulator with realistic inventory and posture data for a given provider.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    datasetName: str(),
    resourcePath: str(),
    recordCount: int(),
    isAdvisory: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWireFormatSpec = defineObject({
  apiName: "WireFormatSpec",
  displayName: "Wire Format Specification",
  pluralDisplayName: "Wire Format Specifications",
  description: "A formal specification of the exact wire-level request/response shape that the emulator must reproduce for a given API action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specName: str(),
    requestShape: str(),
    responseShape: str(),
    deviationFromRestJson: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPortabilityCheck = defineObject({
  apiName: "PortabilityCheck",
  displayName: "Portability Check",
  pluralDisplayName: "Portability Checks",
  description: "A test harness that verifies whether a cloud posture or CSPM tool can operate against the emulator without modification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    toolName: str(),
    targetProvider: str(),
    passRate: dbl(),
    isPassing: bool(),
    lastRunAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHostsApiEndpoint = defineLink({
  apiName: "hostsApiEndpoint",
  one: {
    object: objCloudProvider,
    metadata: {
      apiName: "apiEndpoints",
      displayName: "apiEndpoints",
      pluralDisplayName: "apiEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApiEndpoint,
    metadata: {
      apiName: "hostingProvider",
      displayName: "hostingProvider",
      pluralDisplayName: "hostingProvider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidatesEndpointSignature = defineLink({
  apiName: "validatesEndpointSignature",
  one: {
    object: objSignatureVerifier,
    metadata: {
      apiName: "verifiedEndpoints",
      displayName: "verifiedEndpoints",
      pluralDisplayName: "verifiedEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApiEndpoint,
    metadata: {
      apiName: "verifyingSignature",
      displayName: "verifyingSignature",
      pluralDisplayName: "verifyingSignature",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSeedsProviderDataset = defineLink({
  apiName: "seedsProviderDataset",
  one: {
    object: objSeedDataset,
    metadata: {
      apiName: "seedDatasets",
      displayName: "seedDatasets",
      pluralDisplayName: "seedDatasets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCloudProvider,
    metadata: {
      apiName: "seededProvider",
      displayName: "seededProvider",
      pluralDisplayName: "seededProvider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSpecifiesWireFormat = defineLink({
  apiName: "specifiesWireFormat",
  one: {
    object: objWireFormatSpec,
    metadata: {
      apiName: "wireFormatSpecs",
      displayName: "wireFormatSpecs",
      pluralDisplayName: "wireFormatSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objApiEndpoint,
    metadata: {
      apiName: "specifiedEndpoint",
      displayName: "specifiedEndpoint",
      pluralDisplayName: "specifiedEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTestsPortabilityAgainst = defineLink({
  apiName: "testsPortabilityAgainst",
  one: {
    object: objPortabilityCheck,
    metadata: {
      apiName: "portabilityChecks",
      displayName: "portabilityChecks",
      pluralDisplayName: "portabilityChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCloudProvider,
    metadata: {
      apiName: "testedProvider",
      displayName: "testedProvider",
      pluralDisplayName: "testedProvider",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCloudProvider = defineCreateObjectAction({
  objectType: objCloudProvider,
  apiName: "register-cloud-provider",
  displayName: "Register Cloud Provider",
  description: "Registers a new cloud provider (AWS, Azure, GCP) into the ontology with its protocol and auth configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    providerName: reqStr(),
    apiProtocol: reqStr(),
    authMethod: reqStr(),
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
  description: "Marks a signature verifier as active and triggers re-validation against the public conformance suite.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    algorithm: reqStr(),
    canonicalizationRules: reqStr(),
    conformanceSuiteRef: reqStr(),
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
  description: "Loads an EDN fixture file into the emulator and associates it with the target cloud provider.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    datasetName: reqStr(),
    resourcePath: reqStr(),
    recordCount: reqInt(),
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
  description: "Executes a portability test against the emulator for an external cloud posture or CSPM tool.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    toolName: reqStr(),
    targetProvider: reqStr(),
    passRate: reqDbl(),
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
  description: "Flags an API endpoint as deprecated, removing it from active routing while preserving historical wire format specs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    endpointPath: reqStr(),
    httpMethod: reqStr(),
    responseFormat: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
