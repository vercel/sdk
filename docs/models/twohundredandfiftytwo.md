# TwoHundredAndFiftyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndFiftyTwo } from "@vercel/sdk/models/twohundred.js";

let value: TwoHundredAndFiftyTwo = {
  organizationId: "<id>",
  organizationSlug: "<value>",
  targetUser: "<value>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `organizationId`   | *string*           | :heavy_check_mark: | N/A                |
| `organizationSlug` | *string*           | :heavy_check_mark: | N/A                |
| `targetUser`       | *string*           | :heavy_check_mark: | N/A                |