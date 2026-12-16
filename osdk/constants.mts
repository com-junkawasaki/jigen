export const REPO_FULL_NAME = "com-junkawasaki/jigen" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-jigen-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.jigensceneontology" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiJigen" as const;
export const ONTOLOGY_DISPLAY_NAME = "Jigen Scene Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Jigen declarative 3D scene DSL covering scene definitions, graph topology, physics simulation, DSL parsing, and performance benchmarking." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "jigenSceneOntologyToRepositoryAnchor",
    "fromObject": "SceneDefinition",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "jigenSceneOntologyToCanonicalParent",
    "fromObject": "SceneDefinition",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/jigen-scene-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SceneDefinition": "entityId",
  "SceneVertex": "entityId",
  "SceneEdge": "entityId",
  "PhysicsWorld": "entityId",
  "DslProgram": "entityId",
  "PerformanceBenchmark": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-scene-definition": {
    "objectType": "SceneDefinition",
    "primaryKey": "entityId"
  },
  "register-scene-vertex": {
    "objectType": "SceneVertex",
    "primaryKey": "entityId"
  },
  "activate-physics-world": {
    "objectType": "PhysicsWorld",
    "primaryKey": "entityId"
  },
  "validate-dsl-program": {
    "objectType": "DslProgram",
    "primaryKey": "entityId"
  },
  "record-benchmark-run": {
    "objectType": "PerformanceBenchmark",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
