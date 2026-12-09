# CreatePerimeterRoute2

## Example Usage

```typescript
import { CreatePerimeterRoute2 } from "@vercel/sdk/models/createperimeterop.js";

let value: CreatePerimeterRoute2 = {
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

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `secureCompute`                                                                            | [models.CreatePerimeterRouteSecureCompute](../models/createperimeterroutesecurecompute.md) | :heavy_check_mark:                                                                         | N/A                                                                                        |