# FourHundredAndSixteen

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndSixteen } from "@vercel/sdk/models/fourhundredandthirteen.js";

let value: FourHundredAndSixteen = {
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