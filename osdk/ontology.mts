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
  description: "Common governed interface for cloud-itonami/app-itonami-producer under ADR-2608130100 and ADR-0093.",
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

export const objProducerProjectRecord = defineObject({
  apiName: "ProducerProjectRecord",
  displayName: "Producer Project Record",
  pluralDisplayName: "Producer Project Records",
  description: "Top-level project record extracted from the etzhayyim monorepo, representing the app-itonami-producer repository as a governed artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    status: str(),
    isicRev5Code: str(),
    domainSlug: str(),
    lastMeasuredAt: ts(),
    isRunnable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrphanedUiFragment = defineObject({
  apiName: "OrphanedUiFragment",
  displayName: "Orphaned UI Fragment",
  pluralDisplayName: "Orphaned UI Fragments",
  description: "A tracked UI source file within the producer repository that lacks a build manifest and cannot be resolved or compiled.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    byteSize: int(),
    language: str(),
    isOrphaned: bool(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceArtifact = defineObject({
  apiName: "GovernanceArtifact",
  displayName: "Governance Artifact",
  pluralDisplayName: "Governance Artifacts",
  description: "A governance or documentation artifact such as NOTICE, blueprint, ADR, or migration plan that governs the producer project.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    artifactType: str(),
    byteSize: int(),
    isComplete: bool(),
    missingReferences: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVerificationClaim = defineObject({
  apiName: "VerificationClaim",
  displayName: "Verification Claim",
  pluralDisplayName: "Verification Claims",
  description: "A measured claim about the repository state, verified by the docs/verify-docs-claims.cljk script.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimText: str(),
    measuredAt: ts(),
    isVerified: bool(),
    verificationScript: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationPlan = defineObject({
  apiName: "MigrationPlan",
  displayName: "Migration Plan",
  pluralDisplayName: "Migration Plans",
  description: "A migration plan artifact (e.g. appview/README.md) that tracks component implementation status across repositories.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planPath: str(),
    byteSize: int(),
    implementedComponents: str(),
    hasPhantomComponents: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsUiFragment = defineLink({
  apiName: "containsUiFragment",
  one: {
    object: objProducerProjectRecord,
    metadata: {
      apiName: "uiFragments",
      displayName: "uiFragments",
      pluralDisplayName: "uiFragments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrphanedUiFragment,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByArtifact = defineLink({
  apiName: "governedByArtifact",
  one: {
    object: objProducerProjectRecord,
    metadata: {
      apiName: "governanceArtifacts",
      displayName: "governanceArtifacts",
      pluralDisplayName: "governanceArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceArtifact,
    metadata: {
      apiName: "governedProject",
      displayName: "governedProject",
      pluralDisplayName: "governedProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerifiedByClaim = defineLink({
  apiName: "verifiedByClaim",
  one: {
    object: objGovernanceArtifact,
    metadata: {
      apiName: "verificationClaims",
      displayName: "verificationClaims",
      pluralDisplayName: "verificationClaims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVerificationClaim,
    metadata: {
      apiName: "verifiedArtifact",
      displayName: "verifiedArtifact",
      pluralDisplayName: "verifiedArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReferencesMigrationPlan = defineLink({
  apiName: "referencesMigrationPlan",
  one: {
    object: objProducerProjectRecord,
    metadata: {
      apiName: "migrationPlans",
      displayName: "migrationPlans",
      pluralDisplayName: "migrationPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationPlan,
    metadata: {
      apiName: "referencingProject",
      displayName: "referencingProject",
      pluralDisplayName: "referencingProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrphanedFragmentInPlan = defineLink({
  apiName: "orphanedFragmentInPlan",
  one: {
    object: objMigrationPlan,
    metadata: {
      apiName: "orphanedFragments",
      displayName: "orphanedFragments",
      pluralDisplayName: "orphanedFragments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrphanedUiFragment,
    metadata: {
      apiName: "referencingPlan",
      displayName: "referencingPlan",
      pluralDisplayName: "referencingPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterProducerProject = defineCreateObjectAction({
  objectType: objProducerProjectRecord,
  apiName: "register-producer-project",
  displayName: "Register Producer Project",
  description: "Registers a new producer project record with ISIC classification and initial status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    status: reqStr(),
    isicRev5Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagOrphanedFragment = defineCreateObjectAction({
  objectType: objOrphanedUiFragment,
  apiName: "flag-orphaned-fragment",
  displayName: "Flag Orphaned Fragment",
  description: "Marks a UI fragment as orphaned when no build manifest exists in the repository.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    byteSize: reqInt(),
    language: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyClaim = defineCreateObjectAction({
  objectType: objVerificationClaim,
  apiName: "verify-claim",
  displayName: "Verify Claim",
  description: "Runs the verification script and updates the claim's verified status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    claimText: reqStr(),
    measuredAt: reqTs(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMigrationGap = defineCreateObjectAction({
  objectType: objMigrationPlan,
  apiName: "record-migration-gap",
  displayName: "Record Migration Gap",
  description: "Records a component listed as implemented in the migration plan but absent from the repository.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planPath: reqStr(),
    byteSize: reqInt(),
    implementedComponents: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuditGovernanceArtifact = defineCreateObjectAction({
  objectType: objGovernanceArtifact,
  apiName: "audit-governance-artifact",
  displayName: "Audit Governance Artifact",
  description: "Checks a governance artifact for completeness and flags missing referenced files.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactPath: reqStr(),
    artifactType: reqStr(),
    byteSize: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
