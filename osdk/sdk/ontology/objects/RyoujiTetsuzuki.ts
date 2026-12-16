import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HigaishaHoukoku } from './HigaishaHoukoku.js';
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

export namespace RyoujiTetsuzuki {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'consularOfficeRequired'
    | 'createdAt'
    | 'egressPermitted'
    | 'estimatedProcessingDays'
    | 'executionMode'
    | 'governanceStatus'
    | 'houkokuId'
    | 'lastVerified'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'requiredDocuments'
    | 'tetsuzukiId'
    | 'tetsuzukiName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly relatedReports: $SingleLinkAccessor<HigaishaHoukoku>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsularOfficeRequired'
     */
    readonly consularOfficeRequired: $PropType['boolean'] | undefined;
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
     *   display name: 'EstimatedProcessingDays'
     */
    readonly estimatedProcessingDays: $PropType['integer'] | undefined;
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
     *   display name: 'HoukokuId'
     */
    readonly houkokuId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastVerified'
     */
    readonly lastVerified: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiredDocuments'
     */
    readonly requiredDocuments: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TetsuzukiId'
     */
    readonly tetsuzukiId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TetsuzukiName'
     */
    readonly tetsuzukiName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RyoujiTetsuzuki, RyoujiTetsuzuki.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RyoujiTetsuzuki.Props = keyof RyoujiTetsuzuki.Props,
  > = $Osdk.Instance<RyoujiTetsuzuki, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RyoujiTetsuzuki.Props = keyof RyoujiTetsuzuki.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RyoujiTetsuzuki extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RyoujiTetsuzuki';
  primaryKeyApiName: 'tetsuzukiId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RyoujiTetsuzuki.ObjectSet;
    props: RyoujiTetsuzuki.Props;
    linksType: RyoujiTetsuzuki.Links;
    strictProps: RyoujiTetsuzuki.StrictProps;
    requiredProps: 'tetsuzukiId';
    apiName: 'RyoujiTetsuzuki';
    description: 'A Japanese consular procedure available to travelers abroad (passport loss, travel document for return, etc.).';
    displayName: 'Consular Procedure';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      relatedReports: $ObjectMetadata.Link<HigaishaHoukoku, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tetsuzukiId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsularOfficeRequired'
       */
      consularOfficeRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'EstimatedProcessingDays'
       */
      estimatedProcessingDays: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'HoukokuId'
       */
      houkokuId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastVerified'
       */
      lastVerified: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiredDocuments'
       */
      requiredDocuments: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TetsuzukiId'
       */
      tetsuzukiId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TetsuzukiName'
       */
      tetsuzukiName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RyoujiTetsuzuki';
    status: 'ACTIVE';
    titleProperty: 'tetsuzukiId';
    type: 'object';
    visibility: undefined;
  };
}

export const RyoujiTetsuzuki = {
  type: 'object',
  apiName: 'RyoujiTetsuzuki',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tetsuzukiId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RyoujiTetsuzuki',
  },
} satisfies RyoujiTetsuzuki & { internalDoNotUseMetadata: { rid: string } } as RyoujiTetsuzuki;
