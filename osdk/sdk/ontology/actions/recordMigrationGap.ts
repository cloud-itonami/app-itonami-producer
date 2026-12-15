import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordMigrationGap {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    hasPhantomComponents: {
      displayName: 'HasPhantomComponents';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    implementedComponents: {
      displayName: 'ImplementedComponents';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    planPath: {
      displayName: 'PlanPath';
      multiplicity: false;
      nullable: false;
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
   * Records a component listed as implemented in the migration plan but absent from the repository.
   */
  export interface Params {
    readonly byteSize: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasPhantomComponents?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly implementedComponents: ActionParam.PrimitiveType<'string'>;

    readonly planPath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a component listed as implemented in the migration plan but absent from the repository.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordMigrationGap.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordMigrationGap.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a component listed as implemented in the migration plan but absent from the repository.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} byteSize
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasPhantomComponents]
 * @param {ActionParam.PrimitiveType<"string">} implementedComponents
 * @param {ActionParam.PrimitiveType<"string">} planPath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordMigrationGap extends ActionDefinition<recordMigrationGap.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordMigrationGap';
    description: 'Records a component listed as implemented in the migration plan but absent from the repository.';
    displayName: 'Record Migration Gap';
    modifiedEntities: {
      MigrationPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: recordMigrationGap.ParamsDefinition;
    rid: 'ri.action.record-migration-gap';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-migration-gap';

    signatures: recordMigrationGap.Signatures;
  };
  apiName: 'recordMigrationGap';
  type: 'action';
  unsanitizedApiName: 'record-migration-gap';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordMigrationGap: recordMigrationGap = {
  apiName: 'recordMigrationGap',
  type: 'action',
  unsanitizedApiName: 'record-migration-gap',
  osdkMetadata: $osdkMetadata,
};
