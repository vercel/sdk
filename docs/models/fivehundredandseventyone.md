# FiveHundredAndSeventyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventyOne } from "@vercel/sdk/models/fivehundredandseven.js";

let value: FiveHundredAndSeventyOne = {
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