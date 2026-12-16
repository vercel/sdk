# Notifications

## Example Usage

```typescript
import { Notifications } from "@vercel/sdk/models/putpageintegrityconfigop.js";

let value: Notifications = {
  enabled: true,
};
```

## Fields

| Field                                                    | Type                                                     | Required                                                 | Description                                              |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| `enabled`                                                | *boolean*                                                | :heavy_check_mark:                                       | N/A                                                      |
| `autosubscribeOwners`                                    | *boolean*                                                | :heavy_minus_sign:                                       | N/A                                                      |
| `connectSrcEnabled`                                      | *boolean*                                                | :heavy_minus_sign:                                       | N/A                                                      |
| `userPreferences`                                        | [models.UserPreferences](../models/userpreferences.md)[] | :heavy_minus_sign:                                       | N/A                                                      |