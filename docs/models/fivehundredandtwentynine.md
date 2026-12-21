# FiveHundredAndTwentyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndTwentyNine } from "@vercel/sdk/models/fivehundredandseven.js";

let value: FiveHundredAndTwentyNine = {
  invoiceId: "<id>",
  modificationCount: 3364.32,
  newInvoiceId: "<id>",
  originalInvoiceLinked: false,
};
```

## Fields

| Field                                                                           | Type                                                                            | Required                                                                        | Description                                                                     |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `invoiceId`                                                                     | *string*                                                                        | :heavy_check_mark:                                                              | N/A                                                                             |
| `modificationCount`                                                             | *number*                                                                        | :heavy_check_mark:                                                              | N/A                                                                             |
| `newInvoiceId`                                                                  | *string*                                                                        | :heavy_check_mark:                                                              | N/A                                                                             |
| `originalInvoiceLinked`                                                         | *boolean*                                                                       | :heavy_check_mark:                                                              | False when the new invoice was sent but the original wasn't updated to list it. |