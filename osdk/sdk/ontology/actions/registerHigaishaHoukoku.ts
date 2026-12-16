import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerHigaishaHoukoku {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    coverageId: {
      displayName: 'CoverageId';
      multiplicity: false;
      nullable: true;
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
    hanZaiTypeCode: {
      displayName: 'HanZaiTypeCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hokenSeikyuuRequired: {
      displayName: 'HokenSeikyuuRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    houkokuId: {
      displayName: 'HoukokuId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    houkokuTimestamp: {
      displayName: 'HoukokuTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    iso3166Alpha3: {
      displayName: 'Iso3166Alpha3';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kaiikiVerificationStatus: {
      displayName: 'KaiikiVerificationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    ryoujiTetsuzukiStarted: {
      displayName: 'RyoujiTetsuzukiStarted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Create a new victim report record linking jurisdiction, crime type playbook, and insurance requirements.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly coverageId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hanZaiTypeCode: ActionParam.PrimitiveType<'string'>;

    readonly hokenSeikyuuRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly houkokuId: ActionParam.PrimitiveType<'string'>;

    readonly houkokuTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly iso3166Alpha3: ActionParam.PrimitiveType<'string'>;

    readonly kaiikiVerificationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly ryoujiTetsuzukiStarted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new victim report record linking jurisdiction, crime type playbook, and insurance requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerHigaishaHoukoku.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerHigaishaHoukoku.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new victim report record linking jurisdiction, crime type playbook, and insurance requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [coverageId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hanZaiTypeCode
 * @param {ActionParam.PrimitiveType<"boolean">} [hokenSeikyuuRequired]
 * @param {ActionParam.PrimitiveType<"string">} houkokuId
 * @param {ActionParam.PrimitiveType<"timestamp">} houkokuTimestamp
 * @param {ActionParam.PrimitiveType<"string">} iso3166Alpha3
 * @param {ActionParam.PrimitiveType<"string">} [kaiikiVerificationStatus]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [ryoujiTetsuzukiStarted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerHigaishaHoukoku extends ActionDefinition<registerHigaishaHoukoku.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerHigaishaHoukoku';
    description: 'Create a new victim report record linking jurisdiction, crime type playbook, and insurance requirements.';
    displayName: 'Register Victim Report';
    modifiedEntities: {
      HigaishaHoukoku: {
        created: true;
        modified: false;
      };
    };
    parameters: registerHigaishaHoukoku.ParamsDefinition;
    rid: 'ri.action.register-higaisha-houkoku';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-higaisha-houkoku';

    signatures: registerHigaishaHoukoku.Signatures;
  };
  apiName: 'registerHigaishaHoukoku';
  type: 'action';
  unsanitizedApiName: 'register-higaisha-houkoku';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerHigaishaHoukoku: registerHigaishaHoukoku = {
  apiName: 'registerHigaishaHoukoku',
  type: 'action',
  unsanitizedApiName: 'register-higaisha-houkoku',
  osdkMetadata: $osdkMetadata,
};
