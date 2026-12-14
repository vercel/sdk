# QueryParamBillingPlan

Filter by child-team billing plan. Enterprise includes the org billing team. Platform includes legacy child links with no billing plan and excludes the org billing team.

## Example Usage

```typescript
import { QueryParamBillingPlan } from "@vercel/sdk/models/listorganizationteamsop.js";

let value: QueryParamBillingPlan = "enterprise";
```

## Values

```typescript
"enterprise" | "platform"
```