# UserEventPayload429Project

## Example Usage

```typescript
import { UserEventPayload429Project } from "@vercel/sdk/models/threehundredandninetyeight.js";

let value: UserEventPayload429Project = {
  invitedUserName: "<value>",
  name: "<value>",
  role: "PROJECT_DEVELOPER",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `id`                                                                   | *string*                                                               | :heavy_minus_sign:                                                     | N/A                                                                    |
| `invitedUserId`                                                        | *string*                                                               | :heavy_minus_sign:                                                     | N/A                                                                    |
| `invitedUserName`                                                      | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `name`                                                                 | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `role`                                                                 | [models.UserEventPayload429Role](../models/usereventpayload429role.md) | :heavy_check_mark:                                                     | N/A                                                                    |