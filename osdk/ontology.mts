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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-949 under ADR-2608130100 and ADR-0093.",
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

export const objMembershipOrganization = defineObject({
  apiName: "MembershipOrganization",
  displayName: "Civic Membership Organization",
  pluralDisplayName: "Civic Membership Organizations",
  description: "A registered civic membership organization (community group, civic association, or similar membership-based body) tracked in the coordination store.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organizationName: str(),
    registrationDate: ts(),
    memberCount: int(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCoordinationEvent = defineObject({
  apiName: "CoordinationEvent",
  displayName: "Coordination Event",
  pluralDisplayName: "Coordination Events",
  description: "An event or meeting scheduled through the administrative coordination actor, covering logistics only.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTitle: str(),
    scheduledDate: ts(),
    venueDescription: str(),
    expectedAttendance: int(),
    logisticsConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDuesLogisticsRecord = defineObject({
  apiName: "DuesLogisticsRecord",
  displayName: "Dues Logistics Record",
  pluralDisplayName: "Dues Logistics Records",
  description: "Administrative tracking record for dues processing logistics — reminders, payment status tracking, and reconciliation only. Never encodes dues amounts or waivers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reminderSent: bool(),
    reminderDate: ts(),
    reconciliationStatus: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyCoordinationItem = defineObject({
  apiName: "SupplyCoordinationItem",
  displayName: "Supply Coordination Item",
  pluralDisplayName: "Supply Coordination Items",
  description: "A non-content consumable supply item tracked for coordination purposes (e.g., meeting supplies, venue materials).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemName: str(),
    quantityNeeded: int(),
    procurementStatus: str(),
    requestDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShiftProposal = defineObject({
  apiName: "ShiftProposal",
  displayName: "Staff Shift Proposal",
  pluralDisplayName: "Staff Shift Proposals",
  description: "A non-binding proposal for staff shift scheduling. Proposals are advisory only and never auto-committed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedDate: ts(),
    shiftStart: str(),
    shiftEnd: str(),
    proposalStatus: str(),
    submittedBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyEscalation = defineObject({
  apiName: "SafetyEscalation",
  displayName: "Safety and Conduct Escalation",
  pluralDisplayName: "Safety and Conduct Escalations",
  description: "An escalation record for safety or conduct concerns that must be routed to human review. Never auto-resolved.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernDescription: str(),
    reportedDate: ts(),
    escalationLevel: str(),
    humanReviewed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrganizationEvents = defineLink({
  apiName: "organizationEvents",
  one: {
    object: objMembershipOrganization,
    metadata: {
      apiName: "events",
      displayName: "events",
      pluralDisplayName: "events",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCoordinationEvent,
    metadata: {
      apiName: "organization",
      displayName: "organization",
      pluralDisplayName: "organization",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrganizationDuesRecords = defineLink({
  apiName: "organizationDuesRecords",
  one: {
    object: objMembershipOrganization,
    metadata: {
      apiName: "duesRecords",
      displayName: "duesRecords",
      pluralDisplayName: "duesRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDuesLogisticsRecord,
    metadata: {
      apiName: "organization",
      displayName: "organization",
      pluralDisplayName: "organization",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEventSupplyItems = defineLink({
  apiName: "eventSupplyItems",
  one: {
    object: objCoordinationEvent,
    metadata: {
      apiName: "supplyItems",
      displayName: "supplyItems",
      pluralDisplayName: "supplyItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyCoordinationItem,
    metadata: {
      apiName: "event",
      displayName: "event",
      pluralDisplayName: "event",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrganizationShiftProposals = defineLink({
  apiName: "organizationShiftProposals",
  one: {
    object: objMembershipOrganization,
    metadata: {
      apiName: "shiftProposals",
      displayName: "shiftProposals",
      pluralDisplayName: "shiftProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objShiftProposal,
    metadata: {
      apiName: "organization",
      displayName: "organization",
      pluralDisplayName: "organization",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEventSafetyEscalations = defineLink({
  apiName: "eventSafetyEscalations",
  one: {
    object: objCoordinationEvent,
    metadata: {
      apiName: "safetyEscalations",
      displayName: "safetyEscalations",
      pluralDisplayName: "safetyEscalations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyEscalation,
    metadata: {
      apiName: "event",
      displayName: "event",
      pluralDisplayName: "event",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionScheduleCoordinationEvent = defineCreateObjectAction({
  objectType: objCoordinationEvent,
  apiName: "schedule-coordination-event",
  displayName: "Schedule Coordination Event",
  description: "Creates a new event or meeting scheduling record for a civic membership organization, subject to governor member/record verification and scope exclusion checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTitle: reqStr(),
    scheduledDate: reqTs(),
    venueDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSendDuesReminder = defineCreateObjectAction({
  objectType: objDuesLogisticsRecord,
  apiName: "send-dues-reminder",
  displayName: "Send Dues Reminder",
  description: "Marks a dues logistics record as having a reminder sent. Proposes only — does not alter financial amounts or waivers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reminderSent: reqBool(),
    reminderDate: reqTs(),
    reconciliationStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitShiftProposal = defineCreateObjectAction({
  objectType: objShiftProposal,
  apiName: "submit-shift-proposal",
  displayName: "Submit Shift Proposal",
  description: "Submits a non-binding staff shift scheduling proposal. All proposals are subject to the three permanent governor hard checks and are never auto-committed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedDate: reqTs(),
    shiftStart: reqStr(),
    shiftEnd: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyEscalation,
  apiName: "escalate-safety-concern",
  displayName: "Escalate Safety Concern",
  description: "Creates a safety or conduct escalation record that is permanently routed to human review. Cannot be auto-resolved by the actor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernDescription: reqStr(),
    reportedDate: reqTs(),
    escalationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRequestSupplyItem = defineCreateObjectAction({
  objectType: objSupplyCoordinationItem,
  apiName: "request-supply-item",
  displayName: "Request Supply Item",
  description: "Creates a non-content consumable supply coordination request linked to an event, with procurement status tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemName: reqStr(),
    quantityNeeded: reqInt(),
    procurementStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
