# FourHundredAndForty

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndForty } from "@vercel/sdk/models/usereventpayload423prev.js";

let value: FourHundredAndForty = {
  connectionType: "<value>",
  enforced: false,
  organizationId: "<id>",
  organizationSlug: "<value>",
  sourceTeamId: "<id>",
  sourceTeamName: "<value>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `connectionType`   | *string*           | :heavy_check_mark: | N/A                |
| `enforced`         | *boolean*          | :heavy_check_mark: | N/A                |
| `organizationId`   | *string*           | :heavy_check_mark: | N/A                |
| `organizationSlug` | *string*           | :heavy_check_mark: | N/A                |
| `sourceTeamId`     | *string*           | :heavy_check_mark: | N/A                |
| `sourceTeamName`   | *string*           | :heavy_check_mark: | N/A                |