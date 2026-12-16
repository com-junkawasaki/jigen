import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activatePhysicsWorld {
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
    gravityStrength: {
      displayName: 'GravityStrength';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isPaused: {
      displayName: 'IsPaused';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastTick: {
      displayName: 'LastTick';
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
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    solverIterations: {
      displayName: 'SolverIterations';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    timeStep: {
      displayName: 'TimeStep';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Resumes simulation on a paused physics world, advancing the Rapier3D solver.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gravityStrength: ActionParam.PrimitiveType<'double'>;

    readonly isPaused?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastTick?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly solverIterations: ActionParam.PrimitiveType<'integer'>;

    readonly timeStep: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Resumes simulation on a paused physics world, advancing the Rapier3D solver.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activatePhysicsWorld.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activatePhysicsWorld.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Resumes simulation on a paused physics world, advancing the Rapier3D solver.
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
 * @param {ActionParam.PrimitiveType<"double">} gravityStrength
 * @param {ActionParam.PrimitiveType<"boolean">} [isPaused]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastTick]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} solverIterations
 * @param {ActionParam.PrimitiveType<"double">} timeStep
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activatePhysicsWorld extends ActionDefinition<activatePhysicsWorld.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activatePhysicsWorld';
    description: 'Resumes simulation on a paused physics world, advancing the Rapier3D solver.';
    displayName: 'Activate Physics World';
    modifiedEntities: {
      PhysicsWorld: {
        created: true;
        modified: false;
      };
    };
    parameters: activatePhysicsWorld.ParamsDefinition;
    rid: 'ri.action.activate-physics-world';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-physics-world';

    signatures: activatePhysicsWorld.Signatures;
  };
  apiName: 'activatePhysicsWorld';
  type: 'action';
  unsanitizedApiName: 'activate-physics-world';
  osdkMetadata: typeof $osdkMetadata;
}

export const activatePhysicsWorld: activatePhysicsWorld = {
  apiName: 'activatePhysicsWorld',
  type: 'action',
  unsanitizedApiName: 'activate-physics-world',
  osdkMetadata: $osdkMetadata,
};
