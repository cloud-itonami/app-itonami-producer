<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-producer — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-producer-v1`
- **Display Name**: Producer Governance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `producerGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `producerGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ProducerProjectRecord` (PK: `entityId`) — Top-level project record extracted from the etzhayyim monorepo, carrying ISIC classification, status, and survival indicators.
- `OrphanedUiFragment` (PK: `entityId`) — A SvelteKit UI fragment that exists in the repository but has no build manifest and cannot be resolved or compiled.
- `MigrationPlan` (PK: `entityId`) — A migration plan document (e.g. appview/README.md) listing components and their implementation status.
- `VerificationClaim` (PK: `entityId`) — A claim about repository state (file sizes, tool versions) that is re-measured by verify-docs-claims.cljk.
- `GovernanceArtifact` (PK: `entityId`) — A governance artifact such as an ADR, NOTICE file, or blueprint that constrains the producer domain.
- `MigrationGap` (PK: `entityId`) — An inherited gap recorded during migration from the etzhayyim monorepo.
