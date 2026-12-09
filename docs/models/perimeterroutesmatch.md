# PerimeterRoutesMatch

Matches traffic on any of its domains or CIDRs.

## Example Usage

```typescript
import { PerimeterRoutesMatch } from "@vercel/sdk/models/perimeter.js";

let value: PerimeterRoutesMatch = {};
```

## Fields

| Field                                                                                       | Type                                                                                        | Required                                                                                    | Description                                                                                 |
| ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `cidrs`                                                                                     | *string*[]                                                                                  | :heavy_minus_sign:                                                                          | IPv4 network addresses with a prefix length.                                                |
| `domains`                                                                                   | *string*[]                                                                                  | :heavy_minus_sign:                                                                          | Matched against the TLS SNI or HTTP Host. Supports a leading wildcard like `*.example.com`. |