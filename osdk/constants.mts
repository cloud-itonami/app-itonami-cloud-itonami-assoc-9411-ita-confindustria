export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-ita-confindustria" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.confindustriaindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411ItaCo" as const;
export const ONTOLOGY_DISPLAY_NAME = "Confindustria Industry Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking Confindustria's industry self-regulatory rules, membership obligations, and compliance history across ISIC 9411 business-employer-association activities." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/confindustria-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRule": "ruleId",
  "MemberOrganization": "memberId",
  "ComplianceEvent": "eventId",
  "AuditLedgerEntry": "ledgerEntryId",
  "SectorClassification": "classificationId",
  "RegulatoryTransparencyRecord": "transparencyId"
} as const;
export const ACTION_BINDINGS = {
  "publish-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "ruleId"
  },
  "record-compliance-event": {
    "objectType": "ComplianceEvent",
    "primaryKey": "eventId"
  },
  "resolve-compliance-event": {
    "objectType": "ComplianceEvent",
    "primaryKey": "eventId"
  },
  "update-member-organization-status": {
    "objectType": "MemberOrganization",
    "primaryKey": "memberId"
  },
  "publish-transparency-record": {
    "objectType": "RegulatoryTransparencyRecord",
    "primaryKey": "transparencyId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
