# FiveHundredAndForty

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndForty } from "@vercel/sdk/models/payloaddecision.js";

let value: FiveHundredAndForty = {
  ciEnabled: true,
  organizationId: "<id>",
  repository: "<value>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `ciEnabled`        | *boolean*          | :heavy_check_mark: | N/A                |
| `organizationId`   | *string*           | :heavy_check_mark: | N/A                |
| `repository`       | *string*           | :heavy_check_mark: | N/A                |