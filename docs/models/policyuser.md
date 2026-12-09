# PolicyUser

## Example Usage

```typescript
import { PolicyUser } from "@vercel/sdk/models/perimeter.js";

let value: PolicyUser = {};
```

## Fields

| Field                                 | Type                                  | Required                              | Description                           |
| ------------------------------------- | ------------------------------------- | ------------------------------------- | ------------------------------------- |
| `allowedCidrs`                        | *string*[]                            | :heavy_minus_sign:                    | N/A                                   |
| `allowedDomains`                      | Record<string, Record<string, *any*>> | :heavy_minus_sign:                    | N/A                                   |
| `deniedCidrs`                         | *string*[]                            | :heavy_minus_sign:                    | N/A                                   |
| `deniedDomains`                       | *string*[]                            | :heavy_minus_sign:                    | N/A                                   |