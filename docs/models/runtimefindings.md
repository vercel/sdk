# RuntimeFindings

Runtime Page Integrity compatibility warning observed by the proxy. These rows intentionally use an `SK` prefix that sorts after `header~`. Proxy metadata queries read `config..header~`; keeping runtime findings outside that range prevents warnings from being shipped back to edge metadata as enforcement config.

## Example Usage

```typescript
import { RuntimeFindings } from "@vercel/sdk/models/getpageintegrityconfigop.js";

let value: RuntimeFindings = {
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
};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `directive`                                                                                      | [models.GetPageIntegrityConfigDirective](../models/getpageintegrityconfigdirective.md)           | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `enforcementSkipped`                                                                             | *boolean*                                                                                        | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `firstSeen`                                                                                      | *number*                                                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `lastNotifiedAt`                                                                                 | *number*                                                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `lastSeen`                                                                                       | *number*                                                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `observationCount`                                                                               | *number*                                                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `ownerId`                                                                                        | *string*                                                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `pageIntegrityMode`                                                                              | [models.PageIntegrityMode](../models/pageintegritymode.md)                                       | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `pk`                                                                                             | *string*                                                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `reason`                                                                                         | [models.GetPageIntegrityConfigSecurityReason](../models/getpageintegrityconfigsecurityreason.md) | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `sampleDeploymentId`                                                                             | *string*                                                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `samplePath`                                                                                     | *string*                                                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `sk`                                                                                             | *string*                                                                                         | :heavy_check_mark:                                                                               | N/A                                                                                              |
| `type`                                                                                           | [models.GetPageIntegrityConfigSecurityType](../models/getpageintegrityconfigsecuritytype.md)     | :heavy_check_mark:                                                                               | N/A                                                                                              |