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

export namespace KabariJoukyou {
  export type PropertyKeys =
    | 'absentMeans'
    | 'canonicalTargetId'
    | 'coverageId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'iso3166Alpha3'
    | 'isPrimarySource'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationLevel'
    | 'verifiedDate';

  export interface Links {
    readonly coverageRecord: HigaishaHoukoku.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AbsentMeans'
     */
    readonly absentMeans: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CoverageId'
     */
    readonly coverageId: $PropType['string'];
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
     *   display name: 'Iso3166Alpha3'
     */
    readonly iso3166Alpha3: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPrimarySource'
     */
    readonly isPrimarySource: $PropType['boolean'] | undefined;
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
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificationLevel'
     */
    readonly verificationLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerifiedDate'
     */
    readonly verifiedDate: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KabariJoukyou, KabariJoukyou.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KabariJoukyou.Props = keyof KabariJoukyou.Props,
  > = $Osdk.Instance<KabariJoukyou, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KabariJoukyou.Props = keyof KabariJoukyou.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KabariJoukyou extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KabariJoukyou';
  primaryKeyApiName: 'coverageId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KabariJoukyou.ObjectSet;
    props: KabariJoukyou.Props;
    linksType: KabariJoukyou.Links;
    strictProps: KabariJoukyou.StrictProps;
    requiredProps: 'coverageId';
    apiName: 'KabariJoukyou';
    description: "Explicit record of coverage status for a jurisdiction or data dimension, distinguishing 'not applicable' from 'not yet collected'.";
    displayName: 'Coverage Status';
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
      coverageRecord: $ObjectMetadata.Link<HigaishaHoukoku, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'coverageId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AbsentMeans'
       */
      absentMeans: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoverageId'
       */
      coverageId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'Iso3166Alpha3'
       */
      iso3166Alpha3: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPrimarySource'
       */
      isPrimarySource: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationLevel'
       */
      verificationLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerifiedDate'
       */
      verifiedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.KabariJoukyou';
    status: 'ACTIVE';
    titleProperty: 'coverageId';
    type: 'object';
    visibility: undefined;
  };
}

export const KabariJoukyou = {
  type: 'object',
  apiName: 'KabariJoukyou',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'coverageId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KabariJoukyou',
  },
} satisfies KabariJoukyou & { internalDoNotUseMetadata: { rid: string } } as KabariJoukyou;
