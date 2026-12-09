# AuthorizedWorkloads1

## Example Usage

```typescript
import { AuthorizedWorkloads1 } from "@vercel/sdk/models/createperimeterop.js";

let value: AuthorizedWorkloads1 = {
  ownerId: "<id>",
  projectId: "<id>",
  workloadType: "<value>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `ownerId`          | *string*           | :heavy_check_mark: | N/A                |
| `projectId`        | *string*           | :heavy_check_mark: | N/A                |
| `allProjects`      | *boolean*          | :heavy_minus_sign: | N/A                |
| `workloadType`     | *string*           | :heavy_check_mark: | N/A                |