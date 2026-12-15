import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateMemberOrganizationStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualRevenueEur: {
      displayName: 'AnnualRevenueEur';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    joinDate: {
      displayName: 'JoinDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    memberId: {
      displayName: 'MemberId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    membershipTier: {
      displayName: 'MembershipTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    organizationName: {
      displayName: 'OrganizationName';
      multiplicity: false;
      nullable: false;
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
   * Updates the active status or membership tier of a member organization.
   */
  export interface Params {
    readonly annualRevenueEur?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly joinDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly memberId: ActionParam.PrimitiveType<'string'>;

    readonly membershipTier: ActionParam.PrimitiveType<'string'>;

    readonly organizationName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the active status or membership tier of a member organization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateMemberOrganizationStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateMemberOrganizationStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the active status or membership tier of a member organization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [annualRevenueEur]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} joinDate
 * @param {ActionParam.PrimitiveType<"string">} memberId
 * @param {ActionParam.PrimitiveType<"string">} membershipTier
 * @param {ActionParam.PrimitiveType<"string">} organizationName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateMemberOrganizationStatus extends ActionDefinition<updateMemberOrganizationStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateMemberOrganizationStatus';
    description: 'Updates the active status or membership tier of a member organization.';
    displayName: 'Update Member Organization Status';
    modifiedEntities: {
      MemberOrganization: {
        created: true;
        modified: false;
      };
    };
    parameters: updateMemberOrganizationStatus.ParamsDefinition;
    rid: 'ri.action.update-member-organization-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-member-organization-status';

    signatures: updateMemberOrganizationStatus.Signatures;
  };
  apiName: 'updateMemberOrganizationStatus';
  type: 'action';
  unsanitizedApiName: 'update-member-organization-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateMemberOrganizationStatus: updateMemberOrganizationStatus = {
  apiName: 'updateMemberOrganizationStatus',
  type: 'action',
  unsanitizedApiName: 'update-member-organization-status',
  osdkMetadata: $osdkMetadata,
};
