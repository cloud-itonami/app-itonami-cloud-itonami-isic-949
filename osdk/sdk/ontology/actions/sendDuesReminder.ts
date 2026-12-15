import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sendDuesReminder {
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reconciliationStatus: {
      displayName: 'ReconciliationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reminderDate: {
      displayName: 'ReminderDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    reminderSent: {
      displayName: 'ReminderSent';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Marks a dues logistics record as having a reminder sent. Proposes only — does not alter financial amounts or waivers.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reconciliationStatus: ActionParam.PrimitiveType<'string'>;

    readonly reminderDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly reminderSent: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a dues logistics record as having a reminder sent. Proposes only — does not alter financial amounts or waivers.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sendDuesReminder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sendDuesReminder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a dues logistics record as having a reminder sent. Proposes only — does not alter financial amounts or waivers.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} reconciliationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} reminderDate
 * @param {ActionParam.PrimitiveType<"boolean">} reminderSent
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface sendDuesReminder extends ActionDefinition<sendDuesReminder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sendDuesReminder';
    description: 'Marks a dues logistics record as having a reminder sent. Proposes only — does not alter financial amounts or waivers.';
    displayName: 'Send Dues Reminder';
    modifiedEntities: {
      DuesLogisticsRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: sendDuesReminder.ParamsDefinition;
    rid: 'ri.action.send-dues-reminder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'send-dues-reminder';

    signatures: sendDuesReminder.Signatures;
  };
  apiName: 'sendDuesReminder';
  type: 'action';
  unsanitizedApiName: 'send-dues-reminder';
  osdkMetadata: typeof $osdkMetadata;
}

export const sendDuesReminder: sendDuesReminder = {
  apiName: 'sendDuesReminder',
  type: 'action',
  unsanitizedApiName: 'send-dues-reminder',
  osdkMetadata: $osdkMetadata,
};
