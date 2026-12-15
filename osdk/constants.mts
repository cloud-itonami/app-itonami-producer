export const REPO_FULL_NAME = "cloud-itonami/app-itonami-producer" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-producer-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiproducerregistry" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiProducer" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Producer Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking the app-itonami-producer project record, its orphaned UI fragments, and the governance artifacts that govern its lifecycle." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-producer-registry-osdk/1" as const;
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
  "GovernanceArtifact": "entityId",
  "VerificationClaim": "entityId",
  "MigrationPlan": "entityId"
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
  "verify-claim": {
    "objectType": "VerificationClaim",
    "primaryKey": "entityId"
  },
  "record-migration-gap": {
    "objectType": "MigrationPlan",
    "primaryKey": "entityId"
  },
  "audit-governance-artifact": {
    "objectType": "GovernanceArtifact",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
