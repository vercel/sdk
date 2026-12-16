# StaticSignals

Static capability signals extracted from a script body at scan time.

## Example Usage

```typescript
import { StaticSignals } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: StaticSignals = {
  destinationHosts: [
    "<value 1>",
  ],
  hasDynamicDestinations: false,
  inputCapture: [],
  networkApis: [
    "<value 1>",
    "<value 2>",
  ],
  targetingKeywords: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
};
```

## Fields

| Field                                                                                                                                     | Type                                                                                                                                      | Required                                                                                                                                  | Description                                                                                                                               |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `destinationHosts`                                                                                                                        | *string*[]                                                                                                                                | :heavy_check_mark:                                                                                                                        | N/A                                                                                                                                       |
| `hasDynamicDestinations`                                                                                                                  | *boolean*                                                                                                                                 | :heavy_check_mark:                                                                                                                        | N/A                                                                                                                                       |
| `inputCapture`                                                                                                                            | *string*[]                                                                                                                                | :heavy_check_mark:                                                                                                                        | N/A                                                                                                                                       |
| `networkApis`                                                                                                                             | *string*[]                                                                                                                                | :heavy_check_mark:                                                                                                                        | N/A                                                                                                                                       |
| `obfuscation`                                                                                                                             | [models.Obfuscation](../models/obfuscation.md)                                                                                            | :heavy_minus_sign:                                                                                                                        | Obfuscation measurements. Optional and absent on rows scanned before obfuscation shipped — treat absent as "not assessed", never "clean". |
| `targetingKeywords`                                                                                                                       | *string*[]                                                                                                                                | :heavy_check_mark:                                                                                                                        | N/A                                                                                                                                       |