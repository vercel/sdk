# PutPageIntegrityConfigResponseBody

## Example Usage

```typescript
import { PutPageIntegrityConfigResponseBody } from "@vercel/sdk/models/putpageintegrityconfigop.js";

let value: PutPageIntegrityConfigResponseBody = {
  allowUnsafeScriptSrcKeywords: false,
  computedScriptSrc: "<value>",
  connectSrcNormalizationRules: {
    defaults: [],
    disabledDefaults: [
      "<value 1>",
      "<value 2>",
    ],
    userRules: [],
  },
  enabled: true,
  enabledForPaths: [],
  enforcementScope: "all",
  enforcePercentage: 6214.23,
  mode: "report-only",
  newResourceBlockingPolicy: "allow",
  omitScriptNonce: false,
  scriptApprovalRules: {
    reconciliation: [],
    rules: [],
  },
  updatedAt: 5498.97,
  updatedBy: "<value>",
  updater: {
    id: "<id>",
    type: "user",
  },
};
```

## Fields

| Field                                                                                                                                  | Type                                                                                                                                   | Required                                                                                                                               | Description                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `allowUnsafeScriptSrcKeywords`                                                                                                         | *boolean*                                                                                                                              | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `compiledPathRegexes`                                                                                                                  | *string*[]                                                                                                                             | :heavy_minus_sign:                                                                                                                     | N/A                                                                                                                                    |
| `computedScriptSrc`                                                                                                                    | *string*                                                                                                                               | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `connectSrcNormalizationRules`                                                                                                         | [models.PutPageIntegrityConfigConnectSrcNormalizationRules](../models/putpageintegrityconfigconnectsrcnormalizationrules.md)           | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `enabled`                                                                                                                              | *boolean*                                                                                                                              | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `enabledForPaths`                                                                                                                      | [models.PutPageIntegrityConfigEnabledForPaths](../models/putpageintegrityconfigenabledforpaths.md)[]                                   | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `enforcementScope`                                                                                                                     | [models.PutPageIntegrityConfigSecurityEnforcementScope](../models/putpageintegrityconfigsecurityenforcementscope.md)                   | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `enforcePercentage`                                                                                                                    | *number*                                                                                                                               | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `mode`                                                                                                                                 | [models.PutPageIntegrityConfigSecurityMode](../models/putpageintegrityconfigsecuritymode.md)                                           | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `newResourceBlockingPolicy`                                                                                                            | [models.PutPageIntegrityConfigSecurityNewResourceBlockingPolicy](../models/putpageintegrityconfigsecuritynewresourceblockingpolicy.md) | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `notifications`                                                                                                                        | Record<string, *any*>                                                                                                                  | :heavy_minus_sign:                                                                                                                     | N/A                                                                                                                                    |
| `omitScriptNonce`                                                                                                                      | *boolean*                                                                                                                              | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `scriptApprovalRules`                                                                                                                  | [models.PutPageIntegrityConfigScriptApprovalRules](../models/putpageintegrityconfigscriptapprovalrules.md)                             | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `updatedAt`                                                                                                                            | *number*                                                                                                                               | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `updatedBy`                                                                                                                            | *string*                                                                                                                               | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |
| `updater`                                                                                                                              | [models.PutPageIntegrityConfigUpdater](../models/putpageintegrityconfigupdater.md)                                                     | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |