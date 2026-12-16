# PutPageIntegrityConfigConnectSrcNormalizationRules

## Example Usage

```typescript
import { PutPageIntegrityConfigConnectSrcNormalizationRules } from "@vercel/sdk/models/putpageintegrityconfigop.js";

let value: PutPageIntegrityConfigConnectSrcNormalizationRules = {
  defaults: [
    {
      disabled: false,
      id: "<id>",
      justification: "<value>",
    },
  ],
  disabledDefaults: [
    "<value 1>",
  ],
  userRules: [
    {
      justification: "<value>",
      pattern: "<value>",
    },
  ],
};
```

## Fields

| Field                                                                                                                                                                                                             | Type                                                                                                                                                                                                              | Required                                                                                                                                                                                                          | Description                                                                                                                                                                                                       |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `defaults`                                                                                                                                                                                                        | [models.PutPageIntegrityConfigDefaults](../models/putpageintegrityconfigdefaults.md)[]                                                                                                                            | :heavy_check_mark:                                                                                                                                                                                                | N/A                                                                                                                                                                                                               |
| `disabledDefaults`                                                                                                                                                                                                | *string*[]                                                                                                                                                                                                        | :heavy_check_mark:                                                                                                                                                                                                | Ids of the disabled defaults — duplicated from `defaults[].disabled` so a read-modify-write client can lift `{ userRules, disabledDefaults }` straight out of the GET response and PUT it back without reshaping. |
| `userRules`                                                                                                                                                                                                       | [models.PutPageIntegrityConfigUserRules](../models/putpageintegrityconfiguserrules.md)[]                                                                                                                          | :heavy_check_mark:                                                                                                                                                                                                | N/A                                                                                                                                                                                                               |