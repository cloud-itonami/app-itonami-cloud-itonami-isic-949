import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MembershipOrganization } from './MembershipOrganization.js';
import type { SupplyCoordinationItem } from './SupplyCoordinationItem.js';
import type { SafetyEscalation } from './SafetyEscalation.js';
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

export namespace CoordinationEvent {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'eventTitle'
    | 'executionMode'
    | 'expectedAttendance'
    | 'governanceStatus'
    | 'logisticsConfirmed'
    | 'scheduledDate'
    | 'updatedAt'
    | 'validationDigest'
    | 'venueDescription';

  export interface Links {
    readonly organization: $SingleLinkAccessor<MembershipOrganization>;
    readonly safetyEscalations: SafetyEscalation.ObjectSet;
    readonly supplyItems: SupplyCoordinationItem.ObjectSet;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EventTitle'
     */
    readonly eventTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpectedAttendance'
     */
    readonly expectedAttendance: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LogisticsConfirmed'
     */
    readonly logisticsConfirmed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledDate'
     */
    readonly scheduledDate: $PropType['timestamp'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VenueDescription'
     */
    readonly venueDescription: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CoordinationEvent, CoordinationEvent.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoordinationEvent.Props = keyof CoordinationEvent.Props,
  > = $Osdk.Instance<CoordinationEvent, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CoordinationEvent.Props = keyof CoordinationEvent.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CoordinationEvent extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CoordinationEvent';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CoordinationEvent.ObjectSet;
    props: CoordinationEvent.Props;
    linksType: CoordinationEvent.Links;
    strictProps: CoordinationEvent.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CoordinationEvent';
    description: 'An event or meeting scheduled through the administrative coordination actor, covering logistics only.';
    displayName: 'Coordination Event';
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
      organization: $ObjectMetadata.Link<MembershipOrganization, false>;
      safetyEscalations: $ObjectMetadata.Link<SafetyEscalation, true>;
      supplyItems: $ObjectMetadata.Link<SupplyCoordinationItem, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EventTitle'
       */
      eventTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpectedAttendance'
       */
      expectedAttendance: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LogisticsConfirmed'
       */
      logisticsConfirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledDate'
       */
      scheduledDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VenueDescription'
       */
      venueDescription: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CoordinationEvent';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CoordinationEvent = {
  type: 'object',
  apiName: 'CoordinationEvent',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CoordinationEvent',
  },
} satisfies CoordinationEvent & { internalDoNotUseMetadata: { rid: string } } as CoordinationEvent;
