# GetRollingReleaseHealthChecksRequest

## Example Usage

```typescript
import { GetRollingReleaseHealthChecksRequest } from "@vercel/sdk/models/getrollingreleasehealthchecksop.js";

let value: GetRollingReleaseHealthChecksRequest = {
  idOrName: "<value>",
  releaseId: "rel_abc123",
  stageIndex: 0,
  limit: 20,
  until: 21,
  teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  slug: "my-team-url-slug",
};
```

## Fields

| Field                                                                                                 | Type                                                                                                  | Required                                                                                              | Description                                                                                           | Example                                                                                               |
| ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `idOrName`                                                                                            | *string*                                                                                              | :heavy_check_mark:                                                                                    | Project ID or project name (URL-encoded)                                                              |                                                                                                       |
| `releaseId`                                                                                           | *string*                                                                                              | :heavy_check_mark:                                                                                    | The rolling release v2 release identifier                                                             | rel_abc123                                                                                            |
| `stageIndex`                                                                                          | *number*                                                                                              | :heavy_check_mark:                                                                                    | The 0-based index into the release's stages                                                           | 0                                                                                                     |
| `limit`                                                                                               | *number*                                                                                              | :heavy_minus_sign:                                                                                    | Maximum number of health checks to return (max 100)                                                   | 20                                                                                                    |
| `until`                                                                                               | *number*                                                                                              | :heavy_minus_sign:                                                                                    | Get health checks with a healthCheckNumber below this one. Use the `next` value of the previous page. | 21                                                                                                    |
| `teamId`                                                                                              | *string*                                                                                              | :heavy_minus_sign:                                                                                    | The Team identifier to perform the request on behalf of.                                              | team_1a2b3c4d5e6f7g8h9i0j1k2l                                                                         |
| `slug`                                                                                                | *string*                                                                                              | :heavy_minus_sign:                                                                                    | The Team slug to perform the request on behalf of.                                                    | my-team-url-slug                                                                                      |