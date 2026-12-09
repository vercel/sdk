# SecureCompute

## Example Usage

```typescript
import { SecureCompute } from "@vercel/sdk/models/perimeter.js";

let value: SecureCompute = {
  networks: [
    {
      networkId: "<id>",
      region: "iad1",
    },
  ],
};
```

## Fields

| Field                                      | Type                                       | Required                                   | Description                                |
| ------------------------------------------ | ------------------------------------------ | ------------------------------------------ | ------------------------------------------ |
| `networks`                                 | [models.Networks](../models/networks.md)[] | :heavy_check_mark:                         | N/A                                        |