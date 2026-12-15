import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Consignment } from './Consignment.js';
import type { CrossDockStaging } from './CrossDockStaging.js';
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

export namespace CarrierBooking {
  export type PropertyKeys =
    | 'arrivalScheduled'
    | 'bookingId'
    | 'carrierName'
    | 'consignmentId'
    | 'createdAt'
    | 'departureScheduled'
    | 'egressPermitted'
    | 'executionMode'
    | 'freightRateUsd'
    | 'governanceStatus'
    | 'transportMode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly consignment: $SingleLinkAccessor<Consignment>;
    readonly crossDockStagings: CrossDockStaging.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArrivalScheduled'
     */
    readonly arrivalScheduled: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BookingId'
     */
    readonly bookingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CarrierName'
     */
    readonly carrierName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsignmentId'
     */
    readonly consignmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DepartureScheduled'
     */
    readonly departureScheduled: $PropType['timestamp'] | undefined;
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
     *   display name: 'FreightRateUsd'
     */
    readonly freightRateUsd: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransportMode'
     */
    readonly transportMode: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CarrierBooking, CarrierBooking.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CarrierBooking.Props = keyof CarrierBooking.Props,
  > = $Osdk.Instance<CarrierBooking, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CarrierBooking.Props = keyof CarrierBooking.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CarrierBooking extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CarrierBooking';
  primaryKeyApiName: 'bookingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CarrierBooking.ObjectSet;
    props: CarrierBooking.Props;
    linksType: CarrierBooking.Links;
    strictProps: CarrierBooking.StrictProps;
    requiredProps: 'bookingId';
    apiName: 'CarrierBooking';
    description: "A reservation placed with a specific carrier (air, ocean, rail, road) for a leg of a consignment's routing plan.";
    displayName: 'Carrier Booking';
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
      consignment: $ObjectMetadata.Link<Consignment, false>;
      crossDockStagings: $ObjectMetadata.Link<CrossDockStaging, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bookingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArrivalScheduled'
       */
      arrivalScheduled: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BookingId'
       */
      bookingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CarrierName'
       */
      carrierName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsignmentId'
       */
      consignmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DepartureScheduled'
       */
      departureScheduled: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'FreightRateUsd'
       */
      freightRateUsd: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransportMode'
       */
      transportMode: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CarrierBooking';
    status: 'ACTIVE';
    titleProperty: 'bookingId';
    type: 'object';
    visibility: undefined;
  };
}

export const CarrierBooking = {
  type: 'object',
  apiName: 'CarrierBooking',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bookingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CarrierBooking',
  },
} satisfies CarrierBooking & { internalDoNotUseMetadata: { rid: string } } as CarrierBooking;
