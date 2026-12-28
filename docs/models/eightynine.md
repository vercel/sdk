# EightyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { EightyNine } from "@vercel/sdk/models/usereventjobpayload6210gitcomments.js";

let value: EightyNine = {
  drainName: "<value>",
  drainUrl: "https://aching-pillow.name",
};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `drainName`                                                          | *string*                                                             | :heavy_check_mark:                                                   | N/A                                                                  |
| `drainUrl`                                                           | *string*                                                             | :heavy_check_mark:                                                   | N/A                                                                  |
| `id`                                                                 | *string*                                                             | :heavy_minus_sign:                                                   | N/A                                                                  |
| `integrationName`                                                    | *string*                                                             | :heavy_minus_sign:                                                   | N/A                                                                  |
| `staticIp`                                                           | *boolean*                                                            | :heavy_minus_sign:                                                   | Present when the drain's deliveries egress from Vercel's static IPs. |