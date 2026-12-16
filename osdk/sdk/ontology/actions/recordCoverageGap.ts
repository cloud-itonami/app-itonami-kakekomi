import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCoverageGap {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    absentMeans: {
      displayName: 'AbsentMeans';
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
    coverageId: {
      displayName: 'CoverageId';
      multiplicity: false;
      nullable: false;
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
    iso3166Alpha3: {
      displayName: 'Iso3166Alpha3';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPrimarySource: {
      displayName: 'IsPrimarySource';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    verificationLevel: {
      displayName: 'VerificationLevel';
      multiplicity: false;
      nullable: false;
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
   * Log an explicit coverage gap for a jurisdiction, distinguishing not-yet-collected from not-applicable.
   */
  export interface Params {
    readonly absentMeans: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly coverageId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iso3166Alpha3: ActionParam.PrimitiveType<'string'>;

    readonly isPrimarySource?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationLevel: ActionParam.PrimitiveType<'string'>;

    readonly verifiedDate?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log an explicit coverage gap for a jurisdiction, distinguishing not-yet-collected from not-applicable.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCoverageGap.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCoverageGap.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log an explicit coverage gap for a jurisdiction, distinguishing not-yet-collected from not-applicable.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} absentMeans
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} coverageId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iso3166Alpha3
 * @param {ActionParam.PrimitiveType<"boolean">} [isPrimarySource]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedDate]
 */
export interface recordCoverageGap extends ActionDefinition<recordCoverageGap.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCoverageGap';
    description: 'Log an explicit coverage gap for a jurisdiction, distinguishing not-yet-collected from not-applicable.';
    displayName: 'Record Coverage Gap';
    modifiedEntities: {
      KabariJoukyou: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCoverageGap.ParamsDefinition;
    rid: 'ri.action.record-coverage-gap';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-coverage-gap';

    signatures: recordCoverageGap.Signatures;
  };
  apiName: 'recordCoverageGap';
  type: 'action';
  unsanitizedApiName: 'record-coverage-gap';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCoverageGap: recordCoverageGap = {
  apiName: 'recordCoverageGap',
  type: 'action',
  unsanitizedApiName: 'record-coverage-gap',
  osdkMetadata: $osdkMetadata,
};
