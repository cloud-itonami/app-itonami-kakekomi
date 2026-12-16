import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reviewHanzaiTypePlaybook {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    evidencePreservationRequired: {
      displayName: 'EvidencePreservationRequired';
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
    hanZaiTypeName: {
      displayName: 'HanZaiTypeName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    houkokuId: {
      displayName: 'HoukokuId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    initialResponseSteps: {
      displayName: 'InitialResponseSteps';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastReviewed: {
      displayName: 'LastReviewed';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    playbookId: {
      displayName: 'PlaybookId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    reviewStatus: {
      displayName: 'ReviewStatus';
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
  };

  /**
   * Update the review status and timestamp of a crime type playbook after editorial review.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidencePreservationRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hanZaiTypeName: ActionParam.PrimitiveType<'string'>;

    readonly houkokuId?: ActionParam.PrimitiveType<'string'> | null;

    readonly initialResponseSteps: ActionParam.PrimitiveType<'string'>;

    readonly lastReviewed?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly playbookId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly reviewStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the review status and timestamp of a crime type playbook after editorial review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reviewHanzaiTypePlaybook.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reviewHanzaiTypePlaybook.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the review status and timestamp of a crime type playbook after editorial review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} evidencePreservationRequired
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hanZaiTypeName
 * @param {ActionParam.PrimitiveType<"string">} [houkokuId]
 * @param {ActionParam.PrimitiveType<"string">} initialResponseSteps
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewed]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} playbookId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [reviewStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviewHanzaiTypePlaybook extends ActionDefinition<reviewHanzaiTypePlaybook.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviewHanzaiTypePlaybook';
    description: 'Update the review status and timestamp of a crime type playbook after editorial review.';
    displayName: 'Review Crime Type Playbook';
    modifiedEntities: {
      HanZaiTypePlaybook: {
        created: true;
        modified: false;
      };
    };
    parameters: reviewHanzaiTypePlaybook.ParamsDefinition;
    rid: 'ri.action.review-hanzai-type-playbook';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'review-hanzai-type-playbook';

    signatures: reviewHanzaiTypePlaybook.Signatures;
  };
  apiName: 'reviewHanzaiTypePlaybook';
  type: 'action';
  unsanitizedApiName: 'review-hanzai-type-playbook';
  osdkMetadata: typeof $osdkMetadata;
}

export const reviewHanzaiTypePlaybook: reviewHanzaiTypePlaybook = {
  apiName: 'reviewHanzaiTypePlaybook',
  type: 'action',
  unsanitizedApiName: 'review-hanzai-type-playbook',
  osdkMetadata: $osdkMetadata,
};
