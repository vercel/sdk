# PutPageIntegrityConfigEnabledForPaths

## Example Usage

```typescript
import { PutPageIntegrityConfigEnabledForPaths } from "@vercel/sdk/models/putpageintegrityconfigop.js";

let value: PutPageIntegrityConfigEnabledForPaths = {
  match: "regex",
  value: "<value>",
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `match`                                                                                        | [models.PutPageIntegrityConfigSecurityMatch](../models/putpageintegrityconfigsecuritymatch.md) | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `value`                                                                                        | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |