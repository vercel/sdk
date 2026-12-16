# ItemsStaticSignals

Static capability signals extracted from a script body at scan time.

## Example Usage

```typescript
import { ItemsStaticSignals } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: ItemsStaticSignals = {
  destinationHosts: [
    "<value 1>",
    "<value 2>",
  ],
  hasDynamicDestinations: false,
  inputCapture: [
    "<value 1>",
    "<value 2>",
  ],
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
| `obfuscation`                                                                                                                             | [models.ItemsObfuscation](../models/itemsobfuscation.md)                                                                                  | :heavy_minus_sign:                                                                                                                        | Obfuscation measurements. Optional and absent on rows scanned before obfuscation shipped — treat absent as "not assessed", never "clean". |
| `targetingKeywords`                                                                                                                       | *string*[]                                                                                                                                | :heavy_check_mark:                                                                                                                        | N/A                                                                                                                                       |