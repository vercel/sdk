# CreateDeploymentTriggers1

## Example Usage

```typescript
import { CreateDeploymentTriggers1 } from "@vercel/sdk/models/createdeploymentgitsourcedeploymentsresponse200applicationjsonresponsebody26type.js";

let value: CreateDeploymentTriggers1 = {
  consumer: "<value>",
  topic: "<value>",
  type: "queue/v1beta",
};
```

## Fields

| Field                 | Type                  | Required              | Description           |
| --------------------- | --------------------- | --------------------- | --------------------- |
| `consumer`            | *string*              | :heavy_check_mark:    | N/A                   |
| `initialDelaySeconds` | *number*              | :heavy_minus_sign:    | N/A                   |
| `maxConcurrency`      | *number*              | :heavy_minus_sign:    | N/A                   |
| `maxDeliveries`       | *number*              | :heavy_minus_sign:    | N/A                   |
| `retryAfterSeconds`   | *number*              | :heavy_minus_sign:    | N/A                   |
| `topic`               | *string*              | :heavy_check_mark:    | N/A                   |
| `type`                | *"queue/v1beta"*      | :heavy_check_mark:    | N/A                   |