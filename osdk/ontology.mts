import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kakekomi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHigaishaHoukoku = defineObject({
  apiName: "HigaishaHoukoku",
  displayName: "Victim Report",
  pluralDisplayName: "Victim Reports",
  description: "A record of a crime victim's initial report, linking jurisdiction, crime type, and consular needs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3166Alpha3: str(),
    crimeTypeCode: str(),
    reportTimestamp: ts(),
    hasConsularNeed: bool(),
    insuranceClaimFiled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHanZaiTypePlaybook = defineObject({
  apiName: "HanZaiTypePlaybook",
  displayName: "Crime Type Playbook",
  pluralDisplayName: "Crime Type Playbooks",
  description: "Initial-response steps for a specific crime type, independent of jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crimeTypeName: str(),
    initialSteps: str(),
    urgencyLevel: int(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHoukokuKaiiki = defineObject({
  apiName: "HoukokuKaiiki",
  displayName: "Jurisdiction Emergency Record",
  pluralDisplayName: "Jurisdiction Emergency Records",
  description: "Emergency numbers and local names for victim reports per jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3166Alpha3: str(),
    emergencyNumber: str(),
    localReportName: str(),
    verificationStatus: str(),
    verifiedDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRyoujiTetsuzuki = defineObject({
  apiName: "RyoujiTetsuzuki",
  displayName: "Consular Procedure",
  pluralDisplayName: "Consular Procedures",
  description: "Japanese consular procedures for nationals abroad, such as passport loss or travel documents.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procedureName: str(),
    requiredDocuments: str(),
    estimatedDuration: int(),
    verificationStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHokenSeikyuuYoken = defineObject({
  apiName: "HokenSeikyuuYoken",
  displayName: "Insurance Claim Requirement",
  pluralDisplayName: "Insurance Claim Requirements",
  description: "Overseas travel insurance claim requirements that must be met locally before filing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requirementName: str(),
    mustObtainLocally: bool(),
    deadlineDays: int(),
    verificationStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKabariJoukyou = defineObject({
  apiName: "KabariJoukyou",
  displayName: "Coverage Status",
  pluralDisplayName: "Coverage Statuses",
  description: "Explicit record of jurisdiction coverage status, distinguishing absent from not-yet-collected.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3166Alpha3: str(),
    coverageState: str(),
    totalJurisdictions: int(),
    coveredCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHigaishaHoukokuHasPlaybook = defineLink({
  apiName: "higaishaHoukokuHasPlaybook",
  one: {
    object: objHigaishaHoukoku,
    metadata: {
      apiName: "playbooks",
      displayName: "playbooks",
      pluralDisplayName: "playbooks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHanZaiTypePlaybook,
    metadata: {
      apiName: "victimReports",
      displayName: "victimReports",
      pluralDisplayName: "victimReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHigaishaHoukokuInJurisdiction = defineLink({
  apiName: "higaishaHoukokuInJurisdiction",
  one: {
    object: objHigaishaHoukoku,
    metadata: {
      apiName: "jurisdictions",
      displayName: "jurisdictions",
      pluralDisplayName: "jurisdictions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHoukokuKaiiki,
    metadata: {
      apiName: "victimReports",
      displayName: "victimReports",
      pluralDisplayName: "victimReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHigaishaHoukokuNeedsConsular = defineLink({
  apiName: "higaishaHoukokuNeedsConsular",
  one: {
    object: objHigaishaHoukoku,
    metadata: {
      apiName: "consularProcedures",
      displayName: "consularProcedures",
      pluralDisplayName: "consularProcedures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRyoujiTetsuzuki,
    metadata: {
      apiName: "victimReports",
      displayName: "victimReports",
      pluralDisplayName: "victimReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHigaishaHoukokuRequiresInsurance = defineLink({
  apiName: "higaishaHoukokuRequiresInsurance",
  one: {
    object: objHigaishaHoukoku,
    metadata: {
      apiName: "insuranceRequirements",
      displayName: "insuranceRequirements",
      pluralDisplayName: "insuranceRequirements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHokenSeikyuuYoken,
    metadata: {
      apiName: "victimReports",
      displayName: "victimReports",
      pluralDisplayName: "victimReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHokenSeikyuuYokenInJurisdiction = defineLink({
  apiName: "hokenSeikyuuYokenInJurisdiction",
  one: {
    object: objHokenSeikyuuYoken,
    metadata: {
      apiName: "jurisdictions",
      displayName: "jurisdictions",
      pluralDisplayName: "jurisdictions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHoukokuKaiiki,
    metadata: {
      apiName: "insuranceRequirements",
      displayName: "insuranceRequirements",
      pluralDisplayName: "insuranceRequirements",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterHigaishaHoukoku = defineCreateObjectAction({
  objectType: objHigaishaHoukoku,
  apiName: "register-higaisha-houkoku",
  displayName: "Register Victim Report",
  description: "Create a new victim report record linking jurisdiction, crime type, and consular/insurance needs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3166Alpha3: reqStr(),
    crimeTypeCode: reqStr(),
    reportTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateHoukokuKaiikiVerification = defineCreateObjectAction({
  objectType: objHoukokuKaiiki,
  apiName: "update-houkoku-kaiiki-verification",
  displayName: "Update Jurisdiction Verification",
  description: "Update the verification status and date for a jurisdiction emergency record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3166Alpha3: reqStr(),
    emergencyNumber: reqStr(),
    localReportName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagInsuranceRequirementDeadline = defineCreateObjectAction({
  objectType: objHokenSeikyuuYoken,
  apiName: "flag-insurance-requirement-deadline",
  displayName: "Flag Insurance Deadline",
  description: "Mark an insurance claim requirement with its deadline proximity for downstream alerting.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requirementName: reqStr(),
    mustObtainLocally: reqBool(),
    deadlineDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCoverageGap = defineCreateObjectAction({
  objectType: objKabariJoukyou,
  apiName: "record-coverage-gap",
  displayName: "Record Coverage Gap",
  description: "Log a jurisdiction as not-yet-collected to prevent downstream systems from treating absence as non-applicability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3166Alpha3: reqStr(),
    coverageState: reqStr(),
    totalJurisdictions: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviewHanzaiTypePlaybook = defineCreateObjectAction({
  objectType: objHanZaiTypePlaybook,
  apiName: "review-hanzai-type-playbook",
  displayName: "Review Crime Type Playbook",
  description: "Mark a crime type playbook as reviewed and update its last-updated timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crimeTypeName: reqStr(),
    initialSteps: reqStr(),
    urgencyLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
