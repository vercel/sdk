# RequestBody15

Toggle bot ID

## Example Usage

```typescript
import { RequestBody15 } from "@vercel/sdk/models/updatefirewallconfigop.js";

let value: RequestBody15 = {
  action: "botId.toggle",
  value: true,
};
```

## Fields

| Field                                                                                                         | Type                                                                                                          | Required                                                                                                      | Description                                                                                                   |
| ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `action`                                                                                                      | *"botId.toggle"*                                                                                              | :heavy_check_mark:                                                                                            | N/A                                                                                                           |
| `id`                                                                                                          | *null*                                                                                                        | :heavy_minus_sign:                                                                                            | N/A                                                                                                           |
| `value`                                                                                                       | *boolean*                                                                                                     | :heavy_check_mark:                                                                                            | Set to true for Deep Analysis (requires Pro or Enterprise) or false for Basic BotID (available on all plans). |