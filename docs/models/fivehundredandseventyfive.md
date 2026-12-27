# FiveHundredAndSeventyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventyFive } from "@vercel/sdk/models/projectids2.js";

let value: FiveHundredAndSeventyFive = {
  projectId: "<id>",
  projectName: "<value>",
  snapshotId: "<id>",
  targetRegions: [],
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `projectId`        | *string*           | :heavy_check_mark: | N/A                |
| `projectName`      | *string*           | :heavy_check_mark: | N/A                |
| `snapshotId`       | *string*           | :heavy_check_mark: | N/A                |
| `targetRegions`    | *string*[]         | :heavy_check_mark: | N/A                |