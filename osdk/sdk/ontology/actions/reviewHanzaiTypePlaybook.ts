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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crimeTypeName: {
      displayName: 'CrimeTypeName';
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
    initialSteps: {
      displayName: 'InitialSteps';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    urgencyLevel: {
      displayName: 'UrgencyLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark a crime type playbook as reviewed and update its last-updated timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crimeTypeName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly initialSteps: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly urgencyLevel: ActionParam.PrimitiveType<'integer'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a crime type playbook as reviewed and update its last-updated timestamp.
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
 * Mark a crime type playbook as reviewed and update its last-updated timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} crimeTypeName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} initialSteps
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"integer">} urgencyLevel
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviewHanzaiTypePlaybook extends ActionDefinition<reviewHanzaiTypePlaybook.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviewHanzaiTypePlaybook';
    description: 'Mark a crime type playbook as reviewed and update its last-updated timestamp.';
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
