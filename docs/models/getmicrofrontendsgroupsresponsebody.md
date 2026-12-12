# GetMicrofrontendsGroupsResponseBody

## Example Usage

```typescript
import { GetMicrofrontendsGroupsResponseBody } from "@vercel/sdk/models/getmicrofrontendsgroupsop.js";

let value: GetMicrofrontendsGroupsResponseBody = {
  groups: [
    {
      group: {
        fallbackEnvironment: "<value>",
        id: "<id>",
        name: "<value>",
        slug: "<value>",
      },
      projects: [
        {
          id: "<id>",
          microfrontends: {
            enabled: true,
            groupIds: [
              "<value 1>",
            ],
            isDefaultApp: false,
            updatedAt: 6552.07,
          },
          name: "<value>",
        },
      ],
    },
  ],
  maxMicrofrontendsGroupsPerTeam: 7677.53,
  maxMicrofrontendsPerGroup: 3717.67,
};
```

## Fields

| Field                                  | Type                                   | Required                               | Description                            |
| -------------------------------------- | -------------------------------------- | -------------------------------------- | -------------------------------------- |
| `groups`                               | [models.Groups](../models/groups.md)[] | :heavy_check_mark:                     | N/A                                    |
| `maxMicrofrontendsGroupsPerTeam`       | *number*                               | :heavy_check_mark:                     | N/A                                    |
| `maxMicrofrontendsPerGroup`            | *number*                               | :heavy_check_mark:                     | N/A                                    |