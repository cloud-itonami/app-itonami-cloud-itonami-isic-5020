import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchLadenVoyage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departureTimestamp: {
      displayName: 'DepartureTimestamp';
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
    estimatedArrivalTimestamp: {
      displayName: 'EstimatedArrivalTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fuelConsumedTonnes: {
      displayName: 'FuelConsumedTonnes';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ladenDraftMeters: {
      displayName: 'LadenDraftMeters';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    voyageNumber: {
      displayName: 'VoyageNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    voyageStatus: {
      displayName: 'VoyageStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Dispatch a laden voyage for a shipment that has passed regulatory assessment, recording departure and estimated arrival.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departureTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedArrivalTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fuelConsumedTonnes?: ActionParam.PrimitiveType<'double'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ladenDraftMeters?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voyageNumber: ActionParam.PrimitiveType<'string'>;

    readonly voyageStatus?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatch a laden voyage for a shipment that has passed regulatory assessment, recording departure and estimated arrival.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchLadenVoyage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchLadenVoyage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatch a laden voyage for a shipment that has passed regulatory assessment, recording departure and estimated arrival.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} departureTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} estimatedArrivalTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [fuelConsumedTonnes]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [ladenDraftMeters]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} voyageNumber
 * @param {ActionParam.PrimitiveType<"string">} [voyageStatus]
 */
export interface dispatchLadenVoyage extends ActionDefinition<dispatchLadenVoyage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchLadenVoyage';
    description: 'Dispatch a laden voyage for a shipment that has passed regulatory assessment, recording departure and estimated arrival.';
    displayName: 'Dispatch Laden Voyage';
    modifiedEntities: {
      LadenVoyage: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchLadenVoyage.ParamsDefinition;
    rid: 'ri.action.dispatch-laden-voyage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-laden-voyage';

    signatures: dispatchLadenVoyage.Signatures;
  };
  apiName: 'dispatchLadenVoyage';
  type: 'action';
  unsanitizedApiName: 'dispatch-laden-voyage';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchLadenVoyage: dispatchLadenVoyage = {
  apiName: 'dispatchLadenVoyage',
  type: 'action',
  unsanitizedApiName: 'dispatch-laden-voyage',
  osdkMetadata: $osdkMetadata,
};
