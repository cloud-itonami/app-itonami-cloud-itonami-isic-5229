import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace bookCarrierLeg {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arrivalScheduled: {
      displayName: 'ArrivalScheduled';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    bookingId: {
      displayName: 'BookingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    carrierName: {
      displayName: 'CarrierName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consignmentId: {
      displayName: 'ConsignmentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departureScheduled: {
      displayName: 'DepartureScheduled';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    freightRateUsd: {
      displayName: 'FreightRateUsd';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transportMode: {
      displayName: 'TransportMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new carrier booking record for a specific transport leg, linking it to a consignment and validating mode and schedule constraints.
   */
  export interface Params {
    readonly arrivalScheduled?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly bookingId: ActionParam.PrimitiveType<'string'>;

    readonly carrierName: ActionParam.PrimitiveType<'string'>;

    readonly consignmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureScheduled: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly freightRateUsd?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly transportMode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new carrier booking record for a specific transport leg, linking it to a consignment and validating mode and schedule constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: bookCarrierLeg.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<bookCarrierLeg.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new carrier booking record for a specific transport leg, linking it to a consignment and validating mode and schedule constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [arrivalScheduled]
 * @param {ActionParam.PrimitiveType<"string">} bookingId
 * @param {ActionParam.PrimitiveType<"string">} carrierName
 * @param {ActionParam.PrimitiveType<"string">} [consignmentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} departureScheduled
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [freightRateUsd]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} transportMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface bookCarrierLeg extends ActionDefinition<bookCarrierLeg.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'bookCarrierLeg';
    description: 'Creates a new carrier booking record for a specific transport leg, linking it to a consignment and validating mode and schedule constraints.';
    displayName: 'Book Carrier Leg';
    modifiedEntities: {
      CarrierBooking: {
        created: true;
        modified: false;
      };
    };
    parameters: bookCarrierLeg.ParamsDefinition;
    rid: 'ri.action.book-carrier-leg';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'book-carrier-leg';

    signatures: bookCarrierLeg.Signatures;
  };
  apiName: 'bookCarrierLeg';
  type: 'action';
  unsanitizedApiName: 'book-carrier-leg';
  osdkMetadata: typeof $osdkMetadata;
}

export const bookCarrierLeg: bookCarrierLeg = {
  apiName: 'bookCarrierLeg',
  type: 'action',
  unsanitizedApiName: 'book-carrier-leg',
  osdkMetadata: $osdkMetadata,
};
