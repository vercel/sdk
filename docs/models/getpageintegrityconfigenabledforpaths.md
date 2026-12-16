# GetPageIntegrityConfigEnabledForPaths

## Example Usage

```typescript
import { GetPageIntegrityConfigEnabledForPaths } from "@vercel/sdk/models/getpageintegrityconfigop.js";

let value: GetPageIntegrityConfigEnabledForPaths = {
  match: "path-to-regexp",
  value: "<value>",
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `match`                                                                        | [models.GetPageIntegrityConfigMatch](../models/getpageintegrityconfigmatch.md) | :heavy_check_mark:                                                             | N/A                                                                            |
| `value`                                                                        | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |