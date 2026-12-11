# UserEventPayload437Project

## Example Usage

```typescript
import { UserEventPayload437Project } from "@vercel/sdk/models/fourhundredandthirteen.js";

let value: UserEventPayload437Project = {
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
| `role`                                                                 | [models.UserEventPayload437Role](../models/usereventpayload437role.md) | :heavy_check_mark:                                                     | N/A                                                                    |