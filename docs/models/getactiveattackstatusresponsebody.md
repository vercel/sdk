# GetActiveAttackStatusResponseBody

## Example Usage

```typescript
import { GetActiveAttackStatusResponseBody } from "@vercel/sdk/models/getactiveattackstatusop.js";

let value: GetActiveAttackStatusResponseBody = {
  anomalies: [
    {
      affectedHostMap: {},
      atMinute: 4049.74,
      endTime: null,
      ownerId: "<id>",
      projectId: "<id>",
      startTime: 3117.97,
    },
  ],
};
```

## Fields

| Field                                        | Type                                         | Required                                     | Description                                  |
| -------------------------------------------- | -------------------------------------------- | -------------------------------------------- | -------------------------------------------- |
| `anomalies`                                  | [models.Anomalies](../models/anomalies.md)[] | :heavy_check_mark:                           | N/A                                          |