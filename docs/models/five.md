# Five

The payload of the event, if requested.

## Example Usage

```typescript
import { Five } from "@vercel/sdk/models/userevent.js";

let value: Five = {
  namespace: "<value>",
  projectId: "<id>",
  projectName: "<value>",
  scheduleId: "<id>",
  scheduleName: "<value>",
  updatedFields: [
    "payload",
  ],
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `namespace`                                          | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `projectId`                                          | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `projectName`                                        | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `scheduleId`                                         | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `scheduleName`                                       | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `updatedFields`                                      | [models.UpdatedFields](../models/updatedfields.md)[] | :heavy_check_mark:                                   | N/A                                                  |