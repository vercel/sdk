# DeploymentStorageRollout

Pro deployment-storage pricing rollout cohort and milestones. Absent when the team has not been placed in a rollout cohort yet.

## Example Usage

```typescript
import { DeploymentStorageRollout } from "@vercel/sdk/models/team.js";

let value: DeploymentStorageRollout = {
  cohort: "medium_plus",
};
```

## Fields

| Field                                                                 | Type                                                                  | Required                                                              | Description                                                           |
| --------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `cohort`                                                              | [models.Cohort](../models/cohort.md)                                  | :heavy_check_mark:                                                    | N/A                                                                   |
| `discountAppliedAt`                                                   | *number*                                                              | :heavy_minus_sign:                                                    | When a temporary 100% storage discount was applied ahead of metering. |
| `discountDays`                                                        | *number*                                                              | :heavy_minus_sign:                                                    | How many days that discount was granted for.                          |
| `meteredAt`                                                           | *number*                                                              | :heavy_minus_sign:                                                    | When team-wide metering was recorded for this rollout.                |
| `meterReason`                                                         | [models.MeterReason](../models/meterreason.md)                        | :heavy_minus_sign:                                                    | N/A                                                                   |
| `retentionAppliedAt`                                                  | *number*                                                              | :heavy_minus_sign:                                                    | When the calendar retention-reduce migration applied 30d retention.   |
| `retentionOptOutAt`                                                   | *number*                                                              | :heavy_minus_sign:                                                    | When the customer chose "keep my retention" before reduce day.        |