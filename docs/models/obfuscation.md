# Obfuscation

Obfuscation measurements. Optional and absent on rows scanned before obfuscation shipped — treat absent as "not assessed", never "clean".

## Example Usage

```typescript
import { Obfuscation } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: Obfuscation = {
  computedMemberRatio: 2923.03,
  encodedExecutionDensity: 7919.29,
  hexIdentifierRatio: 50.41,
  highEntropyLiteralRatio: 7994.32,
  indirectExecutionChain: 5440.27,
  stringArrayIndirection: 8427.53,
};
```

## Fields

| Field                     | Type                      | Required                  | Description               |
| ------------------------- | ------------------------- | ------------------------- | ------------------------- |
| `computedMemberRatio`     | *number*                  | :heavy_check_mark:        | N/A                       |
| `encodedExecutionDensity` | *number*                  | :heavy_check_mark:        | N/A                       |
| `hexIdentifierRatio`      | *number*                  | :heavy_check_mark:        | N/A                       |
| `highEntropyLiteralRatio` | *number*                  | :heavy_check_mark:        | N/A                       |
| `indirectExecutionChain`  | *number*                  | :heavy_check_mark:        | N/A                       |
| `stringArrayIndirection`  | *number*                  | :heavy_check_mark:        | N/A                       |