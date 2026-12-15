import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deprecateApiEndpoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    endpointPath: {
      displayName: 'EndpointPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    errorEnvelopeType: {
      displayName: 'ErrorEnvelopeType';
      multiplicity: false;
      nullable: true;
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
    httpMethod: {
      displayName: 'HttpMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresSignature: {
      displayName: 'RequiresSignature';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    responseFormat: {
      displayName: 'ResponseFormat';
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
   * Flags an API endpoint as deprecated, removing it from active routing while preserving historical wire format specs.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointPath: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly errorEnvelopeType?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly httpMethod: ActionParam.PrimitiveType<'string'>;

    readonly requiresSignature?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly responseFormat: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags an API endpoint as deprecated, removing it from active routing while preserving historical wire format specs.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deprecateApiEndpoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deprecateApiEndpoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags an API endpoint as deprecated, removing it from active routing while preserving historical wire format specs.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointPath
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [errorEnvelopeType]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} httpMethod
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresSignature]
 * @param {ActionParam.PrimitiveType<"string">} responseFormat
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deprecateApiEndpoint extends ActionDefinition<deprecateApiEndpoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deprecateApiEndpoint';
    description: 'Flags an API endpoint as deprecated, removing it from active routing while preserving historical wire format specs.';
    displayName: 'Deprecate API Endpoint';
    modifiedEntities: {
      ApiEndpoint: {
        created: true;
        modified: false;
      };
    };
    parameters: deprecateApiEndpoint.ParamsDefinition;
    rid: 'ri.action.deprecate-api-endpoint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deprecate-api-endpoint';

    signatures: deprecateApiEndpoint.Signatures;
  };
  apiName: 'deprecateApiEndpoint';
  type: 'action';
  unsanitizedApiName: 'deprecate-api-endpoint';
  osdkMetadata: typeof $osdkMetadata;
}

export const deprecateApiEndpoint: deprecateApiEndpoint = {
  apiName: 'deprecateApiEndpoint',
  type: 'action',
  unsanitizedApiName: 'deprecate-api-endpoint',
  osdkMetadata: $osdkMetadata,
};
