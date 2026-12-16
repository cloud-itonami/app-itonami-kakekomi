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

export namespace HokenSeikyuuYoken {
  export type PropertyKeys =
    | 'applicableHanZaiTypes'
    | 'canonicalTargetId'
    | 'coverageCategory'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'houkokuId'
    | 'irreversibleIfNotCollected'
    | 'lastUpdated'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest'
    | 'yokenDescription'
    | 'yokenId';

  export interface Links {
    readonly relatedReports: $SingleLinkAccessor<HigaishaHoukoku>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApplicableHanZaiTypes'
     */
    readonly applicableHanZaiTypes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CoverageCategory'
     */
    readonly coverageCategory: $PropType['string'] | undefined;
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
     *   display name: 'HoukokuId'
     */
    readonly houkokuId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IrreversibleIfNotCollected'
     */
    readonly irreversibleIfNotCollected: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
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
     *   display name: 'YokenDescription'
     */
    readonly yokenDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'YokenId'
     */
    readonly yokenId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HokenSeikyuuYoken, HokenSeikyuuYoken.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HokenSeikyuuYoken.Props = keyof HokenSeikyuuYoken.Props,
  > = $Osdk.Instance<HokenSeikyuuYoken, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HokenSeikyuuYoken.Props = keyof HokenSeikyuuYoken.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HokenSeikyuuYoken extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HokenSeikyuuYoken';
  primaryKeyApiName: 'yokenId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HokenSeikyuuYoken.ObjectSet;
    props: HokenSeikyuuYoken.Props;
    linksType: HokenSeikyuuYoken.Links;
    strictProps: HokenSeikyuuYoken.StrictProps;
    requiredProps: 'yokenId';
    apiName: 'HokenSeikyuuYoken';
    description: 'A documentation requirement for overseas travel insurance claims that must be collected at the incident site.';
    displayName: 'Insurance Claim Requirement';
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
    primaryKeyApiName: 'yokenId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApplicableHanZaiTypes'
       */
      applicableHanZaiTypes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CoverageCategory'
       */
      coverageCategory: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HoukokuId'
       */
      houkokuId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IrreversibleIfNotCollected'
       */
      irreversibleIfNotCollected: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'YokenDescription'
       */
      yokenDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'YokenId'
       */
      yokenId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.HokenSeikyuuYoken';
    status: 'ACTIVE';
    titleProperty: 'yokenId';
    type: 'object';
    visibility: undefined;
  };
}

export const HokenSeikyuuYoken = {
  type: 'object',
  apiName: 'HokenSeikyuuYoken',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'yokenId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HokenSeikyuuYoken',
  },
} satisfies HokenSeikyuuYoken & { internalDoNotUseMetadata: { rid: string } } as HokenSeikyuuYoken;
