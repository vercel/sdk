# ItemsPending

## Example Usage

```typescript
import { ItemsPending } from "@vercel/sdk/models/listpageintegrityitemsop.js";

let value: ItemsPending = {
  decisionHistory: [
    {
      actor: {
        id: "<id>",
        type: "system",
      },
      hash: "<value>",
      justification: "<value>",
      status: "approved",
      timestamp: 4918.97,
      userId: "<id>",
    },
  ],
  firstSeen: 8867.08,
  hash: "<value>",
  lastSeen: 9357.2,
  observationCount: 6325.32,
  sampleDeploymentId: "<id>",
  samplePath: "<value>",
  value: "<value>",
};
```

## Fields

| Field                                                                                                                          | Type                                                                                                                           | Required                                                                                                                       | Description                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| `decisionHistory`                                                                                                              | [models.ListPageIntegrityItemsItemsSecurityDecisionHistory](../models/listpageintegrityitemsitemssecuritydecisionhistory.md)[] | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `firstSeen`                                                                                                                    | *number*                                                                                                                       | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `hash`                                                                                                                         | *string*                                                                                                                       | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `lastSeen`                                                                                                                     | *number*                                                                                                                       | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `observationCount`                                                                                                             | *number*                                                                                                                       | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `sampleDeploymentId`                                                                                                           | *string*                                                                                                                       | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `samplePath`                                                                                                                   | *string*                                                                                                                       | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |
| `value`                                                                                                                        | *string*                                                                                                                       | :heavy_check_mark:                                                                                                             | N/A                                                                                                                            |