import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CarrierBooking } from './CarrierBooking.js';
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

export namespace CrossDockStaging {
  export type PropertyKeys =
    | 'bookingId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'facilityCode'
    | 'governanceStatus'
    | 'inboundTimestamp'
    | 'isRoboticsAssisted'
    | 'outboundTimestamp'
    | 'palletCount'
    | 'stagingId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly carrierBooking: $SingleLinkAccessor<CarrierBooking>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BookingId'
     */
    readonly bookingId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'FacilityCode'
     */
    readonly facilityCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InboundTimestamp'
     */
    readonly inboundTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsRoboticsAssisted'
     */
    readonly isRoboticsAssisted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutboundTimestamp'
     */
    readonly outboundTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PalletCount'
     */
    readonly palletCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StagingId'
     */
    readonly stagingId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<CrossDockStaging, CrossDockStaging.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CrossDockStaging.Props = keyof CrossDockStaging.Props,
  > = $Osdk.Instance<CrossDockStaging, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CrossDockStaging.Props = keyof CrossDockStaging.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CrossDockStaging extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CrossDockStaging';
  primaryKeyApiName: 'stagingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CrossDockStaging.ObjectSet;
    props: CrossDockStaging.Props;
    linksType: CrossDockStaging.Links;
    strictProps: CrossDockStaging.StrictProps;
    requiredProps: 'stagingId';
    apiName: 'CrossDockStaging';
    description: 'A temporary staging record for cargo being sorted, consolidated, or re-staged at a cross-dock facility before onward carriage.';
    displayName: 'Cross-Dock Staging';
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
      carrierBooking: $ObjectMetadata.Link<CarrierBooking, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'stagingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BookingId'
       */
      bookingId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'FacilityCode'
       */
      facilityCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InboundTimestamp'
       */
      inboundTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsRoboticsAssisted'
       */
      isRoboticsAssisted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutboundTimestamp'
       */
      outboundTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PalletCount'
       */
      palletCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StagingId'
       */
      stagingId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.CrossDockStaging';
    status: 'ACTIVE';
    titleProperty: 'stagingId';
    type: 'object';
    visibility: undefined;
  };
}

export const CrossDockStaging = {
  type: 'object',
  apiName: 'CrossDockStaging',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'stagingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CrossDockStaging',
  },
} satisfies CrossDockStaging & { internalDoNotUseMetadata: { rid: string } } as CrossDockStaging;
