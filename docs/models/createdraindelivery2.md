# CreateDrainDelivery2

## Example Usage

```typescript
import { CreateDrainDelivery2 } from "@vercel/sdk/models/createdrainop.js";

let value: CreateDrainDelivery2 = {
  encoding: "proto",
  endpoint: {
    traces: "<value>",
  },
  headers: {},
  type: "otlphttp",
};
```

## Fields

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `auth`                                                                                                           | *models.CreateDrainDeliveryDrainsAuth*                                                                           | :heavy_minus_sign:                                                                                               | N/A                                                                                                              |
| `encoding`                                                                                                       | [models.CreateDrainDeliveryDrainsResponse200Encoding](../models/createdraindeliverydrainsresponse200encoding.md) | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `endpoint`                                                                                                       | [models.CreateDrainDeliveryDrainsEndpoint](../models/createdraindeliverydrainsendpoint.md)                       | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `headers`                                                                                                        | Record<string, *string*>                                                                                         | :heavy_check_mark:                                                                                               | N/A                                                                                                              |
| `secret`                                                                                                         | *models.CreateDrainDeliveryDrainsResponse200Secret*                                                              | :heavy_minus_sign:                                                                                               | N/A                                                                                                              |
| `staticIp`                                                                                                       | *boolean*                                                                                                        | :heavy_minus_sign:                                                                                               | See {@link DrainDeliveryHttp.staticIp}.                                                                          |
| `type`                                                                                                           | *"otlphttp"*                                                                                                     | :heavy_check_mark:                                                                                               | N/A                                                                                                              |