# AcceptedPolicies

## Example Usage

```typescript
import { AcceptedPolicies } from "@vercel/sdk/models/acceptprojecttransferrequestop.js";

let value: AcceptedPolicies = {
  eula: new Date("2026-03-17T22:23:59.996Z"),
  privacy: new Date("2027-01-02T18:17:54.057Z"),
};
```

## Fields

| Field                                                                                                         | Type                                                                                                          | Required                                                                                                      | Description                                                                                                   |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `eula`                                                                                                        | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                 | :heavy_check_mark:                                                                                            | N/A                                                                                                           |
| `privacy`                                                                                                     | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)                 | :heavy_check_mark:                                                                                            | N/A                                                                                                           |
| `additionalProperties`                                                                                        | Record<string, [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date)> | :heavy_minus_sign:                                                                                            | N/A                                                                                                           |