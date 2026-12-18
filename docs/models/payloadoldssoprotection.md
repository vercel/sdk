# PayloadOldSsoProtection

## Example Usage

```typescript
import { PayloadOldSsoProtection } from "@vercel/sdk/models/usereventpayload380configuration.js";

let value: PayloadOldSsoProtection = {
  deploymentType: "all_except_custom_domains",
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `april2026SecurityIncidentMigrationAppliedFrom`                                                                    | [models.April2026SecurityIncidentMigrationAppliedFrom](../models/april2026securityincidentmigrationappliedfrom.md) | :heavy_minus_sign:                                                                                                 | N/A                                                                                                                |
| `cve55182MigrationAppliedFrom`                                                                                     | [models.Cve55182MigrationAppliedFrom](../models/cve55182migrationappliedfrom.md)                                   | :heavy_minus_sign:                                                                                                 | N/A                                                                                                                |
| `deploymentType`                                                                                                   | [models.UserEventPayloadDeploymentType](../models/usereventpayloaddeploymenttype.md)                               | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |