export const REPO_FULL_NAME = "com-junkawasaki/dekigoto" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-dekigoto-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.dekigotoactordb" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiDekigoto" as const;
export const ONTOLOGY_DISPLAY_NAME = "ActorDB Dekigoto Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ActorDB's actor-based event-sourced database model with incremental view maintenance, zero-trust messaging, and multi-backend storage." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "dekigotoActordbToRepositoryAnchor",
    "fromObject": "ActorAggregate",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "dekigotoActordbToCanonicalParent",
    "fromObject": "ActorAggregate",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 14 as const;
export const SDK_PACKAGE_NAME = "@itonami/dekigoto-actordb-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorAggregate": "entityId",
  "EventRecord": "entityId",
  "ProjectionView": "entityId",
  "StorageBackend": "entityId",
  "SecurityPolicy": "entityId",
  "DemoApplication": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "append-event": {
    "objectType": "EventRecord",
    "primaryKey": "entityId"
  },
  "promote-projection": {
    "objectType": "ProjectionView",
    "primaryKey": "entityId"
  },
  "rotate-security-policy": {
    "objectType": "SecurityPolicy",
    "primaryKey": "entityId"
  },
  "compact-storage-backend": {
    "objectType": "StorageBackend",
    "primaryKey": "entityId"
  },
  "deploy-demo-application": {
    "objectType": "DemoApplication",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
