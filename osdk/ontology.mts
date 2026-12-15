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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5229 under ADR-2608130100 and ADR-0093.",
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

export const objConsignment = defineObject({
  apiName: "Consignment",
  displayName: "Consignment",
  pluralDisplayName: "Consignments",
  description: "A shipment record booked by a shipper and arranged by the freight forwarder across one or more carriers and modes.",
  primaryKeyPropertyApiName: "consignmentId",
  titlePropertyApiName: "consignmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    consignmentId: str(),
    shipperName: str(),
    originLocation: str(),
    destinationLocation: str(),
    cargoWeightKg: dbl(),
    bookingTimestamp: ts(),
    isHazardous: bool(),
    routingPlanId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCarrierBooking = defineObject({
  apiName: "CarrierBooking",
  displayName: "Carrier Booking",
  pluralDisplayName: "Carrier Bookings",
  description: "A reservation placed with a specific carrier (air, ocean, rail, road) for a leg of a consignment's routing plan.",
  primaryKeyPropertyApiName: "bookingId",
  titlePropertyApiName: "bookingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bookingId: str(),
    carrierName: str(),
    transportMode: str(),
    departureScheduled: ts(),
    arrivalScheduled: ts(),
    freightRateUsd: dbl(),
    consignmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustomsDeclaration = defineObject({
  apiName: "CustomsDeclaration",
  displayName: "Customs Declaration",
  pluralDisplayName: "Customs Declarations",
  description: "A regulatory filing prepared by the customs broker to clear goods through customs authorities.",
  primaryKeyPropertyApiName: "declarationId",
  titlePropertyApiName: "declarationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    declarationId: str(),
    hsCode: str(),
    declaredValueUsd: dbl(),
    dutyAmountUsd: dbl(),
    filingTimestamp: ts(),
    isCleared: bool(),
    consignmentId: str(),
    scopeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrossDockStaging = defineObject({
  apiName: "CrossDockStaging",
  displayName: "Cross-Dock Staging",
  pluralDisplayName: "Cross-Dock Stagings",
  description: "A temporary staging record for cargo being sorted, consolidated, or re-staged at a cross-dock facility before onward carriage.",
  primaryKeyPropertyApiName: "stagingId",
  titlePropertyApiName: "stagingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    stagingId: str(),
    facilityCode: str(),
    inboundTimestamp: ts(),
    outboundTimestamp: ts(),
    palletCount: int(),
    isRoboticsAssisted: bool(),
    bookingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceScope = defineObject({
  apiName: "ComplianceScope",
  displayName: "Compliance Scope",
  pluralDisplayName: "Compliance Scopes",
  description: "A regulatory compliance boundary defining which jurisdictions, trade agreements, and licensing requirements apply to a consignment or operation.",
  primaryKeyPropertyApiName: "scopeId",
  titlePropertyApiName: "scopeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scopeId: str(),
    jurisdictionCode: str(),
    tradeAgreement: str(),
    licenseRequired: bool(),
    effectiveFrom: ts(),
    effectiveTo: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoutingPlan = defineObject({
  apiName: "RoutingPlan",
  displayName: "Routing Plan",
  pluralDisplayName: "Routing Plans",
  description: "A multi-carrier, multi-modal routing proposal that chains carrier bookings and staging events into an end-to-end transit path.",
  primaryKeyPropertyApiName: "routingPlanId",
  titlePropertyApiName: "routingPlanId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routingPlanId: str(),
    totalTransitDays: int(),
    totalCostUsd: dbl(),
    isMultimodal: bool(),
    createdTimestamp: ts(),
    optimizationScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkConsignmentHasCarrierBooking = defineLink({
  apiName: "consignmentHasCarrierBooking",
  one: {
    object: objConsignment,
    metadata: {
      apiName: "carrierBookings",
      displayName: "carrierBookings",
      pluralDisplayName: "carrierBookings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarrierBooking,
    metadata: {
      apiName: "consignment",
      displayName: "consignment",
      pluralDisplayName: "consignment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "consignmentId",
});

export const linkConsignmentRequiresCustomsDeclaration = defineLink({
  apiName: "consignmentRequiresCustomsDeclaration",
  one: {
    object: objConsignment,
    metadata: {
      apiName: "customsDeclarations",
      displayName: "customsDeclarations",
      pluralDisplayName: "customsDeclarations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCustomsDeclaration,
    metadata: {
      apiName: "consignment",
      displayName: "consignment",
      pluralDisplayName: "consignment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "consignmentId",
});

export const linkCarrierBookingPassesThroughCrossDock = defineLink({
  apiName: "carrierBookingPassesThroughCrossDock",
  one: {
    object: objCarrierBooking,
    metadata: {
      apiName: "crossDockStagings",
      displayName: "crossDockStagings",
      pluralDisplayName: "crossDockStagings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrossDockStaging,
    metadata: {
      apiName: "carrierBooking",
      displayName: "carrierBooking",
      pluralDisplayName: "carrierBooking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bookingId",
});

export const linkRoutingPlanCoversConsignment = defineLink({
  apiName: "routingPlanCoversConsignment",
  one: {
    object: objRoutingPlan,
    metadata: {
      apiName: "consignments",
      displayName: "consignments",
      pluralDisplayName: "consignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsignment,
    metadata: {
      apiName: "routingPlan",
      displayName: "routingPlan",
      pluralDisplayName: "routingPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routingPlanId",
});

export const linkComplianceScopeGovernsCustomsDeclaration = defineLink({
  apiName: "complianceScopeGovernsCustomsDeclaration",
  one: {
    object: objComplianceScope,
    metadata: {
      apiName: "customsDeclarations",
      displayName: "customsDeclarations",
      pluralDisplayName: "customsDeclarations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCustomsDeclaration,
    metadata: {
      apiName: "complianceScope",
      displayName: "complianceScope",
      pluralDisplayName: "complianceScope",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scopeId",
});

export const actionBookCarrierLeg = defineCreateObjectAction({
  objectType: objCarrierBooking,
  apiName: "book-carrier-leg",
  displayName: "Book Carrier Leg",
  description: "Creates a new carrier booking record for a specific transport leg, linking it to a consignment and validating mode and schedule constraints.",
  status: "active",
  parameterConfiguration: {
    bookingId: reqStr(),
    carrierName: reqStr(),
    transportMode: reqStr(),
    departureScheduled: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileCustomsDeclaration = defineCreateObjectAction({
  objectType: objCustomsDeclaration,
  apiName: "file-customs-declaration",
  displayName: "File Customs Declaration",
  description: "Submits a customs declaration for a consignment, validating HS codes, declared values, and applicable compliance scope requirements.",
  status: "active",
  parameterConfiguration: {
    declarationId: reqStr(),
    hsCode: reqStr(),
    declaredValueUsd: reqDbl(),
    dutyAmountUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionStageCrossDockCargo = defineCreateObjectAction({
  objectType: objCrossDockStaging,
  apiName: "stage-cross-dock-cargo",
  displayName: "Stage Cross-Dock Cargo",
  description: "Records cargo arrival at a cross-dock facility and initiates sorting, consolidation, or robotics-assisted verification workflows.",
  status: "active",
  parameterConfiguration: {
    stagingId: reqStr(),
    facilityCode: reqStr(),
    inboundTimestamp: reqTs(),
    outboundTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateRoutingPlan = defineCreateObjectAction({
  objectType: objRoutingPlan,
  apiName: "generate-routing-plan",
  displayName: "Generate Routing Plan",
  description: "Produces a multi-carrier, multi-modal routing proposal for a consignment, optimizing for cost, transit time, and compliance constraints.",
  status: "active",
  parameterConfiguration: {
    routingPlanId: reqStr(),
    totalTransitDays: reqInt(),
    totalCostUsd: reqDbl(),
    isMultimodal: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateComplianceScope = defineCreateObjectAction({
  objectType: objComplianceScope,
  apiName: "activate-compliance-scope",
  displayName: "Activate Compliance Scope",
  description: "Activates a compliance scope record for a jurisdiction and trade agreement, enforcing licensing and regulatory requirements on downstream declarations.",
  status: "active",
  parameterConfiguration: {
    scopeId: reqStr(),
    jurisdictionCode: reqStr(),
    tradeAgreement: reqStr(),
    licenseRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
