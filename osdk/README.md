<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/jigen — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-jigen-v1`
- **Display Name**: Jigen Scene Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `jigenSceneOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `jigenSceneOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SceneDefinition` (PK: `entityId`) — A declarative 3D scene described in JSON format, containing hierarchical object relationships and rendering parameters.
- `SceneVertex` (PK: `entityId`) — A vertex node in the V-E-I graph model representing a scene object or entity.
- `SceneEdge` (PK: `entityId`) — An edge connecting two vertices in the V-E-I graph model, defining relationships between scene objects.
- `PhysicsWorld` (PK: `entityId`) — A physics simulation world instance using Bevy Rapier3D integration for collision, constraint, and force resolution.
- `DslProgram` (PK: `entityId`) — A parsed DSL program containing scene definitions, physics configurations, and rendering directives.
- `PerformanceBenchmark` (PK: `entityId`) — A recorded benchmark run measuring throughput, latency, and memory usage of the Jigen engine.
