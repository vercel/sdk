# ItemsObfuscation

Obfuscation measurements. Optional and absent on rows scanned before obfuscation shipped — treat absent as "not assessed", never "clean".

## Example Usage

```typescript
import { ItemsObfuscation } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: ItemsObfuscation = {
  computedMemberRatio: 4167.4,
  encodedExecutionDensity: 8077.32,
  hexIdentifierRatio: 7619.17,
  highEntropyLiteralRatio: 4221.43,
  indirectExecutionChain: 878.88,
  stringArrayIndirection: 6812.64,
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