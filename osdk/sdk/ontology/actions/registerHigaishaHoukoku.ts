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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crimeTypeCode: {
      displayName: 'CrimeTypeCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    hasConsularNeed: {
      displayName: 'HasConsularNeed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    insuranceClaimFiled: {
      displayName: 'InsuranceClaimFiled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    iso3166Alpha3: {
      displayName: 'Iso3166Alpha3';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reportTimestamp: {
      displayName: 'ReportTimestamp';
      multiplicity: false;
      nullable: false;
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
   * Create a new victim report record linking jurisdiction, crime type, and consular/insurance needs.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crimeTypeCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasConsularNeed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly insuranceClaimFiled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iso3166Alpha3: ActionParam.PrimitiveType<'string'>;

    readonly reportTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new victim report record linking jurisdiction, crime type, and consular/insurance needs.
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
 * Create a new victim report record linking jurisdiction, crime type, and consular/insurance needs.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crimeTypeCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasConsularNeed]
 * @param {ActionParam.PrimitiveType<"boolean">} [insuranceClaimFiled]
 * @param {ActionParam.PrimitiveType<"string">} iso3166Alpha3
 * @param {ActionParam.PrimitiveType<"timestamp">} reportTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerHigaishaHoukoku extends ActionDefinition<registerHigaishaHoukoku.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerHigaishaHoukoku';
    description: 'Create a new victim report record linking jurisdiction, crime type, and consular/insurance needs.';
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
