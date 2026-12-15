import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateSignatureVerifier {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    algorithm: {
      displayName: 'Algorithm';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalizationRules: {
      displayName: 'CanonicalizationRules';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    conformanceSuiteRef: {
      displayName: 'ConformanceSuiteRef';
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
    isIndependentlyImplemented: {
      displayName: 'IsIndependentlyImplemented';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastValidatedAt: {
      displayName: 'LastValidatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Marks a signature verifier as active and triggers re-validation against the public conformance suite.
   */
  export interface Params {
    readonly algorithm: ActionParam.PrimitiveType<'string'>;

    readonly canonicalizationRules: ActionParam.PrimitiveType<'string'>;

    readonly conformanceSuiteRef: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isIndependentlyImplemented?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastValidatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a signature verifier as active and triggers re-validation against the public conformance suite.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateSignatureVerifier.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateSignatureVerifier.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a signature verifier as active and triggers re-validation against the public conformance suite.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} algorithm
 * @param {ActionParam.PrimitiveType<"string">} canonicalizationRules
 * @param {ActionParam.PrimitiveType<"string">} conformanceSuiteRef
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isIndependentlyImplemented]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastValidatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateSignatureVerifier extends ActionDefinition<activateSignatureVerifier.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateSignatureVerifier';
    description: 'Marks a signature verifier as active and triggers re-validation against the public conformance suite.';
    displayName: 'Activate Signature Verifier';
    modifiedEntities: {
      SignatureVerifier: {
        created: true;
        modified: false;
      };
    };
    parameters: activateSignatureVerifier.ParamsDefinition;
    rid: 'ri.action.activate-signature-verifier';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-signature-verifier';

    signatures: activateSignatureVerifier.Signatures;
  };
  apiName: 'activateSignatureVerifier';
  type: 'action';
  unsanitizedApiName: 'activate-signature-verifier';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateSignatureVerifier: activateSignatureVerifier = {
  apiName: 'activateSignatureVerifier',
  type: 'action',
  unsanitizedApiName: 'activate-signature-verifier',
  osdkMetadata: $osdkMetadata,
};
