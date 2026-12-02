# ListOrganizationsResponseBody

## Example Usage

```typescript
import { ListOrganizationsResponseBody } from "@vercel/sdk/models/listorganizationsop.js";

let value: ListOrganizationsResponseBody = {
  organizations: [
    {
      avatar: "https://picsum.photos/seed/PMAmFU3E2p/3771/2599",
      createdAt: "1718341950926",
      organizationId: "<id>",
      slug: "<value>",
      teamCount: 3573.17,
      teamId: "<id>",
      updatedAt: "1735639654994",
    },
  ],
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `organizations`                                      | [models.Organizations](../models/organizations.md)[] | :heavy_check_mark:                                   | N/A                                                  |