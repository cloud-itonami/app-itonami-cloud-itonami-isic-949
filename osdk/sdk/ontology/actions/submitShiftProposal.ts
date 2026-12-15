import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitShiftProposal {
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
    proposalStatus: {
      displayName: 'ProposalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposedDate: {
      displayName: 'ProposedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    shiftEnd: {
      displayName: 'ShiftEnd';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shiftStart: {
      displayName: 'ShiftStart';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedBy: {
      displayName: 'SubmittedBy';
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
   * Submits a non-binding staff shift scheduling proposal. All proposals are subject to the three permanent governor hard checks and are never auto-committed.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly shiftEnd: ActionParam.PrimitiveType<'string'>;

    readonly shiftStart: ActionParam.PrimitiveType<'string'>;

    readonly submittedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a non-binding staff shift scheduling proposal. All proposals are subject to the three permanent governor hard checks and are never auto-committed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitShiftProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitShiftProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a non-binding staff shift scheduling proposal. All proposals are subject to the three permanent governor hard checks and are never auto-committed.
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
 * @param {ActionParam.PrimitiveType<"string">} [proposalStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedDate
 * @param {ActionParam.PrimitiveType<"string">} shiftEnd
 * @param {ActionParam.PrimitiveType<"string">} shiftStart
 * @param {ActionParam.PrimitiveType<"string">} [submittedBy]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitShiftProposal extends ActionDefinition<submitShiftProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitShiftProposal';
    description: 'Submits a non-binding staff shift scheduling proposal. All proposals are subject to the three permanent governor hard checks and are never auto-committed.';
    displayName: 'Submit Shift Proposal';
    modifiedEntities: {
      ShiftProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitShiftProposal.ParamsDefinition;
    rid: 'ri.action.submit-shift-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-shift-proposal';

    signatures: submitShiftProposal.Signatures;
  };
  apiName: 'submitShiftProposal';
  type: 'action';
  unsanitizedApiName: 'submit-shift-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitShiftProposal: submitShiftProposal = {
  apiName: 'submitShiftProposal',
  type: 'action',
  unsanitizedApiName: 'submit-shift-proposal',
  osdkMetadata: $osdkMetadata,
};
