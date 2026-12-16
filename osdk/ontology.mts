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

export const objActorAggregate = defineObject({
  apiName: "ActorAggregate",
  displayName: "Actor Aggregate",
  pluralDisplayName: "Actor Aggregates",
  description: "A single-writer actor that owns an append-only event log and enforces serializable state transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorType: str(),
    eventCount: int(),
    lastSequenceNumber: int(),
    isActive: bool(),
    lastModifiedAt: ts(),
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

export const objEventRecord = defineObject({
  apiName: "EventRecord",
  displayName: "Event Record",
  pluralDisplayName: "Event Records",
  description: "An immutable, append-only event in an actor's log with typed payload and metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventType: str(),
    payloadJson: str(),
    sequenceNumber: int(),
    jwsSignature: str(),
    occurredAt: ts(),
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

export const objProjectionView = defineObject({
  apiName: "ProjectionView",
  displayName: "Projection View",
  pluralDisplayName: "Projection Views",
  description: "A query-driven read model that incrementally materializes state from actor event streams.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    viewName: str(),
    queryExpression: str(),
    isMaterialized: bool(),
    refreshLagMs: dbl(),
    lastRefreshedAt: ts(),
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

export const objStorageBackend = defineObject({
  apiName: "StorageBackend",
  displayName: "Storage Backend",
  pluralDisplayName: "Storage Backends",
  description: "A pluggable persistence engine (LevelDB, RocksDB, etc.) backing actor event logs and projections.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    backendType: str(),
    diskSizeBytes: int(),
    compactionRatio: dbl(),
    isHealthy: bool(),
    provisionedAt: ts(),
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

export const objSecurityPolicy = defineObject({
  apiName: "SecurityPolicy",
  displayName: "Security Policy",
  pluralDisplayName: "Security Policys",
  description: "An ABAC/RBAC policy governing access to actors, events, and projections with row-level security and column masking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    accessMode: str(),
    mtlsRequired: bool(),
    columnMaskingEnabled: bool(),
    issuedAt: ts(),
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

export const objDemoApplication = defineObject({
  apiName: "DemoApplication",
  displayName: "Demo Application",
  pluralDisplayName: "Demo Applications",
  description: "A reference application (Next.js, etc.) demonstrating ActorDB integration patterns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appName: str(),
    framework: str(),
    language: str(),
    isDeployed: bool(),
    lastDeployedAt: ts(),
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

export const linkActorHasEvents = defineLink({
  apiName: "actorHasEvents",
  one: {
    object: objActorAggregate,
    metadata: {
      apiName: "events",
      displayName: "events",
      pluralDisplayName: "events",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEventRecord,
    metadata: {
      apiName: "actor",
      displayName: "actor",
      pluralDisplayName: "actor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectionConsumesActor = defineLink({
  apiName: "projectionConsumesActor",
  one: {
    object: objProjectionView,
    metadata: {
      apiName: "sourceActors",
      displayName: "sourceActors",
      pluralDisplayName: "sourceActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorAggregate,
    metadata: {
      apiName: "projection",
      displayName: "projection",
      pluralDisplayName: "projection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorUsesBackend = defineLink({
  apiName: "actorUsesBackend",
  one: {
    object: objActorAggregate,
    metadata: {
      apiName: "backends",
      displayName: "backends",
      pluralDisplayName: "backends",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageBackend,
    metadata: {
      apiName: "actor",
      displayName: "actor",
      pluralDisplayName: "actor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPolicyGovernsActor = defineLink({
  apiName: "policyGovernsActor",
  one: {
    object: objSecurityPolicy,
    metadata: {
      apiName: "governedActors",
      displayName: "governedActors",
      pluralDisplayName: "governedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorAggregate,
    metadata: {
      apiName: "policy",
      displayName: "policy",
      pluralDisplayName: "policy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDemoShowcasesActor = defineLink({
  apiName: "demoShowcasesActor",
  one: {
    object: objDemoApplication,
    metadata: {
      apiName: "showcasedActors",
      displayName: "showcasedActors",
      pluralDisplayName: "showcasedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorAggregate,
    metadata: {
      apiName: "demo",
      displayName: "demo",
      pluralDisplayName: "demo",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "dekigotoActordbToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "dekigotoActordbGovernedRecords",
      displayName: "dekigotoActordbGovernedRecords",
      pluralDisplayName: "dekigotoActordbGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorAggregate,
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
  apiName: "dekigotoActordbToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "dekigotoActordbDomainItems",
      displayName: "dekigotoActordbDomainItems",
      pluralDisplayName: "dekigotoActordbDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorAggregate,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAppendEvent = defineCreateObjectAction({
  objectType: objEventRecord,
  apiName: "append-event",
  displayName: "Append Event",
  description: "Append a new event to an actor's log with JWS signing and sequence validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventType: reqStr(),
    payloadJson: reqStr(),
    sequenceNumber: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteProjection = defineCreateObjectAction({
  objectType: objProjectionView,
  apiName: "promote-projection",
  displayName: "Promote Projection",
  description: "Promote an on-demand projection to a materialized persistent view.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    viewName: reqStr(),
    queryExpression: reqStr(),
    isMaterialized: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRotateSecurityPolicy = defineCreateObjectAction({
  objectType: objSecurityPolicy,
  apiName: "rotate-security-policy",
  displayName: "Rotate Security Policy",
  description: "Issue a new version of an ABAC/RBAC policy with updated access rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    accessMode: reqStr(),
    mtlsRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompactStorageBackend = defineCreateObjectAction({
  objectType: objStorageBackend,
  apiName: "compact-storage-backend",
  displayName: "Compact Storage Backend",
  description: "Trigger compaction on a storage backend to reclaim disk space.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    backendType: reqStr(),
    diskSizeBytes: reqInt(),
    compactionRatio: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployDemoApplication = defineCreateObjectAction({
  objectType: objDemoApplication,
  apiName: "deploy-demo-application",
  displayName: "Deploy Demo Application",
  description: "Deploy or redeploy a demo application against the ActorDB cluster.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    appName: reqStr(),
    framework: reqStr(),
    language: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
