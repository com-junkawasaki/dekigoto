<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/dekigoto — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-dekigoto-v1`
- **Display Name**: ActorDB Dekigoto Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `dekigotoActordbToRepositoryAnchor` -> `gov.RepositoryAnchor`, `dekigotoActordbToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 14 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorAggregate` (PK: `entityId`) — A single-writer actor that owns an append-only event log and enforces serializable state transitions.
- `EventRecord` (PK: `entityId`) — An immutable, append-only event in an actor's log with typed payload and metadata.
- `ProjectionView` (PK: `entityId`) — A query-driven read model that incrementally materializes state from actor event streams.
- `StorageBackend` (PK: `entityId`) — A pluggable persistence engine (LevelDB, RocksDB, etc.) backing actor event logs and projections.
- `SecurityPolicy` (PK: `entityId`) — An ABAC/RBAC policy governing access to actors, events, and projections with row-level security and column masking.
- `DemoApplication` (PK: `entityId`) — A reference application (Next.js, etc.) demonstrating ActorDB integration patterns.
