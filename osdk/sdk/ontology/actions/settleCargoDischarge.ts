import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleCargoDischarge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dischargedVolumeCubicMeters: {
      displayName: 'DischargedVolumeCubicMeters';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    dischargeTimestamp: {
      displayName: 'DischargeTimestamp';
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
    qualityGrade: {
      displayName: 'QualityGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settlementAmount: {
      displayName: 'SettlementAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    settlementConfirmed: {
      displayName: 'SettlementConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    settlementCurrency: {
      displayName: 'SettlementCurrency';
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
   * Record cargo discharge quantities, quality metrics, and initiate financial settlement for a completed voyage.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dischargedVolumeCubicMeters: ActionParam.PrimitiveType<'double'>;

    readonly dischargeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly qualityGrade: ActionParam.PrimitiveType<'string'>;

    readonly settlementAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly settlementConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly settlementCurrency?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record cargo discharge quantities, quality metrics, and initiate financial settlement for a completed voyage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleCargoDischarge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleCargoDischarge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record cargo discharge quantities, quality metrics, and initiate financial settlement for a completed voyage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} dischargedVolumeCubicMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} dischargeTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} qualityGrade
 * @param {ActionParam.PrimitiveType<"double">} [settlementAmount]
 * @param {ActionParam.PrimitiveType<"boolean">} [settlementConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} [settlementCurrency]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleCargoDischarge extends ActionDefinition<settleCargoDischarge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleCargoDischarge';
    description: 'Record cargo discharge quantities, quality metrics, and initiate financial settlement for a completed voyage.';
    displayName: 'Settle Cargo Discharge';
    modifiedEntities: {
      DischargeSettlement: {
        created: true;
        modified: false;
      };
    };
    parameters: settleCargoDischarge.ParamsDefinition;
    rid: 'ri.action.settle-cargo-discharge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-cargo-discharge';

    signatures: settleCargoDischarge.Signatures;
  };
  apiName: 'settleCargoDischarge';
  type: 'action';
  unsanitizedApiName: 'settle-cargo-discharge';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleCargoDischarge: settleCargoDischarge = {
  apiName: 'settleCargoDischarge',
  type: 'action',
  unsanitizedApiName: 'settle-cargo-discharge',
  osdkMetadata: $osdkMetadata,
};
