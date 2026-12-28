# FiveHundredAndSeventeen

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventeen } from "@vercel/sdk/models/projectids2.js";

let value: FiveHundredAndSeventeen = {
  configurationId: "<id>",
  databaseName: "<value>",
  errorCode: null,
  failedQueryIndex: 6244.61,
  integrationId: "<id>",
  integrationProductSlug: "<value>",
  integrationSlug: "<value>",
  queries: [
    {
      command: "<value>",
    },
  ],
  queryCount: 4574.9,
  queryType: "data-edit",
  readonly: false,
  resourceId: "<id>",
  rolledBack: true,
};
```

## Fields

| Field                                                    | Type                                                     | Required                                                 | Description                                              |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| `configurationId`                                        | *string*                                                 | :heavy_check_mark:                                       | N/A                                                      |
| `databaseName`                                           | *string*                                                 | :heavy_check_mark:                                       | N/A                                                      |
| `errorCode`                                              | *string*                                                 | :heavy_check_mark:                                       | N/A                                                      |
| `failedQueryIndex`                                       | *number*                                                 | :heavy_check_mark:                                       | N/A                                                      |
| `integrationId`                                          | *string*                                                 | :heavy_check_mark:                                       | N/A                                                      |
| `integrationProductSlug`                                 | *string*                                                 | :heavy_check_mark:                                       | N/A                                                      |
| `integrationSlug`                                        | *string*                                                 | :heavy_check_mark:                                       | N/A                                                      |
| `queries`                                                | [models.PayloadQueries](../models/payloadqueries.md)[]   | :heavy_check_mark:                                       | N/A                                                      |
| `queryCount`                                             | *number*                                                 | :heavy_check_mark:                                       | N/A                                                      |
| `queryType`                                              | [models.PayloadQueryType](../models/payloadquerytype.md) | :heavy_check_mark:                                       | N/A                                                      |
| `readonly`                                               | *boolean*                                                | :heavy_check_mark:                                       | N/A                                                      |
| `resourceId`                                             | *string*                                                 | :heavy_check_mark:                                       | N/A                                                      |
| `rolledBack`                                             | *boolean*                                                | :heavy_check_mark:                                       | N/A                                                      |