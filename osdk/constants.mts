export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kakekomi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kakekomi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kakekomikaigaihigaisha" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKakekomi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kakekomi Overseas Victim Corpus" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the initial-response corpus of overseas crime victims, covering crime-type playbooks, jurisdiction emergency data, consular procedures, insurance claims, and coverage status." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kakekomi-kaigai-higaisha-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HigaishaHoukoku": "entityId",
  "HanZaiTypePlaybook": "entityId",
  "HoukokuKaiiki": "entityId",
  "RyoujiTetsuzuki": "entityId",
  "HokenSeikyuuYoken": "entityId",
  "KabariJoukyou": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-higaisha-houkoku": {
    "objectType": "HigaishaHoukoku",
    "primaryKey": "entityId"
  },
  "update-houkoku-kaiiki-verification": {
    "objectType": "HoukokuKaiiki",
    "primaryKey": "entityId"
  },
  "flag-insurance-requirement-deadline": {
    "objectType": "HokenSeikyuuYoken",
    "primaryKey": "entityId"
  },
  "record-coverage-gap": {
    "objectType": "KabariJoukyou",
    "primaryKey": "entityId"
  },
  "review-hanzai-type-playbook": {
    "objectType": "HanZaiTypePlaybook",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
