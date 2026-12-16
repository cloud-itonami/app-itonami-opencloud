<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-opencloud — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-opencloud-v1`
- **Display Name**: OpenCloud Wire Verification Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `opencloudWireVerificationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `opencloudWireVerificationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ApiEndpoint` (PK: `entityId`) — A cloud control-plane API endpoint definition with wire-format specification, protocol binding, and lifecycle state.
- `CloudProvider` (PK: `entityId`) — A cloud service provider (AWS, Azure, GCP, Kubernetes) with its control-plane surface and seed configuration.
- `PortabilityCheck` (PK: `entityId`) — A cross-provider portability verification run comparing wire-format fidelity and behavioral equivalence.
- `SeedDataset` (PK: `entityId`) — A seed dataset file (EDN) used to populate provider-specific fixtures for verification.
- `SignatureVerifier` (PK: `entityId`) — An independently implemented signature verification component (SigV4, bearer, etc.) used to validate request authenticity.
- `WireFormatSpec` (PK: `entityId`) — A specification defining the exact wire-format structure for a cloud API response envelope.
