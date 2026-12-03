# FiveHundredAndFortyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFortyOne } from "@vercel/sdk/models/mxoutcome.js";

let value: FiveHundredAndFortyOne = {
  ciEnabled: false,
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