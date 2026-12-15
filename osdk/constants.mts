export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-949" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-949-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.civicmembershipcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic949" as const;
export const ONTOLOGY_DISPLAY_NAME = "Civic Membership Organization Administrative Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for administrative coordination of civic membership organizations, covering event scheduling, dues logistics, supply coordination, shift proposals, and safety escalations under permanent gove" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/civic-membership-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MembershipOrganization": "entityId",
  "CoordinationEvent": "entityId",
  "DuesLogisticsRecord": "entityId",
  "SupplyCoordinationItem": "entityId",
  "ShiftProposal": "entityId",
  "SafetyEscalation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-coordination-event": {
    "objectType": "CoordinationEvent",
    "primaryKey": "entityId"
  },
  "send-dues-reminder": {
    "objectType": "DuesLogisticsRecord",
    "primaryKey": "entityId"
  },
  "submit-shift-proposal": {
    "objectType": "ShiftProposal",
    "primaryKey": "entityId"
  },
  "escalate-safety-concern": {
    "objectType": "SafetyEscalation",
    "primaryKey": "entityId"
  },
  "request-supply-item": {
    "objectType": "SupplyCoordinationItem",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
