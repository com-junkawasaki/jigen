import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSceneVertex {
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
    isStatic: {
      displayName: 'IsStatic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    positionX: {
      displayName: 'PositionX';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    positionY: {
      displayName: 'PositionY';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    positionZ: {
      displayName: 'PositionZ';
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
    vertexLabel: {
      displayName: 'VertexLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new vertex node in the V-E-I graph with 3D position and static/dynamic flag.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStatic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly positionX: ActionParam.PrimitiveType<'double'>;

    readonly positionY: ActionParam.PrimitiveType<'double'>;

    readonly positionZ?: ActionParam.PrimitiveType<'double'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vertexLabel: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new vertex node in the V-E-I graph with 3D position and static/dynamic flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSceneVertex.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSceneVertex.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new vertex node in the V-E-I graph with 3D position and static/dynamic flag.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isStatic]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} positionX
 * @param {ActionParam.PrimitiveType<"double">} positionY
 * @param {ActionParam.PrimitiveType<"double">} [positionZ]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vertexLabel
 */
export interface registerSceneVertex extends ActionDefinition<registerSceneVertex.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSceneVertex';
    description: 'Registers a new vertex node in the V-E-I graph with 3D position and static/dynamic flag.';
    displayName: 'Register Scene Vertex';
    modifiedEntities: {
      SceneVertex: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSceneVertex.ParamsDefinition;
    rid: 'ri.action.register-scene-vertex';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-scene-vertex';

    signatures: registerSceneVertex.Signatures;
  };
  apiName: 'registerSceneVertex';
  type: 'action';
  unsanitizedApiName: 'register-scene-vertex';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSceneVertex: registerSceneVertex = {
  apiName: 'registerSceneVertex',
  type: 'action',
  unsanitizedApiName: 'register-scene-vertex',
  osdkMetadata: $osdkMetadata,
};
