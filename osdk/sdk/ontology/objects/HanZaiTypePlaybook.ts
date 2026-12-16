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

export namespace HanZaiTypePlaybook {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'evidencePreservationRequired'
    | 'executionMode'
    | 'governanceStatus'
    | 'hanZaiTypeName'
    | 'houkokuId'
    | 'initialResponseSteps'
    | 'lastReviewed'
    | 'ontologyVerificationState'
    | 'playbookId'
    | 'repositoryAnchorId'
    | 'reviewStatus'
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
     *   display name: 'EvidencePreservationRequired'
     */
    readonly evidencePreservationRequired: $PropType['boolean'] | undefined;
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
     *   display name: 'HanZaiTypeName'
     */
    readonly hanZaiTypeName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HoukokuId'
     */
    readonly houkokuId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InitialResponseSteps'
     */
    readonly initialResponseSteps: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastReviewed'
     */
    readonly lastReviewed: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlaybookId'
     */
    readonly playbookId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewStatus'
     */
    readonly reviewStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HanZaiTypePlaybook, HanZaiTypePlaybook.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HanZaiTypePlaybook.Props = keyof HanZaiTypePlaybook.Props,
  > = $Osdk.Instance<HanZaiTypePlaybook, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HanZaiTypePlaybook.Props = keyof HanZaiTypePlaybook.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HanZaiTypePlaybook extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HanZaiTypePlaybook';
  primaryKeyApiName: 'playbookId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HanZaiTypePlaybook.ObjectSet;
    props: HanZaiTypePlaybook.Props;
    linksType: HanZaiTypePlaybook.Links;
    strictProps: HanZaiTypePlaybook.StrictProps;
    requiredProps: 'playbookId';
    apiName: 'HanZaiTypePlaybook';
    description: 'Initial-response procedure for a specific crime type, independent of jurisdiction.';
    displayName: 'Crime Type Playbook';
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
    primaryKeyApiName: 'playbookId';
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
       *   display name: 'EvidencePreservationRequired'
       */
      evidencePreservationRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'HanZaiTypeName'
       */
      hanZaiTypeName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HoukokuId'
       */
      houkokuId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InitialResponseSteps'
       */
      initialResponseSteps: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastReviewed'
       */
      lastReviewed: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlaybookId'
       */
      playbookId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewStatus'
       */
      reviewStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.HanZaiTypePlaybook';
    status: 'ACTIVE';
    titleProperty: 'playbookId';
    type: 'object';
    visibility: undefined;
  };
}

export const HanZaiTypePlaybook = {
  type: 'object',
  apiName: 'HanZaiTypePlaybook',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'playbookId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HanZaiTypePlaybook',
  },
} satisfies HanZaiTypePlaybook & { internalDoNotUseMetadata: { rid: string } } as HanZaiTypePlaybook;
