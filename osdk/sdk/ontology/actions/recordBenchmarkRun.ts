import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordBenchmarkRun {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    benchmarkName: {
      displayName: 'BenchmarkName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    latencyMs: {
      displayName: 'LatencyMs';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    memoryPeakBytes: {
      displayName: 'MemoryPeakBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    runTimestamp: {
      displayName: 'RunTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    throughputOpsPerSec: {
      displayName: 'ThroughputOpsPerSec';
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
   * Logs a new benchmark execution with throughput, latency, and memory metrics.
   */
  export interface Params {
    readonly benchmarkName: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly latencyMs: ActionParam.PrimitiveType<'double'>;

    readonly memoryPeakBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly runTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly throughputOpsPerSec: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a new benchmark execution with throughput, latency, and memory metrics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordBenchmarkRun.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordBenchmarkRun.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a new benchmark execution with throughput, latency, and memory metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} benchmarkName
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} latencyMs
 * @param {ActionParam.PrimitiveType<"integer">} [memoryPeakBytes]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [runTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} throughputOpsPerSec
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordBenchmarkRun extends ActionDefinition<recordBenchmarkRun.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordBenchmarkRun';
    description: 'Logs a new benchmark execution with throughput, latency, and memory metrics.';
    displayName: 'Record Benchmark Run';
    modifiedEntities: {
      PerformanceBenchmark: {
        created: true;
        modified: false;
      };
    };
    parameters: recordBenchmarkRun.ParamsDefinition;
    rid: 'ri.action.record-benchmark-run';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-benchmark-run';

    signatures: recordBenchmarkRun.Signatures;
  };
  apiName: 'recordBenchmarkRun';
  type: 'action';
  unsanitizedApiName: 'record-benchmark-run';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordBenchmarkRun: recordBenchmarkRun = {
  apiName: 'recordBenchmarkRun',
  type: 'action',
  unsanitizedApiName: 'record-benchmark-run',
  osdkMetadata: $osdkMetadata,
};
