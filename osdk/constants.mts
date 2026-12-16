export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kakekomi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kakekomi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kakekomihigaishahoukoku" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKakekomi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kakekomi Higaisha Houkoku Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for overseas crime victim initial-response corpus: crime-type playbooks, jurisdiction emergency data, consular procedures, insurance claim requirements, and victim reports — designed to never" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kakekomiHigaishaHoukokuToRepositoryAnchor",
    "fromObject": "HigaishaHoukoku",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kakekomiHigaishaHoukokuToCanonicalParent",
    "fromObject": "HigaishaHoukoku",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/kakekomi-higaisha-houkoku-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HigaishaHoukoku": "houkokuId",
  "HanZaiTypePlaybook": "playbookId",
  "RyoujiTetsuzuki": "tetsuzukiId",
  "HokenSeikyuuYoken": "yokenId",
  "KabariJoukyou": "coverageId",
  "HoukokuKaiiki": "kaiikiId"
} as const;
export const ACTION_BINDINGS = {
  "register-higaisha-houkoku": {
    "objectType": "HigaishaHoukoku",
    "primaryKey": "houkokuId"
  },
  "record-coverage-gap": {
    "objectType": "KabariJoukyou",
    "primaryKey": "coverageId"
  },
  "review-hanzai-type-playbook": {
    "objectType": "HanZaiTypePlaybook",
    "primaryKey": "playbookId"
  },
  "update-houkoku-kaiiki-verification": {
    "objectType": "HoukokuKaiiki",
    "primaryKey": "kaiikiId"
  },
  "flag-insurance-requirement-deadline": {
    "objectType": "HokenSeikyuuYoken",
    "primaryKey": "yokenId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
