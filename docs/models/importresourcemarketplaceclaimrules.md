# ImportResourceMarketplaceClaimRules

## Example Usage

```typescript
import { ImportResourceMarketplaceClaimRules } from "@vercel/sdk/models/importresourceop.js";

let value: ImportResourceMarketplaceClaimRules = {
  allowedClaims: [
    "<value 1>",
  ],
};
```

## Fields

| Field                                                                                                                                                                                                 | Type                                                                                                                                                                                                  | Required                                                                                                                                                                                              | Description                                                                                                                                                                                           |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `when`                                                                                                                                                                                                | [models.ImportResourceMarketplaceWhen](../models/importresourcemarketplacewhen.md)                                                                                                                    | :heavy_minus_sign:                                                                                                                                                                                    | N/A                                                                                                                                                                                                   |
| `allowedClaims`                                                                                                                                                                                       | *string*[]                                                                                                                                                                                            | :heavy_check_mark:                                                                                                                                                                                    | Names of the claims a caller may set when the rule applies. [Standard claims](https://vercel.com/docs/integrations/create-integration/oidc-resource-tokens/claims#standard-claims) cannot be allowed. |