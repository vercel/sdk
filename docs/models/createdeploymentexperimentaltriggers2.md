# CreateDeploymentExperimentalTriggers2

## Example Usage

```typescript
import { CreateDeploymentExperimentalTriggers2 } from "@vercel/sdk/models/createdeploymentgitsourcedeploymentsresponse200applicationjsonresponsebody26type.js";

let value: CreateDeploymentExperimentalTriggers2 = {
  topic: "<value>",
  type: "queue/v2beta",
};
```

## Fields

| Field                 | Type                  | Required              | Description           |
| --------------------- | --------------------- | --------------------- | --------------------- |
| `initialDelaySeconds` | *number*              | :heavy_minus_sign:    | N/A                   |
| `maxConcurrency`      | *number*              | :heavy_minus_sign:    | N/A                   |
| `maxDeliveries`       | *number*              | :heavy_minus_sign:    | N/A                   |
| `retryAfterSeconds`   | *number*              | :heavy_minus_sign:    | N/A                   |
| `topic`               | *string*              | :heavy_check_mark:    | N/A                   |
| `type`                | *"queue/v2beta"*      | :heavy_check_mark:    | N/A                   |