# GetPageIntegrityConfigResponseBody

## Example Usage

```typescript
import { GetPageIntegrityConfigResponseBody } from "@vercel/sdk/models/getpageintegrityconfigop.js";

let value: GetPageIntegrityConfigResponseBody = {
  allowUnsafeScriptSrcKeywords: true,
  computedConnectSrc: "<value>",
  computedScriptSrc: "<value>",
  connectSrcNormalizationRules: {
    defaults: [
      {
        disabled: false,
        id: "<id>",
        justification: "<value>",
      },
    ],
    disabledDefaults: [],
    userRules: [
      {
        justification: "<value>",
        pattern: "<value>",
      },
    ],
  },
  enabled: false,
  enabledForPaths: [],
  enforcementScope: "preview",
  enforcementWarnings: [],
  enforcePercentage: 8902.2,
  mode: "enforce",
  newResourceBlockingPolicy: "block",
  omitScriptNonce: true,
  runtimeFindings: [
    {
      directive: "default-src",
      enforcementSkipped: false,
      firstSeen: 8781.74,
      lastNotifiedAt: 327.91,
      lastSeen: 8475.22,
      observationCount: 8490.47,
      ownerId: "<id>",
      pageIntegrityMode: "enforce",
      pk: "<value>",
      reason: "strict_dynamic",
      sampleDeploymentId: "<id>",
      samplePath: "<value>",
      sk: "<value>",
      type: "strict_dynamic_detected",
    },
  ],
  scriptApprovalRules: {
    rules: [],
  },
};
```

## Fields

| Field                                                                                                                        | Type                                                                                                                         | Required                                                                                                                     | Description                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `allowUnsafeScriptSrcKeywords`                                                                                               | *boolean*                                                                                                                    | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `compiledPathRegexes`                                                                                                        | *string*[]                                                                                                                   | :heavy_minus_sign:                                                                                                           | N/A                                                                                                                          |
| `computedConnectSrc`                                                                                                         | *string*                                                                                                                     | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `computedScriptSrc`                                                                                                          | *string*                                                                                                                     | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `connectSrcNormalizationRules`                                                                                               | [models.GetPageIntegrityConfigConnectSrcNormalizationRules](../models/getpageintegrityconfigconnectsrcnormalizationrules.md) | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `enabled`                                                                                                                    | *boolean*                                                                                                                    | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `enabledForPaths`                                                                                                            | [models.GetPageIntegrityConfigEnabledForPaths](../models/getpageintegrityconfigenabledforpaths.md)[]                         | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `enforcementScope`                                                                                                           | [models.GetPageIntegrityConfigEnforcementScope](../models/getpageintegrityconfigenforcementscope.md)                         | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `enforcementWarnings`                                                                                                        | [models.EnforcementWarnings](../models/enforcementwarnings.md)[]                                                             | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `enforcePercentage`                                                                                                          | *number*                                                                                                                     | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `mode`                                                                                                                       | [models.GetPageIntegrityConfigMode](../models/getpageintegrityconfigmode.md)                                                 | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `newResourceBlockingPolicy`                                                                                                  | [models.GetPageIntegrityConfigNewResourceBlockingPolicy](../models/getpageintegrityconfignewresourceblockingpolicy.md)       | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `notifications`                                                                                                              | [models.GetPageIntegrityConfigNotifications](../models/getpageintegrityconfignotifications.md)                               | :heavy_minus_sign:                                                                                                           | N/A                                                                                                                          |
| `omitScriptNonce`                                                                                                            | *boolean*                                                                                                                    | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `runtimeFindings`                                                                                                            | [models.RuntimeFindings](../models/runtimefindings.md)[]                                                                     | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `scriptApprovalRules`                                                                                                        | [models.GetPageIntegrityConfigScriptApprovalRules](../models/getpageintegrityconfigscriptapprovalrules.md)                   | :heavy_check_mark:                                                                                                           | N/A                                                                                                                          |
| `updatedAt`                                                                                                                  | *number*                                                                                                                     | :heavy_minus_sign:                                                                                                           | N/A                                                                                                                          |
| `updatedBy`                                                                                                                  | *string*                                                                                                                     | :heavy_minus_sign:                                                                                                           | N/A                                                                                                                          |
| `updater`                                                                                                                    | [models.Updater](../models/updater.md)                                                                                       | :heavy_minus_sign:                                                                                                           | N/A                                                                                                                          |