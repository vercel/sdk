# AuthorizedWorkloads2

## Example Usage

```typescript
import { AuthorizedWorkloads2 } from "@vercel/sdk/models/createperimeterop.js";

let value: AuthorizedWorkloads2 = {
  ownerId: "<id>",
  allProjects: false,
  workloadType: "<value>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `ownerId`          | *string*           | :heavy_check_mark: | N/A                |
| `projectId`        | *string*           | :heavy_minus_sign: | N/A                |
| `allProjects`      | *boolean*          | :heavy_check_mark: | N/A                |
| `workloadType`     | *string*           | :heavy_check_mark: | N/A                |