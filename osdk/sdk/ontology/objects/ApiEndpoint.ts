import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CloudProvider } from './CloudProvider.js';
import type { SignatureVerifier } from './SignatureVerifier.js';
import type { WireFormatSpec } from './WireFormatSpec.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ApiEndpoint {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'endpointPath'
    | 'entityId'
    | 'errorEnvelopeType'
    | 'executionMode'
    | 'governanceStatus'
    | 'httpMethod'
    | 'requiresSignature'
    | 'responseFormat'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly hostingProvider: $SingleLinkAccessor<CloudProvider>;
    readonly specifiedEndpoint: $SingleLinkAccessor<WireFormatSpec>;
    readonly verifyingSignature: $SingleLinkAccessor<SignatureVerifier>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndpointPath'
     */
    readonly endpointPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ErrorEnvelopeType'
     */
    readonly errorEnvelopeType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HttpMethod'
     */
    readonly httpMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresSignature'
     */
    readonly requiresSignature: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResponseFormat'
     */
    readonly responseFormat: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ApiEndpoint, ApiEndpoint.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApiEndpoint.Props = keyof ApiEndpoint.Props,
  > = $Osdk.Instance<ApiEndpoint, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ApiEndpoint.Props = keyof ApiEndpoint.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ApiEndpoint extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ApiEndpoint';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ApiEndpoint.ObjectSet;
    props: ApiEndpoint.Props;
    linksType: ApiEndpoint.Links;
    strictProps: ApiEndpoint.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ApiEndpoint';
    description: 'A specific control-plane endpoint (e.g., EC2 DescribeInstances, IAM ListUsers) that the server routes and answers.';
    displayName: 'API Endpoint';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      hostingProvider: $ObjectMetadata.Link<CloudProvider, false>;
      specifiedEndpoint: $ObjectMetadata.Link<WireFormatSpec, false>;
      verifyingSignature: $ObjectMetadata.Link<SignatureVerifier, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndpointPath'
       */
      endpointPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ErrorEnvelopeType'
       */
      errorEnvelopeType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HttpMethod'
       */
      httpMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresSignature'
       */
      requiresSignature: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResponseFormat'
       */
      responseFormat: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ApiEndpoint';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ApiEndpoint = {
  type: 'object',
  apiName: 'ApiEndpoint',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ApiEndpoint',
  },
} satisfies ApiEndpoint & { internalDoNotUseMetadata: { rid: string } } as ApiEndpoint;
