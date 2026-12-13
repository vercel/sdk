# CreateDrainDelivery1

## Example Usage

```typescript
import { CreateDrainDelivery1 } from "@vercel/sdk/models/createdrainop.js";

let value: CreateDrainDelivery1 = {
  encoding: "ndjson",
  endpoint: "<value>",
  headers: {
    "key": "<value>",
  },
  type: "http",
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `auth`                                                                                                     | *models.CreateDrainDeliveryAuth*                                                                           | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `compression`                                                                                              | [models.CreateDrainDeliveryCompression](../models/createdraindeliverycompression.md)                       | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `encoding`                                                                                                 | [models.CreateDrainDeliveryDrainsResponseEncoding](../models/createdraindeliverydrainsresponseencoding.md) | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `endpoint`                                                                                                 | *string*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `headers`                                                                                                  | Record<string, *string*>                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `secret`                                                                                                   | *models.CreateDrainDeliveryDrainsResponseSecret*                                                           | :heavy_minus_sign:                                                                                         | N/A                                                                                                        |
| `type`                                                                                                     | *"http"*                                                                                                   | :heavy_check_mark:                                                                                         | N/A                                                                                                        |