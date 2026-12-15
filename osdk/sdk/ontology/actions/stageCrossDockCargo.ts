import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace stageCrossDockCargo {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookingId: {
      displayName: 'BookingId';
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
    facilityCode: {
      displayName: 'FacilityCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inboundTimestamp: {
      displayName: 'InboundTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    isRoboticsAssisted: {
      displayName: 'IsRoboticsAssisted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    outboundTimestamp: {
      displayName: 'OutboundTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    palletCount: {
      displayName: 'PalletCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    stagingId: {
      displayName: 'StagingId';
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
   * Records cargo arrival at a cross-dock facility and initiates sorting, consolidation, or robotics-assisted verification workflows.
   */
  export interface Params {
    readonly bookingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly facilityCode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inboundTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly isRoboticsAssisted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly outboundTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly palletCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly stagingId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records cargo arrival at a cross-dock facility and initiates sorting, consolidation, or robotics-assisted verification workflows.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: stageCrossDockCargo.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<stageCrossDockCargo.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records cargo arrival at a cross-dock facility and initiates sorting, consolidation, or robotics-assisted verification workflows.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bookingId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} facilityCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} inboundTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [isRoboticsAssisted]
 * @param {ActionParam.PrimitiveType<"timestamp">} outboundTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} [palletCount]
 * @param {ActionParam.PrimitiveType<"string">} stagingId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface stageCrossDockCargo extends ActionDefinition<stageCrossDockCargo.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'stageCrossDockCargo';
    description: 'Records cargo arrival at a cross-dock facility and initiates sorting, consolidation, or robotics-assisted verification workflows.';
    displayName: 'Stage Cross-Dock Cargo';
    modifiedEntities: {
      CrossDockStaging: {
        created: true;
        modified: false;
      };
    };
    parameters: stageCrossDockCargo.ParamsDefinition;
    rid: 'ri.action.stage-cross-dock-cargo';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'stage-cross-dock-cargo';

    signatures: stageCrossDockCargo.Signatures;
  };
  apiName: 'stageCrossDockCargo';
  type: 'action';
  unsanitizedApiName: 'stage-cross-dock-cargo';
  osdkMetadata: typeof $osdkMetadata;
}

export const stageCrossDockCargo: stageCrossDockCargo = {
  apiName: 'stageCrossDockCargo',
  type: 'action',
  unsanitizedApiName: 'stage-cross-dock-cargo',
  osdkMetadata: $osdkMetadata,
};
