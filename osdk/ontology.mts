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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5020 under ADR-2608130100 and ADR-0093.",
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

export const objVesselShipment = defineObject({
  apiName: "VesselShipment",
  displayName: "Vessel Shipment",
  pluralDisplayName: "Vessel Shipments",
  description: "A single cargo shipment record for a marine tanker voyage, capturing bill-of-lading data, cargo type, and intake details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    billOfLadingRef: str(),
    cargoType: str(),
    cargoVolumeCubicMeters: dbl(),
    intakeTimestamp: ts(),
    originPort: str(),
    destinationPort: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTankerVessel = defineObject({
  apiName: "TankerVessel",
  displayName: "Tanker Vessel",
  pluralDisplayName: "Tanker Vessels",
  description: "A marine tanker vessel registered in the fleet, with IMO number, capacity, and regulatory certification status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    imoNumber: str(),
    vesselName: str(),
    deadweightTonnes: int(),
    inertGasSystemInstalled: bool(),
    solasCertificationExpiry: ts(),
    lastSurveyDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "A per-jurisdiction marine-cargo safety regulatory assessment covering tanker, inert-gas, and ship-shore compliance checks.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    assessmentDate: ts(),
    inertGasO2Level: dbl(),
    shipShoreCompliant: bool(),
    complianceScore: dbl(),
    findingsCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLadenVoyage = defineObject({
  apiName: "LadenVoyage",
  displayName: "Laden Voyage",
  pluralDisplayName: "Laden Voyages",
  description: "A dispatched laden voyage record tracking the tanker from loading through transit to discharge.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    voyageNumber: str(),
    departureTimestamp: ts(),
    estimatedArrivalTimestamp: ts(),
    ladenDraftMeters: dbl(),
    voyageStatus: str(),
    fuelConsumedTonnes: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDischargeSettlement = defineObject({
  apiName: "DischargeSettlement",
  displayName: "Discharge Settlement",
  pluralDisplayName: "Discharge Settlements",
  description: "Cargo discharge settlement record capturing quantities discharged, quality metrics, and financial settlement details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dischargeTimestamp: ts(),
    dischargedVolumeCubicMeters: dbl(),
    qualityGrade: str(),
    settlementAmount: dbl(),
    settlementCurrency: str(),
    settlementConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "A community operator profile with identity, qualifications, and fleet management permissions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    operatorLicenseRef: str(),
    fleetVesselCount: int(),
    registrationTimestamp: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVesselCarriesShipment = defineLink({
  apiName: "vesselCarriesShipment",
  one: {
    object: objTankerVessel,
    metadata: {
      apiName: "carriedShipments",
      displayName: "carriedShipments",
      pluralDisplayName: "carriedShipments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVesselShipment,
    metadata: {
      apiName: "carryingVessel",
      displayName: "carryingVessel",
      pluralDisplayName: "carryingVessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShipmentAssessedBy = defineLink({
  apiName: "shipmentAssessedBy",
  one: {
    object: objVesselShipment,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "assessedShipment",
      displayName: "assessedShipment",
      pluralDisplayName: "assessedShipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShipmentDispatchedAs = defineLink({
  apiName: "shipmentDispatchedAs",
  one: {
    object: objVesselShipment,
    metadata: {
      apiName: "voyages",
      displayName: "voyages",
      pluralDisplayName: "voyages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLadenVoyage,
    metadata: {
      apiName: "dispatchedShipment",
      displayName: "dispatchedShipment",
      pluralDisplayName: "dispatchedShipment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVoyageSettledBy = defineLink({
  apiName: "voyageSettledBy",
  one: {
    object: objLadenVoyage,
    metadata: {
      apiName: "settlements",
      displayName: "settlements",
      pluralDisplayName: "settlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDischargeSettlement,
    metadata: {
      apiName: "settledVoyage",
      displayName: "settledVoyage",
      pluralDisplayName: "settledVoyage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorManagesVessel = defineLink({
  apiName: "operatorManagesVessel",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "managedVessels",
      displayName: "managedVessels",
      pluralDisplayName: "managedVessels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTankerVessel,
    metadata: {
      apiName: "managingOperator",
      displayName: "managingOperator",
      pluralDisplayName: "managingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIntakeVesselShipment = defineCreateObjectAction({
  objectType: objVesselShipment,
  apiName: "intake-vessel-shipment",
  displayName: "Intake Vessel Shipment",
  description: "Create a new vessel shipment record from bill-of-lading data, validating cargo type and volume against vessel capacity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    billOfLadingRef: reqStr(),
    cargoType: reqStr(),
    cargoVolumeCubicMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "conduct-regulatory-assessment",
  displayName: "Conduct Regulatory Assessment",
  description: "Run a per-jurisdiction marine-cargo safety assessment including IMO check-digit validation and SOLAS inert-gas O2 range checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    assessmentDate: reqTs(),
    inertGasO2Level: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchLadenVoyage = defineCreateObjectAction({
  objectType: objLadenVoyage,
  apiName: "dispatch-laden-voyage",
  displayName: "Dispatch Laden Voyage",
  description: "Dispatch a laden voyage for a shipment that has passed regulatory assessment, recording departure and estimated arrival.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    voyageNumber: reqStr(),
    departureTimestamp: reqTs(),
    estimatedArrivalTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleCargoDischarge = defineCreateObjectAction({
  objectType: objDischargeSettlement,
  apiName: "settle-cargo-discharge",
  displayName: "Settle Cargo Discharge",
  description: "Record cargo discharge quantities, quality metrics, and initiate financial settlement for a completed voyage.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dischargeTimestamp: reqTs(),
    dischargedVolumeCubicMeters: reqDbl(),
    qualityGrade: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterOperatorProfile = defineCreateObjectAction({
  objectType: objOperatorProfile,
  apiName: "register-operator-profile",
  displayName: "Register Operator Profile",
  description: "Register a new community operator with identity verification and fleet management permissions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    operatorLicenseRef: reqStr(),
    fleetVesselCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
