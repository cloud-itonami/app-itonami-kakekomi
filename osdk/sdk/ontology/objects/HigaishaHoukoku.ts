import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HanZaiTypePlaybook } from './HanZaiTypePlaybook.js';
import type { RyoujiTetsuzuki } from './RyoujiTetsuzuki.js';
import type { HokenSeikyuuYoken } from './HokenSeikyuuYoken.js';
import type { KabariJoukyou } from './KabariJoukyou.js';
import type { HoukokuKaiiki } from './HoukokuKaiiki.js';
import type { RepositoryAnchor } from './RepositoryAnchor.js';
import type { SekaiShushuDomain } from './SekaiShushuDomain.js';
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

export namespace HigaishaHoukoku {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'coverageId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'hanZaiTypeCode'
    | 'hokenSeikyuuRequired'
    | 'houkokuId'
    | 'houkokuTimestamp'
    | 'iso3166Alpha3'
    | 'kaiikiVerificationStatus'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'ryoujiTetsuzukiStarted'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly canonicalDomain: $SingleLinkAccessor<SekaiShushuDomain>;
    readonly kaiiki: HoukokuKaiiki.ObjectSet;
    readonly playbook: HanZaiTypePlaybook.ObjectSet;
    readonly reportsInJurisdiction: $SingleLinkAccessor<KabariJoukyou>;
    readonly repositoryAnchor: $SingleLinkAccessor<RepositoryAnchor>;
    readonly tetsuzuki: RyoujiTetsuzuki.ObjectSet;
    readonly yoken: HokenSeikyuuYoken.ObjectSet;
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
     *   display name: 'CoverageId'
     */
    readonly coverageId: $PropType['string'] | undefined;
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
     *   display name: 'HanZaiTypeCode'
     */
    readonly hanZaiTypeCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HokenSeikyuuRequired'
     */
    readonly hokenSeikyuuRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HoukokuId'
     */
    readonly houkokuId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'HoukokuTimestamp'
     */
    readonly houkokuTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Iso3166Alpha3'
     */
    readonly iso3166Alpha3: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'KaiikiVerificationStatus'
     */
    readonly kaiikiVerificationStatus: $PropType['string'] | undefined;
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
     *   display name: 'RyoujiTetsuzukiStarted'
     */
    readonly ryoujiTetsuzukiStarted: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<HigaishaHoukoku, HigaishaHoukoku.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HigaishaHoukoku.Props = keyof HigaishaHoukoku.Props,
  > = $Osdk.Instance<HigaishaHoukoku, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HigaishaHoukoku.Props = keyof HigaishaHoukoku.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HigaishaHoukoku extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HigaishaHoukoku';
  primaryKeyApiName: 'houkokuId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HigaishaHoukoku.ObjectSet;
    props: HigaishaHoukoku.Props;
    linksType: HigaishaHoukoku.Links;
    strictProps: HigaishaHoukoku.StrictProps;
    requiredProps: 'houkokuId';
    apiName: 'HigaishaHoukoku';
    description: "A record of a traveler's overseas crime victim report, linking jurisdiction, crime type, and insurance claim status.";
    displayName: 'Victim Report';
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
      canonicalDomain: $ObjectMetadata.Link<SekaiShushuDomain, false>;
      kaiiki: $ObjectMetadata.Link<HoukokuKaiiki, true>;
      playbook: $ObjectMetadata.Link<HanZaiTypePlaybook, true>;
      reportsInJurisdiction: $ObjectMetadata.Link<KabariJoukyou, false>;
      repositoryAnchor: $ObjectMetadata.Link<RepositoryAnchor, false>;
      tetsuzuki: $ObjectMetadata.Link<RyoujiTetsuzuki, true>;
      yoken: $ObjectMetadata.Link<HokenSeikyuuYoken, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'houkokuId';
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
       *   display name: 'CoverageId'
       */
      coverageId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HanZaiTypeCode'
       */
      hanZaiTypeCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HokenSeikyuuRequired'
       */
      hokenSeikyuuRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HoukokuId'
       */
      houkokuId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HoukokuTimestamp'
       */
      houkokuTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Iso3166Alpha3'
       */
      iso3166Alpha3: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'KaiikiVerificationStatus'
       */
      kaiikiVerificationStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'RyoujiTetsuzukiStarted'
       */
      ryoujiTetsuzukiStarted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.HigaishaHoukoku';
    status: 'ACTIVE';
    titleProperty: 'houkokuId';
    type: 'object';
    visibility: undefined;
  };
}

export const HigaishaHoukoku = {
  type: 'object',
  apiName: 'HigaishaHoukoku',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'houkokuId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HigaishaHoukoku',
  },
} satisfies HigaishaHoukoku & { internalDoNotUseMetadata: { rid: string } } as HigaishaHoukoku;
