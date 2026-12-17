# Payload2

The payload of the event, if requested.

## Example Usage

```typescript
import { Payload2 } from "@vercel/sdk/models/userevent.js";

let value: Payload2 = {
  policyId: "<id>",
  projectId: "<id>",
  projectName: "<value>",
};
```

## Fields

| Field                      | Type                       | Required                   | Description                |
| -------------------------- | -------------------------- | -------------------------- | -------------------------- |
| `actAsReferences`          | *models.ActAsReferences*[] | :heavy_minus_sign:         | N/A                        |
| `policyId`                 | *string*                   | :heavy_check_mark:         | N/A                        |
| `projectId`                | *string*                   | :heavy_check_mark:         | N/A                        |
| `projectName`              | *string*                   | :heavy_check_mark:         | N/A                        |