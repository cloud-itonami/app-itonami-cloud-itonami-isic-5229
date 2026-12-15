import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CustomsDeclaration } from './CustomsDeclaration.js';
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

export namespace ComplianceScope {
  export type PropertyKeys =
    | 'createdAt'
    | 'effectiveFrom'
    | 'effectiveTo'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'jurisdictionCode'
    | 'licenseRequired'
    | 'scopeId'
    | 'tradeAgreement'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly customsDeclarations: CustomsDeclaration.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveFrom'
     */
    readonly effectiveFrom: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectiveTo'
     */
    readonly effectiveTo: $PropType['timestamp'] | undefined;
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
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenseRequired'
     */
    readonly licenseRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScopeId'
     */
    readonly scopeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TradeAgreement'
     */
    readonly tradeAgreement: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ComplianceScope, ComplianceScope.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceScope.Props = keyof ComplianceScope.Props,
  > = $Osdk.Instance<ComplianceScope, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceScope.Props = keyof ComplianceScope.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ComplianceScope extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ComplianceScope';
  primaryKeyApiName: 'scopeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ComplianceScope.ObjectSet;
    props: ComplianceScope.Props;
    linksType: ComplianceScope.Links;
    strictProps: ComplianceScope.StrictProps;
    requiredProps: 'scopeId';
    apiName: 'ComplianceScope';
    description: 'A regulatory compliance boundary defining which jurisdictions, trade agreements, and licensing requirements apply to a consignment or operation.';
    displayName: 'Compliance Scope';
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
      customsDeclarations: $ObjectMetadata.Link<CustomsDeclaration, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'scopeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveFrom'
       */
      effectiveFrom: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectiveTo'
       */
      effectiveTo: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseRequired'
       */
      licenseRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScopeId'
       */
      scopeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TradeAgreement'
       */
      tradeAgreement: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ComplianceScope';
    status: 'ACTIVE';
    titleProperty: 'scopeId';
    type: 'object';
    visibility: undefined;
  };
}

export const ComplianceScope = {
  type: 'object',
  apiName: 'ComplianceScope',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'scopeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ComplianceScope',
  },
} satisfies ComplianceScope & { internalDoNotUseMetadata: { rid: string } } as ComplianceScope;
