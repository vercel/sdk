# AggregateEventsResponseBody

## Example Usage

```typescript
import { AggregateEventsResponseBody } from "@vercel/sdk/models/aggregateeventsop.js";

let value: AggregateEventsResponseBody = {
  data: [
    {
      botCategory: "<value>",
      botName: "<value>",
      botStatus: "<value>",
      browserName: "<value>",
      country: "Svalbard & Jan Mayen Islands",
      deviceType: "<value>",
      environment: "<value>",
      eventData: "<value>",
      eventName: "<value>",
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
  ],
  query: {
    limit: 6706.89,
    since: "<value>",
    until: "<value>",
  },
  version: 4609.96,
};
```

## Fields

| Field                                                            | Type                                                             | Required                                                         | Description                                                      |
| ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| `data`                                                           | *models.AggregateEventsData*                                     | :heavy_check_mark:                                               | N/A                                                              |
| `query`                                                          | [models.AggregateEventsQuery](../models/aggregateeventsquery.md) | :heavy_check_mark:                                               | N/A                                                              |
| `version`                                                        | *number*                                                         | :heavy_check_mark:                                               | N/A                                                              |