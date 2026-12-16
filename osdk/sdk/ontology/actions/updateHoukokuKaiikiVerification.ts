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
    acknowledgmentTimestamp: {
      displayName: 'AcknowledgmentTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    followUpRequired: {
      displayName: 'FollowUpRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    houkokuId: {
      displayName: 'HoukokuId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    kaiikiId: {
      displayName: 'KaiikiId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    notes: {
      displayName: 'Notes';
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
    verificationComplete: {
      displayName: 'VerificationComplete';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
  };

  /**
   * Mark a report acknowledgment as verified or flag it for follow-up.
   */
  export interface Params {
    readonly acknowledgmentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly followUpRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly houkokuId: ActionParam.PrimitiveType<'string'>;

    readonly kaiikiId: ActionParam.PrimitiveType<'string'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationComplete: ActionParam.PrimitiveType<'boolean'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a report acknowledgment as verified or flag it for follow-up.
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
 * Mark a report acknowledgment as verified or flag it for follow-up.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} acknowledgmentTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [followUpRequired]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} houkokuId
 * @param {ActionParam.PrimitiveType<"string">} kaiikiId
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} verificationComplete
 */
export interface updateHoukokuKaiikiVerification extends ActionDefinition<updateHoukokuKaiikiVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateHoukokuKaiikiVerification';
    description: 'Mark a report acknowledgment as verified or flag it for follow-up.';
    displayName: 'Update Report Acknowledgment Verification';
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
