import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCloudProvider {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    apiProtocol: {
      displayName: 'ApiProtocol';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    authMethod: {
      displayName: 'AuthMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isEnabled: {
      displayName: 'IsEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    providerName: {
      displayName: 'ProviderName';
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
   * Registers a new cloud provider (AWS, Azure, GCP) into the ontology with its protocol and auth configuration.
   */
  export interface Params {
    readonly apiProtocol: ActionParam.PrimitiveType<'string'>;

    readonly authMethod: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly providerName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new cloud provider (AWS, Azure, GCP) into the ontology with its protocol and auth configuration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCloudProvider.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCloudProvider.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new cloud provider (AWS, Azure, GCP) into the ontology with its protocol and auth configuration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} apiProtocol
 * @param {ActionParam.PrimitiveType<"string">} authMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} providerName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCloudProvider extends ActionDefinition<registerCloudProvider.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCloudProvider';
    description: 'Registers a new cloud provider (AWS, Azure, GCP) into the ontology with its protocol and auth configuration.';
    displayName: 'Register Cloud Provider';
    modifiedEntities: {
      CloudProvider: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCloudProvider.ParamsDefinition;
    rid: 'ri.action.register-cloud-provider';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-cloud-provider';

    signatures: registerCloudProvider.Signatures;
  };
  apiName: 'registerCloudProvider';
  type: 'action';
  unsanitizedApiName: 'register-cloud-provider';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCloudProvider: registerCloudProvider = {
  apiName: 'registerCloudProvider',
  type: 'action',
  unsanitizedApiName: 'register-cloud-provider',
  osdkMetadata: $osdkMetadata,
};
