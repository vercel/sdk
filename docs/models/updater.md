# Updater

## Example Usage

```typescript
import { Updater } from "@vercel/sdk/models/getpageintegrityconfigop.js";

let value: Updater = {
  id: "<id>",
  type: "app",
};
```

## Fields

| Field                                                                                                                       | Type                                                                                                                        | Required                                                                                                                    | Description                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                        | *string*                                                                                                                    | :heavy_check_mark:                                                                                                          | The ID of the actor.                                                                                                        |
| `name`                                                                                                                      | *string*                                                                                                                    | :heavy_minus_sign:                                                                                                          | The display name of an app or integration actor, when available. Only set when reading Page Integrity inventory and config. |
| `type`                                                                                                                      | [models.GetPageIntegrityConfigSecurityResponseType](../models/getpageintegrityconfigsecurityresponsetype.md)                | :heavy_check_mark:                                                                                                          | The type of the actor.                                                                                                      |