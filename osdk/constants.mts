export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5229" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-522-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.freightforwardingcustomsbrokerage" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5229" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Freight Forwarding & Customs Brokerage Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 5229 covering multi-carrier routing, customs-compliance-scope management, consignment booking, and cross-dock staging for community-run freight forwarding and customs brokerage" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/freight-forwarding-customs-brokerage-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Consignment": "consignmentId",
  "CarrierBooking": "bookingId",
  "CustomsDeclaration": "declarationId",
  "CrossDockStaging": "stagingId",
  "ComplianceScope": "scopeId",
  "RoutingPlan": "routingPlanId"
} as const;
export const ACTION_BINDINGS = {
  "book-carrier-leg": {
    "objectType": "CarrierBooking",
    "primaryKey": "bookingId"
  },
  "file-customs-declaration": {
    "objectType": "CustomsDeclaration",
    "primaryKey": "declarationId"
  },
  "stage-cross-dock-cargo": {
    "objectType": "CrossDockStaging",
    "primaryKey": "stagingId"
  },
  "generate-routing-plan": {
    "objectType": "RoutingPlan",
    "primaryKey": "routingPlanId"
  },
  "activate-compliance-scope": {
    "objectType": "ComplianceScope",
    "primaryKey": "scopeId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
