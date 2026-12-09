# CountPageviewsResponseBody

## Example Usage

```typescript
import { CountPageviewsResponseBody } from "@vercel/sdk/models/countpageviewsop.js";

let value: CountPageviewsResponseBody = {
  data: {
    botCategory: "<value>",
    botName: "<value>",
    botStatus: "<value>",
    browserName: "<value>",
    country: "France",
    deviceType: "<value>",
    environment: "<value>",
    flags: "<value>",
    groupId: "<id>",
    isBot: "<value>",
    osName: "<value>",
    projectId: "<id>",
    projectName: "<value>",
    referrerHostname: "<value>",
    requestHostname: "<value>",
    requestPath: "<value>",
    route: "<value>",
    userId: "<id>",
    utmCampaign: "<value>",
    utmContent: "<value>",
    utmMedium: "<value>",
    utmSource: "<value>",
    utmTerm: "<value>",
    visitorId: "<id>",
  },
  query: {
    since: "<value>",
    until: "<value>",
  },
  version: 2507.96,
};
```

## Fields

| Field                                                          | Type                                                           | Required                                                       | Description                                                    |
| -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- |
| `data`                                                         | *models.CountPageviewsData*                                    | :heavy_check_mark:                                             | N/A                                                            |
| `query`                                                        | [models.CountPageviewsQuery](../models/countpageviewsquery.md) | :heavy_check_mark:                                             | N/A                                                            |
| `version`                                                      | *number*                                                       | :heavy_check_mark:                                             | N/A                                                            |