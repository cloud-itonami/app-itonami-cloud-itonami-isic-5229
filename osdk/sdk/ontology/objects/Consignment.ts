import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CarrierBooking } from './CarrierBooking.js';
import type { CustomsDeclaration } from './CustomsDeclaration.js';
import type { RoutingPlan } from './RoutingPlan.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace Consignment {
  export type PropertyKeys =
    | 'bookingTimestamp'
    | 'cargoWeightKg'
    | 'consignmentId'
    | 'createdAt'
    | 'destinationLocation'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isHazardous'
    | 'originLocation'
    | 'routingPlanId'
    | 'shipperName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly carrierBookings: CarrierBooking.ObjectSet;
    readonly customsDeclarations: CustomsDeclaration.ObjectSet;
    readonly routingPlan: $SingleLinkAccessor<RoutingPlan>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BookingTimestamp'
     */
    readonly bookingTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CargoWeightKg'
     */
    readonly cargoWeightKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsignmentId'
     */
    readonly consignmentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DestinationLocation'
     */
    readonly destinationLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsHazardous'
     */
    readonly isHazardous: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OriginLocation'
     */
    readonly originLocation: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoutingPlanId'
     */
    readonly routingPlanId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ShipperName'
     */
    readonly shipperName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<Consignment, Consignment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Consignment.Props = keyof Consignment.Props,
  > = $Osdk.Instance<Consignment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Consignment.Props = keyof Consignment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Consignment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Consignment';
  primaryKeyApiName: 'consignmentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Consignment.ObjectSet;
    props: Consignment.Props;
    linksType: Consignment.Links;
    strictProps: Consignment.StrictProps;
    requiredProps: 'consignmentId';
    apiName: 'Consignment';
    description: 'A shipment record booked by a shipper and arranged by the freight forwarder across one or more carriers and modes.';
    displayName: 'Consignment';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      carrierBookings: $ObjectMetadata.Link<CarrierBooking, true>;
      customsDeclarations: $ObjectMetadata.Link<CustomsDeclaration, true>;
      routingPlan: $ObjectMetadata.Link<RoutingPlan, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'consignmentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BookingTimestamp'
       */
      bookingTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CargoWeightKg'
       */
      cargoWeightKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsignmentId'
       */
      consignmentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DestinationLocation'
       */
      destinationLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsHazardous'
       */
      isHazardous: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OriginLocation'
       */
      originLocation: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoutingPlanId'
       */
      routingPlanId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ShipperName'
       */
      shipperName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.Consignment';
    status: 'ACTIVE';
    titleProperty: 'consignmentId';
    type: 'object';
    visibility: undefined;
  };
}

export const Consignment = {
  type: 'object',
  apiName: 'Consignment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'consignmentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Consignment',
  },
} satisfies Consignment & { internalDoNotUseMetadata: { rid: string } } as Consignment;
