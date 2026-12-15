import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HanZaiTypePlaybook } from './HanZaiTypePlaybook.js';
import type { HoukokuKaiiki } from './HoukokuKaiiki.js';
import type { RyoujiTetsuzuki } from './RyoujiTetsuzuki.js';
import type { HokenSeikyuuYoken } from './HokenSeikyuuYoken.js';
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
    | 'createdAt'
    | 'crimeTypeCode'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasConsularNeed'
    | 'insuranceClaimFiled'
    | 'iso3166Alpha3'
    | 'reportTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly consularProcedures: RyoujiTetsuzuki.ObjectSet;
    readonly insuranceRequirements: HokenSeikyuuYoken.ObjectSet;
    readonly jurisdictions: HoukokuKaiiki.ObjectSet;
    readonly playbooks: HanZaiTypePlaybook.ObjectSet;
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
     *   display name: 'CrimeTypeCode'
     */
    readonly crimeTypeCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'HasConsularNeed'
     */
    readonly hasConsularNeed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InsuranceClaimFiled'
     */
    readonly insuranceClaimFiled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Iso3166Alpha3'
     */
    readonly iso3166Alpha3: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReportTimestamp'
     */
    readonly reportTimestamp: $PropType['timestamp'] | undefined;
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
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HigaishaHoukoku.ObjectSet;
    props: HigaishaHoukoku.Props;
    linksType: HigaishaHoukoku.Links;
    strictProps: HigaishaHoukoku.StrictProps;
    requiredProps: 'entityId';
    apiName: 'HigaishaHoukoku';
    description: "A record of a crime victim's initial report, linking jurisdiction, crime type, and consular needs.";
    displayName: 'Victim Report';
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
      consularProcedures: $ObjectMetadata.Link<RyoujiTetsuzuki, true>;
      insuranceRequirements: $ObjectMetadata.Link<HokenSeikyuuYoken, true>;
      jurisdictions: $ObjectMetadata.Link<HoukokuKaiiki, true>;
      playbooks: $ObjectMetadata.Link<HanZaiTypePlaybook, true>;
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
       *   display name: 'CrimeTypeCode'
       */
      crimeTypeCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'HasConsularNeed'
       */
      hasConsularNeed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InsuranceClaimFiled'
       */
      insuranceClaimFiled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Iso3166Alpha3'
       */
      iso3166Alpha3: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReportTimestamp'
       */
      reportTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const HigaishaHoukoku = {
  type: 'object',
  apiName: 'HigaishaHoukoku',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HigaishaHoukoku',
  },
} satisfies HigaishaHoukoku & { internalDoNotUseMetadata: { rid: string } } as HigaishaHoukoku;
