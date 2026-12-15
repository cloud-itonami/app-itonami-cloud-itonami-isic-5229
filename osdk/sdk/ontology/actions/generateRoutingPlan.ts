import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateRoutingPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdTimestamp: {
      displayName: 'CreatedTimestamp';
      multiplicity: false;
      nullable: true;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isMultimodal: {
      displayName: 'IsMultimodal';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    optimizationScore: {
      displayName: 'OptimizationScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    routingPlanId: {
      displayName: 'RoutingPlanId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalCostUsd: {
      displayName: 'TotalCostUsd';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    totalTransitDays: {
      displayName: 'TotalTransitDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Produces a multi-carrier, multi-modal routing proposal for a consignment, optimizing for cost, transit time, and compliance constraints.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMultimodal: ActionParam.PrimitiveType<'boolean'>;

    readonly optimizationScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly routingPlanId: ActionParam.PrimitiveType<'string'>;

    readonly totalCostUsd: ActionParam.PrimitiveType<'double'>;

    readonly totalTransitDays: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Produces a multi-carrier, multi-modal routing proposal for a consignment, optimizing for cost, transit time, and compliance constraints.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateRoutingPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateRoutingPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Produces a multi-carrier, multi-modal routing proposal for a consignment, optimizing for cost, transit time, and compliance constraints.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [createdTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isMultimodal
 * @param {ActionParam.PrimitiveType<"double">} [optimizationScore]
 * @param {ActionParam.PrimitiveType<"string">} routingPlanId
 * @param {ActionParam.PrimitiveType<"double">} totalCostUsd
 * @param {ActionParam.PrimitiveType<"integer">} totalTransitDays
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateRoutingPlan extends ActionDefinition<generateRoutingPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateRoutingPlan';
    description: 'Produces a multi-carrier, multi-modal routing proposal for a consignment, optimizing for cost, transit time, and compliance constraints.';
    displayName: 'Generate Routing Plan';
    modifiedEntities: {
      RoutingPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: generateRoutingPlan.ParamsDefinition;
    rid: 'ri.action.generate-routing-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-routing-plan';

    signatures: generateRoutingPlan.Signatures;
  };
  apiName: 'generateRoutingPlan';
  type: 'action';
  unsanitizedApiName: 'generate-routing-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateRoutingPlan: generateRoutingPlan = {
  apiName: 'generateRoutingPlan',
  type: 'action',
  unsanitizedApiName: 'generate-routing-plan',
  osdkMetadata: $osdkMetadata,
};
