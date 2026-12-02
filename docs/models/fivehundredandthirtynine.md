# FiveHundredAndThirtyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndThirtyNine } from "@vercel/sdk/models/payloaddecision.js";

let value: FiveHundredAndThirtyNine = {
  enabled: false,
  repositoryId: "<id>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `enabled`          | *boolean*          | :heavy_check_mark: | N/A                |
| `organizationId`   | *string*           | :heavy_minus_sign: | N/A                |
| `repository`       | *string*           | :heavy_minus_sign: | N/A                |
| `repositoryId`     | *string*           | :heavy_check_mark: | N/A                |