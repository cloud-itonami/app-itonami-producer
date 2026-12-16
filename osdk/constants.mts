export const REPO_FULL_NAME = "cloud-itonami/app-itonami-producer" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-producer-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.producergovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiProducer" as const;
export const ONTOLOGY_DISPLAY_NAME = "Producer Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the app-itonami-producer project record, its orphaned UI fragments, migration plans, and verification claims." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "producerGovernanceToRepositoryAnchor",
    "fromObject": "ProducerProjectRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "producerGovernanceToCanonicalParent",
    "fromObject": "ProducerProjectRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/producer-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProducerProjectRecord": "entityId",
  "OrphanedUiFragment": "entityId",
  "MigrationPlan": "entityId",
  "VerificationClaim": "entityId",
  "GovernanceArtifact": "entityId",
  "MigrationGap": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-producer-project": {
    "objectType": "ProducerProjectRecord",
    "primaryKey": "entityId"
  },
  "flag-orphaned-fragment": {
    "objectType": "OrphanedUiFragment",
    "primaryKey": "entityId"
  },
  "record-migration-gap": {
    "objectType": "MigrationGap",
    "primaryKey": "entityId"
  },
  "verify-claim": {
    "objectType": "VerificationClaim",
    "primaryKey": "entityId"
  },
  "audit-governance-artifact": {
    "objectType": "GovernanceArtifact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
