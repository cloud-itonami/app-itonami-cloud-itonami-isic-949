import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateSafetyConcern {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concernDescription: {
      displayName: 'ConcernDescription';
      multiplicity: false;
      nullable: false;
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    escalationLevel: {
      displayName: 'EscalationLevel';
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
    humanReviewed: {
      displayName: 'HumanReviewed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reportedDate: {
      displayName: 'ReportedDate';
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
  };

  /**
   * Creates a safety or conduct escalation record that is permanently routed to human review. Cannot be auto-resolved by the actor.
   */
  export interface Params {
    readonly concernDescription: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationLevel: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly humanReviewed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reportedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a safety or conduct escalation record that is permanently routed to human review. Cannot be auto-resolved by the actor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateSafetyConcern.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateSafetyConcern.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a safety or conduct escalation record that is permanently routed to human review. Cannot be auto-resolved by the actor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} concernDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} escalationLevel
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [humanReviewed]
 * @param {ActionParam.PrimitiveType<"timestamp">} reportedDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateSafetyConcern extends ActionDefinition<escalateSafetyConcern.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateSafetyConcern';
    description: 'Creates a safety or conduct escalation record that is permanently routed to human review. Cannot be auto-resolved by the actor.';
    displayName: 'Escalate Safety Concern';
    modifiedEntities: {
      SafetyEscalation: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateSafetyConcern.ParamsDefinition;
    rid: 'ri.action.escalate-safety-concern';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-safety-concern';

    signatures: escalateSafetyConcern.Signatures;
  };
  apiName: 'escalateSafetyConcern';
  type: 'action';
  unsanitizedApiName: 'escalate-safety-concern';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateSafetyConcern: escalateSafetyConcern = {
  apiName: 'escalateSafetyConcern',
  type: 'action',
  unsanitizedApiName: 'escalate-safety-concern',
  osdkMetadata: $osdkMetadata,
};
