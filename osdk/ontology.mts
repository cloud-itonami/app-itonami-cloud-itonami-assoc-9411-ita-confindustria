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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-9411-ita-confindustria under ADR-2608130100 and ADR-0093.",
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

export const objIndustryRule = defineObject({
  apiName: "IndustryRule",
  displayName: "Industry Rule",
  pluralDisplayName: "Industry Rules",
  description: "A self-regulatory rule or code of conduct published by Confindustria governing member conduct in a specific industry sector.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isEnforced: bool(),
    classificationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberOrganization = defineObject({
  apiName: "MemberOrganization",
  displayName: "Member Organization",
  pluralDisplayName: "Member Organizations",
  description: "An industrial or professional organization that holds membership in Confindustria.",
  primaryKeyPropertyApiName: "memberId",
  titlePropertyApiName: "memberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    memberId: str(),
    organizationName: str(),
    membershipTier: str(),
    joinDate: ts(),
    annualRevenueEur: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceEvent = defineObject({
  apiName: "ComplianceEvent",
  displayName: "Compliance Event",
  pluralDisplayName: "Compliance Events",
  description: "A recorded instance of a member organization's compliance or non-compliance with an industry rule.",
  primaryKeyPropertyApiName: "eventId",
  titlePropertyApiName: "eventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eventId: str(),
    eventDate: ts(),
    eventDescription: str(),
    severityLevel: int(),
    isResolved: bool(),
    resolutionDate: ts(),
    memberId: str(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable, append-only record in the audit ledger documenting changes to rules, memberships, or compliance events.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actorId: str(),
    changeTimestamp: ts(),
    changeType: str(),
    previousStateHash: str(),
    newStateHash: str(),
    eventId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSectorClassification = defineObject({
  apiName: "SectorClassification",
  displayName: "Sector Classification",
  pluralDisplayName: "Sector Classifications",
  description: "An ISIC-aligned sector classification used to categorize industry rules and member organizations.",
  primaryKeyPropertyApiName: "classificationId",
  titlePropertyApiName: "classificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    classificationId: str(),
    isicCode: str(),
    sectorName: str(),
    parentClassificationId: str(),
    orderInHierarchy: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryTransparencyRecord = defineObject({
  apiName: "RegulatoryTransparencyRecord",
  displayName: "Regulatory Transparency Record",
  pluralDisplayName: "Regulatory Transparency Records",
  description: "A published record documenting the public disclosure status of a rule or compliance event for transparency purposes.",
  primaryKeyPropertyApiName: "transparencyId",
  titlePropertyApiName: "transparencyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    transparencyId: str(),
    publicationDate: ts(),
    disclosureLevel: str(),
    accessUrl: str(),
    viewCount: int(),
    isPubliclyAccessible: bool(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberOrganizationComplianceEvents = defineLink({
  apiName: "memberOrganizationComplianceEvents",
  one: {
    object: objMemberOrganization,
    metadata: {
      apiName: "complianceEvents",
      displayName: "complianceEvents",
      pluralDisplayName: "complianceEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceEvent,
    metadata: {
      apiName: "memberOrganization",
      displayName: "memberOrganization",
      pluralDisplayName: "memberOrganization",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkIndustryRuleComplianceEvents = defineLink({
  apiName: "industryRuleComplianceEvents",
  one: {
    object: objIndustryRule,
    metadata: {
      apiName: "complianceEvents",
      displayName: "complianceEvents",
      pluralDisplayName: "complianceEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceEvent,
    metadata: {
      apiName: "industryRule",
      displayName: "industryRule",
      pluralDisplayName: "industryRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkSectorClassificationsIndustryRules = defineLink({
  apiName: "sectorClassificationsIndustryRules",
  one: {
    object: objSectorClassification,
    metadata: {
      apiName: "industryRules",
      displayName: "industryRules",
      pluralDisplayName: "industryRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "sectorClassification",
      displayName: "sectorClassification",
      pluralDisplayName: "sectorClassification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "classificationId",
});

export const linkAuditLedgerEntriesForComplianceEvent = defineLink({
  apiName: "auditLedgerEntriesForComplianceEvent",
  one: {
    object: objComplianceEvent,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "complianceEvent",
      displayName: "complianceEvent",
      pluralDisplayName: "complianceEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "eventId",
});

export const linkRegulatoryTransparencyRecordsForIndustryRule = defineLink({
  apiName: "regulatoryTransparencyRecordsForIndustryRule",
  one: {
    object: objIndustryRule,
    metadata: {
      apiName: "regulatoryTransparencyRecords",
      displayName: "regulatoryTransparencyRecords",
      pluralDisplayName: "regulatoryTransparencyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryTransparencyRecord,
    metadata: {
      apiName: "industryRule",
      displayName: "industryRule",
      pluralDisplayName: "industryRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const actionPublishIndustryRule = defineCreateObjectAction({
  objectType: objIndustryRule,
  apiName: "publish-industry-rule",
  displayName: "Publish Industry Rule",
  description: "Publishes a new industry rule and creates an initial audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordComplianceEvent = defineCreateObjectAction({
  objectType: objComplianceEvent,
  apiName: "record-compliance-event",
  displayName: "Record Compliance Event",
  description: "Records a new compliance or non-compliance event against a member organization and rule.",
  status: "active",
  parameterConfiguration: {
    eventId: reqStr(),
    eventDate: reqTs(),
    eventDescription: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveComplianceEvent = defineCreateObjectAction({
  objectType: objComplianceEvent,
  apiName: "resolve-compliance-event",
  displayName: "Resolve Compliance Event",
  description: "Marks a compliance event as resolved and logs the resolution in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    eventId: reqStr(),
    eventDate: reqTs(),
    eventDescription: reqStr(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateMemberOrganizationStatus = defineCreateObjectAction({
  objectType: objMemberOrganization,
  apiName: "update-member-organization-status",
  displayName: "Update Member Organization Status",
  description: "Updates the active status or membership tier of a member organization.",
  status: "active",
  parameterConfiguration: {
    memberId: reqStr(),
    organizationName: reqStr(),
    membershipTier: reqStr(),
    joinDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishTransparencyRecord = defineCreateObjectAction({
  objectType: objRegulatoryTransparencyRecord,
  apiName: "publish-transparency-record",
  displayName: "Publish Transparency Record",
  description: "Creates or updates a public transparency record for an industry rule or compliance event.",
  status: "active",
  parameterConfiguration: {
    transparencyId: reqStr(),
    publicationDate: reqTs(),
    disclosureLevel: reqStr(),
    accessUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
