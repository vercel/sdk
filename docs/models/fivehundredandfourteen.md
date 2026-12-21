# FiveHundredAndFourteen

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFourteen } from "@vercel/sdk/models/fivehundredandseven.js";

let value: FiveHundredAndFourteen = {
  configurationId: "<id>",
  databaseName: "<value>",
  errorCode: null,
  failedQueryIndex: 5768.43,
  integrationId: "<id>",
  integrationProductSlug: "<value>",
  integrationSlug: "<value>",
  queries: [
    {
      command: "<value>",
    },
  ],
  queryCount: 9356.22,
  queryType: "data-edit",
  readonly: true,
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