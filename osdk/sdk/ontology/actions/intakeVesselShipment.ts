import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace intakeVesselShipment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    billOfLadingRef: {
      displayName: 'BillOfLadingRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cargoType: {
      displayName: 'CargoType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cargoVolumeCubicMeters: {
      displayName: 'CargoVolumeCubicMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationPort: {
      displayName: 'DestinationPort';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    originPort: {
      displayName: 'OriginPort';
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
   * Create a new vessel shipment record from bill-of-lading data, validating cargo type and volume against vessel capacity.
   */
  export interface Params {
    readonly billOfLadingRef: ActionParam.PrimitiveType<'string'>;

    readonly cargoType: ActionParam.PrimitiveType<'string'>;

    readonly cargoVolumeCubicMeters: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationPort?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly originPort?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new vessel shipment record from bill-of-lading data, validating cargo type and volume against vessel capacity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: intakeVesselShipment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<intakeVesselShipment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new vessel shipment record from bill-of-lading data, validating cargo type and volume against vessel capacity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} billOfLadingRef
 * @param {ActionParam.PrimitiveType<"string">} cargoType
 * @param {ActionParam.PrimitiveType<"double">} cargoVolumeCubicMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [destinationPort]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [originPort]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface intakeVesselShipment extends ActionDefinition<intakeVesselShipment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'intakeVesselShipment';
    description: 'Create a new vessel shipment record from bill-of-lading data, validating cargo type and volume against vessel capacity.';
    displayName: 'Intake Vessel Shipment';
    modifiedEntities: {
      VesselShipment: {
        created: true;
        modified: false;
      };
    };
    parameters: intakeVesselShipment.ParamsDefinition;
    rid: 'ri.action.intake-vessel-shipment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'intake-vessel-shipment';

    signatures: intakeVesselShipment.Signatures;
  };
  apiName: 'intakeVesselShipment';
  type: 'action';
  unsanitizedApiName: 'intake-vessel-shipment';
  osdkMetadata: typeof $osdkMetadata;
}

export const intakeVesselShipment: intakeVesselShipment = {
  apiName: 'intakeVesselShipment',
  type: 'action',
  unsanitizedApiName: 'intake-vessel-shipment',
  osdkMetadata: $osdkMetadata,
};
