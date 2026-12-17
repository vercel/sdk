# UpdateDrainDeliveryDrains2

## Example Usage

```typescript
import { UpdateDrainDeliveryDrains2 } from "@vercel/sdk/models/updatedrainop.js";

let value: UpdateDrainDeliveryDrains2 = {
  encoding: "proto",
  endpoint: {
    traces: "<value>",
  },
  headers: {
    "key": "<value>",
    "key1": "<value>",
    "key2": "<value>",
  },
  type: "otlphttp",
};
```

## Fields

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `auth`                                                                                                           | *models.UpdateDrainDeliveryDrainsResponse200Auth*                                                                | :heavy_minus_sign:                                                                                               | N/A                                                                                                              |
| `encoding`                                                                                                       | [models.UpdateDrainDeliveryDrainsResponse200Encoding](../models/updatedraindeliverydrainsresponse200encoding.md) | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `endpoint`                                                                                                       | [models.UpdateDrainDeliveryEndpoint](../models/updatedraindeliveryendpoint.md)                                   | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `headers`                                                                                                        | Record<string, *string*>                                                                                         | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `secret`                                                                                                         | *models.UpdateDrainDeliveryDrainsSecret*                                                                         | :heavy_minus_sign:                                                                                               | N/A                                                                                                              |
| `staticIp`                                                                                                       | *boolean*                                                                                                        | :heavy_minus_sign:                                                                                               | See {@link DrainDeliveryHttp.staticIp}.                                                                          |
| `type`                                                                                                           | *"otlphttp"*                                                                                                     | :heavy_check_mark:                                                                                               | N/A                                                                                                              |