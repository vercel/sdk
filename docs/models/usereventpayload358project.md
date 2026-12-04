# UserEventPayload358Project

## Example Usage

```typescript
import { UserEventPayload358Project } from "@vercel/sdk/models/threehundredandthirtyfive.js";

let value: UserEventPayload358Project = {
  invitedUserName: "<value>",
  name: "<value>",
  role: "ADMIN",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `id`                                                                   | *string*                                                               | :heavy_minus_sign:                                                     | N/A                                                                    |
| `invitedUserId`                                                        | *string*                                                               | :heavy_minus_sign:                                                     | N/A                                                                    |
| `invitedUserName`                                                      | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `name`                                                                 | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `role`                                                                 | [models.UserEventPayload358Role](../models/usereventpayload358role.md) | :heavy_check_mark:                                                     | N/A                                                                    |