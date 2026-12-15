import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateHoukokuKaiikiVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    emergencyNumber: {
      displayName: 'EmergencyNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    iso3166Alpha3: {
      displayName: 'Iso3166Alpha3';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    localReportName: {
      displayName: 'LocalReportName';
      multiplicity: false;
      nullable: false;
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
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    verifiedDate: {
      displayName: 'VerifiedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Update the verification status and date for a jurisdiction emergency record.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emergencyNumber: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Alpha3: ActionParam.PrimitiveType<'string'>;

    readonly localReportName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly verifiedDate?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the verification status and date for a jurisdiction emergency record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateHoukokuKaiikiVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateHoukokuKaiikiVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the verification status and date for a jurisdiction emergency record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} emergencyNumber
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3166Alpha3
 * @param {ActionParam.PrimitiveType<"string">} localReportName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedDate]
 */
export interface updateHoukokuKaiikiVerification extends ActionDefinition<updateHoukokuKaiikiVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateHoukokuKaiikiVerification';
    description: 'Update the verification status and date for a jurisdiction emergency record.';
    displayName: 'Update Jurisdiction Verification';
    modifiedEntities: {
      HoukokuKaiiki: {
        created: true;
        modified: false;
      };
    };
    parameters: updateHoukokuKaiikiVerification.ParamsDefinition;
    rid: 'ri.action.update-houkoku-kaiiki-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-houkoku-kaiiki-verification';

    signatures: updateHoukokuKaiikiVerification.Signatures;
  };
  apiName: 'updateHoukokuKaiikiVerification';
  type: 'action';
  unsanitizedApiName: 'update-houkoku-kaiiki-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateHoukokuKaiikiVerification: updateHoukokuKaiikiVerification = {
  apiName: 'updateHoukokuKaiikiVerification',
  type: 'action',
  unsanitizedApiName: 'update-houkoku-kaiiki-verification',
  osdkMetadata: $osdkMetadata,
};
