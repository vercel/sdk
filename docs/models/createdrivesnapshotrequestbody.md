# CreateDriveSnapshotRequestBody

## Example Usage

```typescript
import { CreateDriveSnapshotRequestBody } from "@vercel/sdk/models/createdrivesnapshotop.js";

let value: CreateDriveSnapshotRequestBody = {
  name: "backup",
  projectId: "prj_abc123",
};
```

## Fields

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      | Example                                                                                                          |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `name`                                                                                                           | *string*                                                                                                         | :heavy_check_mark:                                                                                               | Snapshot name, unique within the drive.                                                                          | backup                                                                                                           |
| `projectId`                                                                                                      | *string*                                                                                                         | :heavy_minus_sign:                                                                                               | The project ID or name associated with the drive. Required unless using a Vercel OIDC token scoped to a project. | prj_abc123                                                                                                       |