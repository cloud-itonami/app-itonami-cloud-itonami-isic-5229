import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fileCustomsDeclaration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    declarationId: {
      displayName: 'DeclarationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    declaredValueUsd: {
      displayName: 'DeclaredValueUsd';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    dutyAmountUsd: {
      displayName: 'DutyAmountUsd';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    filingTimestamp: {
      displayName: 'FilingTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hsCode: {
      displayName: 'HsCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCleared: {
      displayName: 'IsCleared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scopeId: {
      displayName: 'ScopeId';
      multiplicity: false;
      nullable: true;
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
   * Submits a customs declaration for a consignment, validating HS codes, declared values, and applicable compliance scope requirements.
   */
  export interface Params {
    readonly consignmentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declarationId: ActionParam.PrimitiveType<'string'>;

    readonly declaredValueUsd: ActionParam.PrimitiveType<'double'>;

    readonly dutyAmountUsd: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hsCode: ActionParam.PrimitiveType<'string'>;

    readonly isCleared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scopeId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a customs declaration for a consignment, validating HS codes, declared values, and applicable compliance scope requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fileCustomsDeclaration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fileCustomsDeclaration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a customs declaration for a consignment, validating HS codes, declared values, and applicable compliance scope requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [consignmentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} declarationId
 * @param {ActionParam.PrimitiveType<"double">} declaredValueUsd
 * @param {ActionParam.PrimitiveType<"double">} dutyAmountUsd
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [filingTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hsCode
 * @param {ActionParam.PrimitiveType<"boolean">} [isCleared]
 * @param {ActionParam.PrimitiveType<"string">} [scopeId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fileCustomsDeclaration extends ActionDefinition<fileCustomsDeclaration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fileCustomsDeclaration';
    description: 'Submits a customs declaration for a consignment, validating HS codes, declared values, and applicable compliance scope requirements.';
    displayName: 'File Customs Declaration';
    modifiedEntities: {
      CustomsDeclaration: {
        created: true;
        modified: false;
      };
    };
    parameters: fileCustomsDeclaration.ParamsDefinition;
    rid: 'ri.action.file-customs-declaration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'file-customs-declaration';

    signatures: fileCustomsDeclaration.Signatures;
  };
  apiName: 'fileCustomsDeclaration';
  type: 'action';
  unsanitizedApiName: 'file-customs-declaration';
  osdkMetadata: typeof $osdkMetadata;
}

export const fileCustomsDeclaration: fileCustomsDeclaration = {
  apiName: 'fileCustomsDeclaration',
  type: 'action',
  unsanitizedApiName: 'file-customs-declaration',
  osdkMetadata: $osdkMetadata,
};
