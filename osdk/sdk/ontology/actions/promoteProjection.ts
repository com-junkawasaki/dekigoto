import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteProjection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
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
    isMaterialized: {
      displayName: 'IsMaterialized';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastRefreshedAt: {
      displayName: 'LastRefreshedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    queryExpression: {
      displayName: 'QueryExpression';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    refreshLagMs: {
      displayName: 'RefreshLagMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
    viewName: {
      displayName: 'ViewName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Promote an on-demand projection to a materialized persistent view.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMaterialized: ActionParam.PrimitiveType<'boolean'>;

    readonly lastRefreshedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly queryExpression: ActionParam.PrimitiveType<'string'>;

    readonly refreshLagMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly viewName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promote an on-demand projection to a materialized persistent view.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteProjection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteProjection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promote an on-demand projection to a materialized persistent view.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isMaterialized
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRefreshedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} queryExpression
 * @param {ActionParam.PrimitiveType<"double">} [refreshLagMs]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} viewName
 */
export interface promoteProjection extends ActionDefinition<promoteProjection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteProjection';
    description: 'Promote an on-demand projection to a materialized persistent view.';
    displayName: 'Promote Projection';
    modifiedEntities: {
      ProjectionView: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteProjection.ParamsDefinition;
    rid: 'ri.action.promote-projection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-projection';

    signatures: promoteProjection.Signatures;
  };
  apiName: 'promoteProjection';
  type: 'action';
  unsanitizedApiName: 'promote-projection';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteProjection: promoteProjection = {
  apiName: 'promoteProjection',
  type: 'action',
  unsanitizedApiName: 'promote-projection',
  osdkMetadata: $osdkMetadata,
};
