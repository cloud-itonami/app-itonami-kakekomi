import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHigaishaHoukoku = defineObject({
  apiName: "HigaishaHoukoku",
  displayName: "Victim Report",
  pluralDisplayName: "Victim Reports",
  description: "A record of a traveler's overseas crime victim report, linking jurisdiction, crime type, and insurance claim status.",
  primaryKeyPropertyApiName: "houkokuId",
  titlePropertyApiName: "houkokuId",
  implementsInterfaces: interfaceMapping,
  properties: {
    houkokuId: str(),
    houkokuTimestamp: ts(),
    iso3166Alpha3: str(),
    hanZaiTypeCode: str(),
    hokenSeikyuuRequired: bool(),
    kaiikiVerificationStatus: str(),
    ryoujiTetsuzukiStarted: bool(),
    coverageId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHanZaiTypePlaybook = defineObject({
  apiName: "HanZaiTypePlaybook",
  displayName: "Crime Type Playbook",
  pluralDisplayName: "Crime Type Playbooks",
  description: "Initial-response procedure for a specific crime type, independent of jurisdiction.",
  primaryKeyPropertyApiName: "playbookId",
  titlePropertyApiName: "playbookId",
  implementsInterfaces: interfaceMapping,
  properties: {
    playbookId: str(),
    hanZaiTypeName: str(),
    initialResponseSteps: str(),
    evidencePreservationRequired: bool(),
    lastReviewed: ts(),
    reviewStatus: str(),
    houkokuId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRyoujiTetsuzuki = defineObject({
  apiName: "RyoujiTetsuzuki",
  displayName: "Consular Procedure",
  pluralDisplayName: "Consular Procedures",
  description: "A Japanese consular procedure available to travelers abroad (passport loss, travel document for return, etc.).",
  primaryKeyPropertyApiName: "tetsuzukiId",
  titlePropertyApiName: "tetsuzukiId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tetsuzukiId: str(),
    tetsuzukiName: str(),
    requiredDocuments: str(),
    estimatedProcessingDays: int(),
    consularOfficeRequired: bool(),
    lastVerified: ts(),
    houkokuId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHokenSeikyuuYoken = defineObject({
  apiName: "HokenSeikyuuYoken",
  displayName: "Insurance Claim Requirement",
  pluralDisplayName: "Insurance Claim Requirements",
  description: "A documentation requirement for overseas travel insurance claims that must be collected at the incident site.",
  primaryKeyPropertyApiName: "yokenId",
  titlePropertyApiName: "yokenId",
  implementsInterfaces: interfaceMapping,
  properties: {
    yokenId: str(),
    yokenDescription: str(),
    irreversibleIfNotCollected: bool(),
    applicableHanZaiTypes: str(),
    coverageCategory: str(),
    lastUpdated: ts(),
    houkokuId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKabariJoukyou = defineObject({
  apiName: "KabariJoukyou",
  displayName: "Coverage Status",
  pluralDisplayName: "Coverage Statuses",
  description: "Explicit record of coverage status for a jurisdiction or data dimension, distinguishing 'not applicable' from 'not yet collected'.",
  primaryKeyPropertyApiName: "coverageId",
  titlePropertyApiName: "coverageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    coverageId: str(),
    iso3166Alpha3: str(),
    absentMeans: str(),
    verificationLevel: str(),
    verifiedDate: ts(),
    isPrimarySource: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHoukokuKaiiki = defineObject({
  apiName: "HoukokuKaiiki",
  displayName: "Report Acknowledgment",
  pluralDisplayName: "Report Acknowledgments",
  description: "Acknowledgment record for a filed victim report, tracking verification and follow-up status.",
  primaryKeyPropertyApiName: "kaiikiId",
  titlePropertyApiName: "kaiikiId",
  implementsInterfaces: interfaceMapping,
  properties: {
    kaiikiId: str(),
    houkokuId: str(),
    acknowledgmentTimestamp: ts(),
    verificationComplete: bool(),
    followUpRequired: bool(),
    notes: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHoukokuHasPlaybook = defineLink({
  apiName: "houkokuHasPlaybook",
  one: {
    object: objHigaishaHoukoku,
    metadata: {
      apiName: "playbook",
      displayName: "playbook",
      pluralDisplayName: "playbook",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHanZaiTypePlaybook,
    metadata: {
      apiName: "relatedReports",
      displayName: "relatedReports",
      pluralDisplayName: "relatedReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "houkokuId",
});

export const linkHoukokuHasTetsuzuki = defineLink({
  apiName: "houkokuHasTetsuzuki",
  one: {
    object: objHigaishaHoukoku,
    metadata: {
      apiName: "tetsuzuki",
      displayName: "tetsuzuki",
      pluralDisplayName: "tetsuzuki",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRyoujiTetsuzuki,
    metadata: {
      apiName: "relatedReports",
      displayName: "relatedReports",
      pluralDisplayName: "relatedReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "houkokuId",
});

export const linkHoukokuHasYoken = defineLink({
  apiName: "houkokuHasYoken",
  one: {
    object: objHigaishaHoukoku,
    metadata: {
      apiName: "yoken",
      displayName: "yoken",
      pluralDisplayName: "yoken",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHokenSeikyuuYoken,
    metadata: {
      apiName: "relatedReports",
      displayName: "relatedReports",
      pluralDisplayName: "relatedReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "houkokuId",
});

export const linkJurisdictionHasCoverage = defineLink({
  apiName: "jurisdictionHasCoverage",
  one: {
    object: objKabariJoukyou,
    metadata: {
      apiName: "coverageRecord",
      displayName: "coverageRecord",
      pluralDisplayName: "coverageRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHigaishaHoukoku,
    metadata: {
      apiName: "reportsInJurisdiction",
      displayName: "reportsInJurisdiction",
      pluralDisplayName: "reportsInJurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "coverageId",
});

export const linkHoukokuHasKaiiki = defineLink({
  apiName: "houkokuHasKaiiki",
  one: {
    object: objHigaishaHoukoku,
    metadata: {
      apiName: "kaiiki",
      displayName: "kaiiki",
      pluralDisplayName: "kaiiki",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHoukokuKaiiki,
    metadata: {
      apiName: "relatedReports",
      displayName: "relatedReports",
      pluralDisplayName: "relatedReports",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "houkokuId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kakekomiHigaishaHoukokuToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kakekomiHigaishaHoukokuGovernedRecords",
      displayName: "kakekomiHigaishaHoukokuGovernedRecords",
      pluralDisplayName: "kakekomiHigaishaHoukokuGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHigaishaHoukoku,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kakekomiHigaishaHoukokuToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kakekomiHigaishaHoukokuDomainItems",
      displayName: "kakekomiHigaishaHoukokuDomainItems",
      pluralDisplayName: "kakekomiHigaishaHoukokuDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHigaishaHoukoku,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterHigaishaHoukoku = defineCreateObjectAction({
  objectType: objHigaishaHoukoku,
  apiName: "register-higaisha-houkoku",
  displayName: "Register Victim Report",
  description: "Create a new victim report record linking jurisdiction, crime type playbook, and insurance requirements.",
  status: "active",
  parameterConfiguration: {
    houkokuId: reqStr(),
    houkokuTimestamp: reqTs(),
    iso3166Alpha3: reqStr(),
    hanZaiTypeCode: reqStr(),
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
  description: "Log an explicit coverage gap for a jurisdiction, distinguishing not-yet-collected from not-applicable.",
  status: "active",
  parameterConfiguration: {
    coverageId: reqStr(),
    iso3166Alpha3: reqStr(),
    absentMeans: reqStr(),
    verificationLevel: reqStr(),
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
  description: "Update the review status and timestamp of a crime type playbook after editorial review.",
  status: "active",
  parameterConfiguration: {
    playbookId: reqStr(),
    hanZaiTypeName: reqStr(),
    initialResponseSteps: reqStr(),
    evidencePreservationRequired: reqBool(),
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
  displayName: "Update Report Acknowledgment Verification",
  description: "Mark a report acknowledgment as verified or flag it for follow-up.",
  status: "active",
  parameterConfiguration: {
    kaiikiId: reqStr(),
    houkokuId: reqStr(),
    acknowledgmentTimestamp: reqTs(),
    verificationComplete: reqBool(),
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
  displayName: "Flag Insurance Requirement Deadline",
  description: "Update the last-updated timestamp and flag whether the requirement has a critical collection deadline.",
  status: "active",
  parameterConfiguration: {
    yokenId: reqStr(),
    yokenDescription: reqStr(),
    irreversibleIfNotCollected: reqBool(),
    applicableHanZaiTypes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
