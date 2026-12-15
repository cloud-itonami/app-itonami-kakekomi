import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagInsuranceRequirementDeadline {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadlineDays: {
      displayName: 'DeadlineDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    mustObtainLocally: {
      displayName: 'MustObtainLocally';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    requirementName: {
      displayName: 'RequirementName';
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
  };

  /**
   * Mark an insurance claim requirement with its deadline proximity for downstream alerting.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadlineDays: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mustObtainLocally: ActionParam.PrimitiveType<'boolean'>;

    readonly requirementName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationStatus?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark an insurance claim requirement with its deadline proximity for downstream alerting.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagInsuranceRequirementDeadline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagInsuranceRequirementDeadline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark an insurance claim requirement with its deadline proximity for downstream alerting.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} deadlineDays
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} mustObtainLocally
 * @param {ActionParam.PrimitiveType<"string">} requirementName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationStatus]
 */
export interface flagInsuranceRequirementDeadline extends ActionDefinition<flagInsuranceRequirementDeadline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagInsuranceRequirementDeadline';
    description: 'Mark an insurance claim requirement with its deadline proximity for downstream alerting.';
    displayName: 'Flag Insurance Deadline';
    modifiedEntities: {
      HokenSeikyuuYoken: {
        created: true;
        modified: false;
      };
    };
    parameters: flagInsuranceRequirementDeadline.ParamsDefinition;
    rid: 'ri.action.flag-insurance-requirement-deadline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-insurance-requirement-deadline';

    signatures: flagInsuranceRequirementDeadline.Signatures;
  };
  apiName: 'flagInsuranceRequirementDeadline';
  type: 'action';
  unsanitizedApiName: 'flag-insurance-requirement-deadline';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagInsuranceRequirementDeadline: flagInsuranceRequirementDeadline = {
  apiName: 'flagInsuranceRequirementDeadline',
  type: 'action',
  unsanitizedApiName: 'flag-insurance-requirement-deadline',
  osdkMetadata: $osdkMetadata,
};
