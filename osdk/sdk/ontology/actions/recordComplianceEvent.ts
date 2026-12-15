import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordComplianceEvent {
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
    eventDate: {
      displayName: 'EventDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    eventDescription: {
      displayName: 'EventDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    eventId: {
      displayName: 'EventId';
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
    isResolved: {
      displayName: 'IsResolved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    memberId: {
      displayName: 'MemberId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resolutionDate: {
      displayName: 'ResolutionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Records a new compliance or non-compliance event against a member organization and rule.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eventDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly eventDescription: ActionParam.PrimitiveType<'string'>;

    readonly eventId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isResolved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memberId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resolutionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ruleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new compliance or non-compliance event against a member organization and rule.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordComplianceEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordComplianceEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new compliance or non-compliance event against a member organization and rule.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} eventDate
 * @param {ActionParam.PrimitiveType<"string">} eventDescription
 * @param {ActionParam.PrimitiveType<"string">} eventId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isResolved]
 * @param {ActionParam.PrimitiveType<"string">} [memberId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolutionDate]
 * @param {ActionParam.PrimitiveType<"string">} [ruleId]
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordComplianceEvent extends ActionDefinition<recordComplianceEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordComplianceEvent';
    description: 'Records a new compliance or non-compliance event against a member organization and rule.';
    displayName: 'Record Compliance Event';
    modifiedEntities: {
      ComplianceEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: recordComplianceEvent.ParamsDefinition;
    rid: 'ri.action.record-compliance-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-compliance-event';

    signatures: recordComplianceEvent.Signatures;
  };
  apiName: 'recordComplianceEvent';
  type: 'action';
  unsanitizedApiName: 'record-compliance-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordComplianceEvent: recordComplianceEvent = {
  apiName: 'recordComplianceEvent',
  type: 'action',
  unsanitizedApiName: 'record-compliance-event',
  osdkMetadata: $osdkMetadata,
};
