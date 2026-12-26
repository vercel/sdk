# UpdateResourceCallerClaims

Claims that can be set when minting a resource token with a user token. A claim set by the caller replaces the value given by custom claims. Never applies to tokens minted with a deployment or project OIDC token.

## Example Usage

```typescript
import { UpdateResourceCallerClaims } from "@vercel/sdk/models/updateresourceop.js";

let value: UpdateResourceCallerClaims = {};
```

## Fields

| Field                                                                                                                                                                                                                 | Type                                                                                                                                                                                                                  | Required                                                                                                                                                                                                              | Description                                                                                                                                                                                                           |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `claimRules`                                                                                                                                                                                                          | [models.UpdateResourceMarketplaceClaimRules](../models/updateresourcemarketplaceclaimrules.md)[]                                                                                                                      | :heavy_minus_sign:                                                                                                                                                                                                    | Rules that decide which claims a team member can set. A team member can set a claim when a rule names it and either has no `when` or has a `when.user_role` that includes the team member's role on the installation. |