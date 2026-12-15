import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace loadSeedDataset {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    datasetName: {
      displayName: 'DatasetName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isAdvisory: {
      displayName: 'IsAdvisory';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recordCount: {
      displayName: 'RecordCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    resourcePath: {
      displayName: 'ResourcePath';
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
   * Loads an EDN fixture file into the emulator and associates it with the target cloud provider.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datasetName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAdvisory?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recordCount: ActionParam.PrimitiveType<'integer'>;

    readonly resourcePath: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Loads an EDN fixture file into the emulator and associates it with the target cloud provider.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: loadSeedDataset.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<loadSeedDataset.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Loads an EDN fixture file into the emulator and associates it with the target cloud provider.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datasetName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAdvisory]
 * @param {ActionParam.PrimitiveType<"integer">} recordCount
 * @param {ActionParam.PrimitiveType<"string">} resourcePath
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface loadSeedDataset extends ActionDefinition<loadSeedDataset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'loadSeedDataset';
    description: 'Loads an EDN fixture file into the emulator and associates it with the target cloud provider.';
    displayName: 'Load Seed Dataset';
    modifiedEntities: {
      SeedDataset: {
        created: true;
        modified: false;
      };
    };
    parameters: loadSeedDataset.ParamsDefinition;
    rid: 'ri.action.load-seed-dataset';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'load-seed-dataset';

    signatures: loadSeedDataset.Signatures;
  };
  apiName: 'loadSeedDataset';
  type: 'action';
  unsanitizedApiName: 'load-seed-dataset';
  osdkMetadata: typeof $osdkMetadata;
}

export const loadSeedDataset: loadSeedDataset = {
  apiName: 'loadSeedDataset',
  type: 'action',
  unsanitizedApiName: 'load-seed-dataset',
  osdkMetadata: $osdkMetadata,
};
