import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleCoordinationEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventTitle: {
      displayName: 'EventTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expectedAttendance: {
      displayName: 'ExpectedAttendance';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    logisticsConfirmed: {
      displayName: 'LogisticsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scheduledDate: {
      displayName: 'ScheduledDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    venueDescription: {
      displayName: 'VenueDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new event or meeting scheduling record for a civic membership organization, subject to governor member/record verification and scope exclusion checks.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly eventTitle: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedAttendance?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly logisticsConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduledDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly venueDescription: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new event or meeting scheduling record for a civic membership organization, subject to governor member/record verification and scope exclusion checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleCoordinationEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleCoordinationEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new event or meeting scheduling record for a civic membership organization, subject to governor member/record verification and scope exclusion checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} eventTitle
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [expectedAttendance]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [logisticsConfirmed]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} venueDescription
 */
export interface scheduleCoordinationEvent extends ActionDefinition<scheduleCoordinationEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleCoordinationEvent';
    description: 'Creates a new event or meeting scheduling record for a civic membership organization, subject to governor member/record verification and scope exclusion checks.';
    displayName: 'Schedule Coordination Event';
    modifiedEntities: {
      CoordinationEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleCoordinationEvent.ParamsDefinition;
    rid: 'ri.action.schedule-coordination-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-coordination-event';

    signatures: scheduleCoordinationEvent.Signatures;
  };
  apiName: 'scheduleCoordinationEvent';
  type: 'action';
  unsanitizedApiName: 'schedule-coordination-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleCoordinationEvent: scheduleCoordinationEvent = {
  apiName: 'scheduleCoordinationEvent',
  type: 'action',
  unsanitizedApiName: 'schedule-coordination-event',
  osdkMetadata: $osdkMetadata,
};
