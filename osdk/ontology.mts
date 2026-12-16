import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSceneDefinition = defineObject({
  apiName: "SceneDefinition",
  displayName: "Scene Definition",
  pluralDisplayName: "Scene Definitions",
  description: "A declarative 3D scene described in JSON format, containing hierarchical object relationships and rendering parameters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneName: str(),
    version: str(),
    isActive: bool(),
    objectCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSceneVertex = defineObject({
  apiName: "SceneVertex",
  displayName: "Scene Vertex",
  pluralDisplayName: "Scene Vertexs",
  description: "A vertex node in the V-E-I graph model representing a scene object or entity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vertexLabel: str(),
    positionX: dbl(),
    positionY: dbl(),
    positionZ: dbl(),
    isStatic: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSceneEdge = defineObject({
  apiName: "SceneEdge",
  displayName: "Scene Edge",
  pluralDisplayName: "Scene Edges",
  description: "An edge connecting two vertices in the V-E-I graph model, defining relationships between scene objects.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    edgeType: str(),
    weight: dbl(),
    isDirected: bool(),
    lastModified: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicsWorld = defineObject({
  apiName: "PhysicsWorld",
  displayName: "Physics World",
  pluralDisplayName: "Physics Worlds",
  description: "A physics simulation world instance using Bevy Rapier3D integration for collision, constraint, and force resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gravityStrength: dbl(),
    timeStep: dbl(),
    solverIterations: int(),
    isPaused: bool(),
    lastTick: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDslProgram = defineObject({
  apiName: "DslProgram",
  displayName: "DSL Program",
  pluralDisplayName: "DSL Programs",
  description: "A parsed DSL program containing scene definitions, physics configurations, and rendering directives.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    programSource: str(),
    parseStatus: str(),
    diagnosticCount: int(),
    compiledAt: ts(),
    isValid: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPerformanceBenchmark = defineObject({
  apiName: "PerformanceBenchmark",
  displayName: "Performance Benchmark",
  pluralDisplayName: "Performance Benchmarks",
  description: "A recorded benchmark run measuring throughput, latency, and memory usage of the Jigen engine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    benchmarkName: str(),
    throughputOpsPerSec: dbl(),
    latencyMs: dbl(),
    memoryPeakBytes: int(),
    runTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSceneContainsVertex = defineLink({
  apiName: "sceneContainsVertex",
  one: {
    object: objSceneDefinition,
    metadata: {
      apiName: "sceneVertices",
      displayName: "sceneVertices",
      pluralDisplayName: "sceneVertices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSceneVertex,
    metadata: {
      apiName: "parentScene",
      displayName: "parentScene",
      pluralDisplayName: "parentScene",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVertexConnectedByEdge = defineLink({
  apiName: "vertexConnectedByEdge",
  one: {
    object: objSceneVertex,
    metadata: {
      apiName: "connectedEdges",
      displayName: "connectedEdges",
      pluralDisplayName: "connectedEdges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSceneEdge,
    metadata: {
      apiName: "sourceVertex",
      displayName: "sourceVertex",
      pluralDisplayName: "sourceVertex",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSceneSimulatedByWorld = defineLink({
  apiName: "sceneSimulatedByWorld",
  one: {
    object: objSceneDefinition,
    metadata: {
      apiName: "physicsWorlds",
      displayName: "physicsWorlds",
      pluralDisplayName: "physicsWorlds",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicsWorld,
    metadata: {
      apiName: "simulatedScene",
      displayName: "simulatedScene",
      pluralDisplayName: "simulatedScene",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProgramDefinesScene = defineLink({
  apiName: "programDefinesScene",
  one: {
    object: objDslProgram,
    metadata: {
      apiName: "definedScenes",
      displayName: "definedScenes",
      pluralDisplayName: "definedScenes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSceneDefinition,
    metadata: {
      apiName: "sourceProgram",
      displayName: "sourceProgram",
      pluralDisplayName: "sourceProgram",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorldMeasuredByBenchmark = defineLink({
  apiName: "worldMeasuredByBenchmark",
  one: {
    object: objPhysicsWorld,
    metadata: {
      apiName: "benchmarks",
      displayName: "benchmarks",
      pluralDisplayName: "benchmarks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPerformanceBenchmark,
    metadata: {
      apiName: "measuredWorld",
      displayName: "measuredWorld",
      pluralDisplayName: "measuredWorld",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "jigenSceneOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "jigenSceneOntologyGovernedRecords",
      displayName: "jigenSceneOntologyGovernedRecords",
      pluralDisplayName: "jigenSceneOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSceneDefinition,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "jigenSceneOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "jigenSceneOntologyDomainItems",
      displayName: "jigenSceneOntologyDomainItems",
      pluralDisplayName: "jigenSceneOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSceneDefinition,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateSceneDefinition = defineCreateObjectAction({
  objectType: objSceneDefinition,
  apiName: "create-scene-definition",
  displayName: "Create Scene Definition",
  description: "Creates a new scene definition with initial object hierarchy and rendering parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sceneName: reqStr(),
    version: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterSceneVertex = defineCreateObjectAction({
  objectType: objSceneVertex,
  apiName: "register-scene-vertex",
  displayName: "Register Scene Vertex",
  description: "Registers a new vertex node in the V-E-I graph with 3D position and static/dynamic flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vertexLabel: reqStr(),
    positionX: reqDbl(),
    positionY: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivatePhysicsWorld = defineCreateObjectAction({
  objectType: objPhysicsWorld,
  apiName: "activate-physics-world",
  displayName: "Activate Physics World",
  description: "Resumes simulation on a paused physics world, advancing the Rapier3D solver.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gravityStrength: reqDbl(),
    timeStep: reqDbl(),
    solverIterations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateDslProgram = defineCreateObjectAction({
  objectType: objDslProgram,
  apiName: "validate-dsl-program",
  displayName: "Validate DSL Program",
  description: "Runs the DSL parser against a program source and updates parse status and diagnostics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    programSource: reqStr(),
    parseStatus: reqStr(),
    diagnosticCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordBenchmarkRun = defineCreateObjectAction({
  objectType: objPerformanceBenchmark,
  apiName: "record-benchmark-run",
  displayName: "Record Benchmark Run",
  description: "Logs a new benchmark execution with throughput, latency, and memory metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    benchmarkName: reqStr(),
    throughputOpsPerSec: reqDbl(),
    latencyMs: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
