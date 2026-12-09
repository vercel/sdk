# DefaultRoute2

## Example Usage

```typescript
import { DefaultRoute2 } from "@vercel/sdk/models/createperimeterop.js";

let value: DefaultRoute2 = {
  secureCompute: {
    networks: [
      {
        networkId: "<id>",
        region: "<value>",
      },
    ],
  },
};
```

## Fields

| Field                                                                      | Type                                                                       | Required                                                                   | Description                                                                |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| `secureCompute`                                                            | [models.DefaultRouteSecureCompute](../models/defaultroutesecurecompute.md) | :heavy_check_mark:                                                         | N/A                                                                        |