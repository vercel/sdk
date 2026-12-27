# GetIntegrationResourceCallerClaims

The rules for the claims a team member may set when minting a resource token for this resource with a user token

## Example Usage

```typescript
import { GetIntegrationResourceCallerClaims } from "@vercel/sdk/models/getintegrationresourceop.js";

let value: GetIntegrationResourceCallerClaims = {};
```

## Fields

| Field                                                                                      | Type                                                                                       | Required                                                                                   | Description                                                                                |
| ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ |
| `claimRules`                                                                               | [models.GetIntegrationResourceClaimRules](../models/getintegrationresourceclaimrules.md)[] | :heavy_minus_sign:                                                                         | N/A                                                                                        |