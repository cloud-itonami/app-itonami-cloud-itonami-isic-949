import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace requestSupplyItem {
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
    itemName: {
      displayName: 'ItemName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procurementStatus: {
      displayName: 'ProcurementStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityNeeded: {
      displayName: 'QuantityNeeded';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    requestDate: {
      displayName: 'RequestDate';
      multiplicity: false;
      nullable: true;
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
   * Creates a non-content consumable supply coordination request linked to an event, with procurement status tracking.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly itemName: ActionParam.PrimitiveType<'string'>;

    readonly procurementStatus: ActionParam.PrimitiveType<'string'>;

    readonly quantityNeeded: ActionParam.PrimitiveType<'integer'>;

    readonly requestDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a non-content consumable supply coordination request linked to an event, with procurement status tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: requestSupplyItem.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<requestSupplyItem.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a non-content consumable supply coordination request linked to an event, with procurement status tracking.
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
 * @param {ActionParam.PrimitiveType<"string">} itemName
 * @param {ActionParam.PrimitiveType<"string">} procurementStatus
 * @param {ActionParam.PrimitiveType<"integer">} quantityNeeded
 * @param {ActionParam.PrimitiveType<"timestamp">} [requestDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface requestSupplyItem extends ActionDefinition<requestSupplyItem.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'requestSupplyItem';
    description: 'Creates a non-content consumable supply coordination request linked to an event, with procurement status tracking.';
    displayName: 'Request Supply Item';
    modifiedEntities: {
      SupplyCoordinationItem: {
        created: true;
        modified: false;
      };
    };
    parameters: requestSupplyItem.ParamsDefinition;
    rid: 'ri.action.request-supply-item';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'request-supply-item';

    signatures: requestSupplyItem.Signatures;
  };
  apiName: 'requestSupplyItem';
  type: 'action';
  unsanitizedApiName: 'request-supply-item';
  osdkMetadata: typeof $osdkMetadata;
}

export const requestSupplyItem: requestSupplyItem = {
  apiName: 'requestSupplyItem',
  type: 'action',
  unsanitizedApiName: 'request-supply-item',
  osdkMetadata: $osdkMetadata,
};
