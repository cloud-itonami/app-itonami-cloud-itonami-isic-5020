export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5020" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-502-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.marinetankershipment" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5020" as const;
export const ONTOLOGY_DISPLAY_NAME = "Marine Tanker Cargo Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 5020 water freight transport covering vessel-shipment intake, per-jurisdiction marine-cargo safety regulatory assessment, laden voyage dispatch, and cargo discharge settlement" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/marine-tanker-shipment-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "VesselShipment": "entityId",
  "TankerVessel": "entityId",
  "RegulatoryAssessment": "entityId",
  "LadenVoyage": "entityId",
  "DischargeSettlement": "entityId",
  "OperatorProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-vessel-shipment": {
    "objectType": "VesselShipment",
    "primaryKey": "entityId"
  },
  "conduct-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "dispatch-laden-voyage": {
    "objectType": "LadenVoyage",
    "primaryKey": "entityId"
  },
  "settle-cargo-discharge": {
    "objectType": "DischargeSettlement",
    "primaryKey": "entityId"
  },
  "register-operator-profile": {
    "objectType": "OperatorProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
