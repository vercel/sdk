# UserEventPayload430Project

## Example Usage

```typescript
import { UserEventPayload430Project } from "@vercel/sdk/models/threehundredandninetynine.js";

let value: UserEventPayload430Project = {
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
| `role`                                                                 | [models.UserEventPayload430Role](../models/usereventpayload430role.md) | :heavy_check_mark:                                                     | N/A                                                                    |