import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace auditGovernanceArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactPath: {
      displayName: 'ArtifactPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    artifactType: {
      displayName: 'ArtifactType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    byteSize: {
      displayName: 'ByteSize';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isComplete: {
      displayName: 'IsComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    missingReferences: {
      displayName: 'MissingReferences';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Checks a governance artifact for completeness and flags missing referenced files.
   */
  export interface Params {
    readonly artifactPath: ActionParam.PrimitiveType<'string'>;

    readonly artifactType: ActionParam.PrimitiveType<'string'>;

    readonly byteSize: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly missingReferences?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Checks a governance artifact for completeness and flags missing referenced files.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: auditGovernanceArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<auditGovernanceArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Checks a governance artifact for completeness and flags missing referenced files.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactPath
 * @param {ActionParam.PrimitiveType<"string">} artifactType
 * @param {ActionParam.PrimitiveType<"integer">} byteSize
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplete]
 * @param {ActionParam.PrimitiveType<"string">} [missingReferences]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface auditGovernanceArtifact extends ActionDefinition<auditGovernanceArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'auditGovernanceArtifact';
    description: 'Checks a governance artifact for completeness and flags missing referenced files.';
    displayName: 'Audit Governance Artifact';
    modifiedEntities: {
      GovernanceArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: auditGovernanceArtifact.ParamsDefinition;
    rid: 'ri.action.audit-governance-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'audit-governance-artifact';

    signatures: auditGovernanceArtifact.Signatures;
  };
  apiName: 'auditGovernanceArtifact';
  type: 'action';
  unsanitizedApiName: 'audit-governance-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const auditGovernanceArtifact: auditGovernanceArtifact = {
  apiName: 'auditGovernanceArtifact',
  type: 'action',
  unsanitizedApiName: 'audit-governance-artifact',
  osdkMetadata: $osdkMetadata,
};
