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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    conformanceScore: {
      displayName: 'ConformanceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Activates a signature verifier after it has passed conformance testing against the official test suite.
   */
  export interface Params {
    readonly algorithm: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly conformanceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a signature verifier after it has passed conformance testing against the official test suite.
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
 * Activates a signature verifier after it has passed conformance testing against the official test suite.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} algorithm
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} conformanceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface activateSignatureVerifier extends ActionDefinition<activateSignatureVerifier.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateSignatureVerifier';
    description: 'Activates a signature verifier after it has passed conformance testing against the official test suite.';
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
