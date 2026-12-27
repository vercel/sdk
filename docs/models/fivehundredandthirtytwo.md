# FiveHundredAndThirtyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndThirtyTwo } from "@vercel/sdk/models/projectids2.js";

let value: FiveHundredAndThirtyTwo = {
  invoiceId: "<id>",
  modificationCount: 9596.59,
  newInvoiceId: "<id>",
  originalInvoiceLinked: true,
};
```

## Fields

| Field                                                                           | Type                                                                            | Required                                                                        | Description                                                                     |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `invoiceId`                                                                     | *string*                                                                        | :heavy_check_mark:                                                              | N/A                                                                             |
| `modificationCount`                                                             | *number*                                                                        | :heavy_check_mark:                                                              | N/A                                                                             |
| `newInvoiceId`                                                                  | *string*                                                                        | :heavy_check_mark:                                                              | N/A                                                                             |
| `originalInvoiceLinked`                                                         | *boolean*                                                                       | :heavy_check_mark:                                                              | False when the new invoice was sent but the original wasn't updated to list it. |