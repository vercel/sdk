# CreateObservabilityQueryScope

Owner or project scope for the query. For a team: {"type":"owner","ownerId":"team_xxx"}. For one project: {"type":"project","ownerId":"team_xxx","projectIds":["prj_xxx"]}, where projectIds has one project ID or name. ownerId is the ID of the team of the request.

## Example Usage

```typescript
import { CreateObservabilityQueryScope } from "@vercel/sdk/models/createobservabilityqueryop.js";

let value: CreateObservabilityQueryScope = {};
```

## Fields

| Field       | Type        | Required    | Description |
| ----------- | ----------- | ----------- | ----------- |