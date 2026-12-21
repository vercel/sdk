# ReadDriveFsFileRequest

## Example Usage

```typescript
import { ReadDriveFsFileRequest } from "@vercel/sdk/models/readdrivefsfileop.js";

let value: ReadDriveFsFileRequest = {
  name: "workspace",
  projectId: "prj_abc123",
  ref: "drive_snap_abc123",
  path: "/data/report.csv",
  teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  slug: "my-team-url-slug",
};
```

## Fields

| Field                                                                                               | Type                                                                                                | Required                                                                                            | Description                                                                                         | Example                                                                                             |
| --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `name`                                                                                              | *string*                                                                                            | :heavy_check_mark:                                                                                  | The drive name.                                                                                     | workspace                                                                                           |
| `projectId`                                                                                         | *string*                                                                                            | :heavy_minus_sign:                                                                                  | The project ID or name of the drive. Required unless using a Vercel OIDC token scoped to a project. | prj_abc123                                                                                          |
| `ref`                                                                                               | *string*                                                                                            | :heavy_minus_sign:                                                                                  | `head`, the default, or a drive snapshot ID.                                                        | drive_snap_abc123                                                                                   |
| `path`                                                                                              | *string*                                                                                            | :heavy_check_mark:                                                                                  | Absolute path of the file from the root of the drive.                                               | /data/report.csv                                                                                    |
| `teamId`                                                                                            | *string*                                                                                            | :heavy_minus_sign:                                                                                  | The Team identifier to perform the request on behalf of.                                            | team_1a2b3c4d5e6f7g8h9i0j1k2l                                                                       |
| `slug`                                                                                              | *string*                                                                                            | :heavy_minus_sign:                                                                                  | The Team slug to perform the request on behalf of.                                                  | my-team-url-slug                                                                                    |