# FiveHundredAndTwentyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndTwentyEight } from "@vercel/sdk/models/fivehundredandfour.js";

let value: FiveHundredAndTwentyEight = {
  invoiceId: "<id>",
  modificationCount: 7319.99,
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