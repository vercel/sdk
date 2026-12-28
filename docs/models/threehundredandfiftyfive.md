# ThreeHundredAndFiftyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndFiftyFive } from "@vercel/sdk/models/usereventpayload322refreshperiod.js";

let value: ThreeHundredAndFiftyFive = {
  databaseId: "<id>",
  environment: "<value>",
  projectId: "<id>",
  projectName: "<value>",
  errorCode: "<value>",
  failedQueryIndex: 7975.69,
  queries: [
    {
      command: "<value>",
    },
  ],
  queryCount: 1647.08,
  queryType: "data-view",
  readonly: true,
  rolledBack: true,
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `branch`                                                                               | *string*                                                                               | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `databaseId`                                                                           | *string*                                                                               | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `environment`                                                                          | *string*                                                                               | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `projectId`                                                                            | *string*                                                                               | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `projectName`                                                                          | *string*                                                                               | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `errorCode`                                                                            | *string*                                                                               | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `failedQueryIndex`                                                                     | *number*                                                                               | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `queries`                                                                              | [models.Queries](../models/queries.md)[]                                               | :heavy_check_mark:                                                                     | Each statement's command tag and row count. Query text and results are never recorded. |
| `queryCount`                                                                           | *number*                                                                               | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `queryType`                                                                            | [models.QueryType](../models/querytype.md)                                             | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `readonly`                                                                             | *boolean*                                                                              | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `rolledBack`                                                                           | *boolean*                                                                              | :heavy_check_mark:                                                                     | N/A                                                                                    |