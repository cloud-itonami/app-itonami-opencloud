export const REPO_FULL_NAME = "cloud-itonami/app-itonami-opencloud" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-opencloud-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.opencloudcontrolplane" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOpencloud" as const;
export const ONTOLOGY_DISPLAY_NAME = "OpenCloud Control-Plane Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for wire-compatible AWS, Azure, and GCP control-plane API emulation used to verify cloud posture, CSPM, and inventory tooling without real credentials or billing." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/opencloud-control-plane-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CloudProvider": "entityId",
  "ApiEndpoint": "entityId",
  "SignatureVerifier": "entityId",
  "SeedDataset": "entityId",
  "WireFormatSpec": "entityId",
  "PortabilityCheck": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-cloud-provider": {
    "objectType": "CloudProvider",
    "primaryKey": "entityId"
  },
  "activate-signature-verifier": {
    "objectType": "SignatureVerifier",
    "primaryKey": "entityId"
  },
  "load-seed-dataset": {
    "objectType": "SeedDataset",
    "primaryKey": "entityId"
  },
  "run-portability-check": {
    "objectType": "PortabilityCheck",
    "primaryKey": "entityId"
  },
  "deprecate-api-endpoint": {
    "objectType": "ApiEndpoint",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
