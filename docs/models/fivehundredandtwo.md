# FiveHundredAndTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndTwo } from "@vercel/sdk/models/fourhundredandfiftyfour.js";

let value: FiveHundredAndTwo = {
  organizationId: "<id>",
  teamIds: [
    "<value 1>",
  ],
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `organizationId`   | *string*           | :heavy_check_mark: | N/A                |
| `teamIds`          | *string*[]         | :heavy_check_mark: | N/A                |