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
    applicableHanZaiTypes: {
      displayName: 'ApplicableHanZaiTypes';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    coverageCategory: {
      displayName: 'CoverageCategory';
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
    houkokuId: {
      displayName: 'HoukokuId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    irreversibleIfNotCollected: {
      displayName: 'IrreversibleIfNotCollected';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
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
    yokenDescription: {
      displayName: 'YokenDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    yokenId: {
      displayName: 'YokenId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Update the last-updated timestamp and flag whether the requirement has a critical collection deadline.
   */
  export interface Params {
    readonly applicableHanZaiTypes: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly coverageCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly houkokuId?: ActionParam.PrimitiveType<'string'> | null;

    readonly irreversibleIfNotCollected: ActionParam.PrimitiveType<'boolean'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yokenDescription: ActionParam.PrimitiveType<'string'>;

    readonly yokenId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the last-updated timestamp and flag whether the requirement has a critical collection deadline.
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
 * Update the last-updated timestamp and flag whether the requirement has a critical collection deadline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicableHanZaiTypes
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} [coverageCategory]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [houkokuId]
 * @param {ActionParam.PrimitiveType<"boolean">} irreversibleIfNotCollected
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} yokenDescription
 * @param {ActionParam.PrimitiveType<"string">} yokenId
 */
export interface flagInsuranceRequirementDeadline extends ActionDefinition<flagInsuranceRequirementDeadline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagInsuranceRequirementDeadline';
    description: 'Update the last-updated timestamp and flag whether the requirement has a critical collection deadline.';
    displayName: 'Flag Insurance Requirement Deadline';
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
