# GetDriveFsCapabilitiesRequest

## Example Usage

```typescript
import { GetDriveFsCapabilitiesRequest } from "@vercel/sdk/models/getdrivefscapabilitiesop.js";

let value: GetDriveFsCapabilitiesRequest = {
  name: "workspace",
  projectId: "prj_abc123",
  ref: "head",
  teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  slug: "my-team-url-slug",
};
```

## Fields

| Field                                                                                               | Type                                                                                                | Required                                                                                            | Description                                                                                         | Example                                                                                             |
| --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `name`                                                                                              | *string*                                                                                            | :heavy_check_mark:                                                                                  | The drive name.                                                                                     | workspace                                                                                           |
| `projectId`                                                                                         | *string*                                                                                            | :heavy_minus_sign:                                                                                  | The project ID or name of the drive. Required unless using a Vercel OIDC token scoped to a project. | prj_abc123                                                                                          |
| `ref`                                                                                               | *string*                                                                                            | :heavy_minus_sign:                                                                                  | `head`, the default, or a drive snapshot ID.                                                        | head                                                                                                |
| `teamId`                                                                                            | *string*                                                                                            | :heavy_minus_sign:                                                                                  | The Team identifier to perform the request on behalf of.                                            | team_1a2b3c4d5e6f7g8h9i0j1k2l                                                                       |
| `slug`                                                                                              | *string*                                                                                            | :heavy_minus_sign:                                                                                  | The Team slug to perform the request on behalf of.                                                  | my-team-url-slug                                                                                    |