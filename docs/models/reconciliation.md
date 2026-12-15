# Reconciliation

## Example Usage

```typescript
import { Reconciliation } from "@vercel/sdk/models/putpageintegrityconfigop.js";

let value: Reconciliation = {
  alreadyApproved: 5778.74,
  approved: 8239.49,
  awaitingContent: 8323.21,
  leftForReview: 6003,
  pattern: "<value>",
  skippedRejected: 6401.22,
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `alreadyApproved`  | *number*           | :heavy_check_mark: | N/A                |
| `approved`         | *number*           | :heavy_check_mark: | N/A                |
| `awaitingContent`  | *number*           | :heavy_check_mark: | N/A                |
| `leftForReview`    | *number*           | :heavy_check_mark: | N/A                |
| `pattern`          | *string*           | :heavy_check_mark: | N/A                |
| `skippedRejected`  | *number*           | :heavy_check_mark: | N/A                |