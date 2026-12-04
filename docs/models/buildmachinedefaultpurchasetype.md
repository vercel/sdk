# BuildMachineDefaultPurchaseType

The build machine tier included with the customer's plan. For most customers this is standard; enhanced entitlements include enhanced, while `none` means every build is billed at its purchase type.

## Example Usage

```typescript
import { BuildMachineDefaultPurchaseType } from "@vercel/sdk/models/canceldeploymentvaluedeploymentsresponse200applicationjsonresponsebodyservices2redirectsmissing2.js";

let value: BuildMachineDefaultPurchaseType = "basic";
```

## Values

```typescript
"basic" | "enhanced" | "none" | "standard"
```