# EnforcementWarnings

Read-time, derived view of a runtime finding that indicates Page Integrity enforcement was skipped on some responses (e.g. the origin CSP carried `strict-dynamic`). Never persisted — computed from PageIntegrityRuntimeFinding rows by `deriveEnforcementWarnings` and returned only in API responses.

## Example Usage

```typescript
import { EnforcementWarnings } from "@vercel/sdk/models/getpageintegrityconfigop.js";

let value: EnforcementWarnings = {
  directive: "script-src",
  firstSeen: 6069.77,
  lastSeen: 3834.48,
  observationCount: 5028.22,
  reason: "strict_dynamic",
  sampleDeploymentId: "<id>",
  samplePath: "<value>",
  type: "strict_dynamic_detected",
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `directive`                                                                      | [models.Directive](../models/directive.md)                                       | :heavy_check_mark:                                                               | N/A                                                                              |
| `firstSeen`                                                                      | *number*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |
| `lastSeen`                                                                       | *number*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |
| `observationCount`                                                               | *number*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |
| `reason`                                                                         | [models.GetPageIntegrityConfigReason](../models/getpageintegrityconfigreason.md) | :heavy_check_mark:                                                               | N/A                                                                              |
| `sampleDeploymentId`                                                             | *string*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |
| `samplePath`                                                                     | *string*                                                                         | :heavy_check_mark:                                                               | N/A                                                                              |
| `type`                                                                           | [models.GetPageIntegrityConfigType](../models/getpageintegrityconfigtype.md)     | :heavy_check_mark:                                                               | N/A                                                                              |