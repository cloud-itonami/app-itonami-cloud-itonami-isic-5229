import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateComplianceScope {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveFrom: {
      displayName: 'EffectiveFrom';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    effectiveTo: {
      displayName: 'EffectiveTo';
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    licenseRequired: {
      displayName: 'LicenseRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    scopeId: {
      displayName: 'ScopeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tradeAgreement: {
      displayName: 'TradeAgreement';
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
   * Activates a compliance scope record for a jurisdiction and trade agreement, enforcing licensing and regulatory requirements on downstream declarations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveFrom?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly effectiveTo?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly licenseRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly scopeId: ActionParam.PrimitiveType<'string'>;

    readonly tradeAgreement: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activates a compliance scope record for a jurisdiction and trade agreement, enforcing licensing and regulatory requirements on downstream declarations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateComplianceScope.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateComplianceScope.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activates a compliance scope record for a jurisdiction and trade agreement, enforcing licensing and regulatory requirements on downstream declarations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveFrom]
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveTo]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"boolean">} licenseRequired
 * @param {ActionParam.PrimitiveType<"string">} scopeId
 * @param {ActionParam.PrimitiveType<"string">} tradeAgreement
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateComplianceScope extends ActionDefinition<activateComplianceScope.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateComplianceScope';
    description: 'Activates a compliance scope record for a jurisdiction and trade agreement, enforcing licensing and regulatory requirements on downstream declarations.';
    displayName: 'Activate Compliance Scope';
    modifiedEntities: {
      ComplianceScope: {
        created: true;
        modified: false;
      };
    };
    parameters: activateComplianceScope.ParamsDefinition;
    rid: 'ri.action.activate-compliance-scope';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-compliance-scope';

    signatures: activateComplianceScope.Signatures;
  };
  apiName: 'activateComplianceScope';
  type: 'action';
  unsanitizedApiName: 'activate-compliance-scope';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateComplianceScope: activateComplianceScope = {
  apiName: 'activateComplianceScope',
  type: 'action',
  unsanitizedApiName: 'activate-compliance-scope',
  osdkMetadata: $osdkMetadata,
};
