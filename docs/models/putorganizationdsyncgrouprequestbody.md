# PutOrganizationDsyncGroupRequestBody

## Example Usage

```typescript
import { PutOrganizationDsyncGroupRequestBody } from "@vercel/sdk/models/putorganizationdsyncgroupop.js";

let value: PutOrganizationDsyncGroupRequestBody = {
  assignments: {},
};
```

## Fields

| Field                                                                                                  | Type                                                                                                   | Required                                                                                               | Description                                                                                            |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| `assignments`                                                                                          | [models.PutOrganizationDsyncGroupAssignments](../models/putorganizationdsyncgroupassignments.md)       | :heavy_check_mark:                                                                                     | The group's configuration. Empty assignments record an explicit decision to grant the group no access. |
| `overrideLockout`                                                                                      | *boolean*                                                                                              | :heavy_minus_sign:                                                                                     | Save even if the change would leave the root team without an owner or an Organization Admin.           |