# GetIntegrationResourceClaimRules

## Example Usage

```typescript
import { GetIntegrationResourceClaimRules } from "@vercel/sdk/models/getintegrationresourceop.js";

let value: GetIntegrationResourceClaimRules = {
  allowedClaims: [
    "<value 1>",
    "<value 2>",
  ],
};
```

## Fields

| Field                                                                        | Type                                                                         | Required                                                                     | Description                                                                  |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `allowedClaims`                                                              | *string*[]                                                                   | :heavy_check_mark:                                                           | N/A                                                                          |
| `when`                                                                       | [models.GetIntegrationResourceWhen](../models/getintegrationresourcewhen.md) | :heavy_minus_sign:                                                           | N/A                                                                          |