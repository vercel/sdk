# Twelve

The payload of the event, if requested.

## Example Usage

```typescript
import { Twelve } from "@vercel/sdk/models/usereventactasreferenceskind.js";

let value: Twelve = {
  namespace: "<value>",
  projectId: "<id>",
  projectName: "<value>",
  scheduleId: "<id>",
  scheduleName: "<value>",
  updatedFields: [],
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