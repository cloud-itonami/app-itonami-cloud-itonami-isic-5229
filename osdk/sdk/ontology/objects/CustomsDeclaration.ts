import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Consignment } from './Consignment.js';
import type { ComplianceScope } from './ComplianceScope.js';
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

export namespace CustomsDeclaration {
  export type PropertyKeys =
    | 'consignmentId'
    | 'createdAt'
    | 'declarationId'
    | 'declaredValueUsd'
    | 'dutyAmountUsd'
    | 'egressPermitted'
    | 'executionMode'
    | 'filingTimestamp'
    | 'governanceStatus'
    | 'hsCode'
    | 'isCleared'
    | 'scopeId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly complianceScope: $SingleLinkAccessor<ComplianceScope>;
    readonly consignment: $SingleLinkAccessor<Consignment>;
  }

  export interface Props {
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
     *   display name: 'DeclarationId'
     */
    readonly declarationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DeclaredValueUsd'
     */
    readonly declaredValueUsd: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DutyAmountUsd'
     */
    readonly dutyAmountUsd: $PropType['double'] | undefined;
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
     *   display name: 'FilingTimestamp'
     */
    readonly filingTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HsCode'
     */
    readonly hsCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCleared'
     */
    readonly isCleared: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScopeId'
     */
    readonly scopeId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CustomsDeclaration, CustomsDeclaration.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CustomsDeclaration.Props = keyof CustomsDeclaration.Props,
  > = $Osdk.Instance<CustomsDeclaration, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CustomsDeclaration.Props = keyof CustomsDeclaration.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CustomsDeclaration extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CustomsDeclaration';
  primaryKeyApiName: 'declarationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CustomsDeclaration.ObjectSet;
    props: CustomsDeclaration.Props;
    linksType: CustomsDeclaration.Links;
    strictProps: CustomsDeclaration.StrictProps;
    requiredProps: 'declarationId';
    apiName: 'CustomsDeclaration';
    description: 'A regulatory filing prepared by the customs broker to clear goods through customs authorities.';
    displayName: 'Customs Declaration';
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
      complianceScope: $ObjectMetadata.Link<ComplianceScope, false>;
      consignment: $ObjectMetadata.Link<Consignment, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'declarationId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'DeclarationId'
       */
      declarationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeclaredValueUsd'
       */
      declaredValueUsd: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DutyAmountUsd'
       */
      dutyAmountUsd: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'FilingTimestamp'
       */
      filingTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HsCode'
       */
      hsCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCleared'
       */
      isCleared: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScopeId'
       */
      scopeId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CustomsDeclaration';
    status: 'ACTIVE';
    titleProperty: 'declarationId';
    type: 'object';
    visibility: undefined;
  };
}

export const CustomsDeclaration = {
  type: 'object',
  apiName: 'CustomsDeclaration',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'declarationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CustomsDeclaration',
  },
} satisfies CustomsDeclaration & { internalDoNotUseMetadata: { rid: string } } as CustomsDeclaration;
