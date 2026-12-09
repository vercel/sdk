# RollbackPerimeterRequest

## Example Usage

```typescript
import { RollbackPerimeterRequest } from "@vercel/sdk/models/rollbackperimeterop.js";

let value: RollbackPerimeterRequest = {
  perimeterId: "pmtr_abcdefghijklmnopqrstuvwxyz01",
  previousVersion: 548603,
  teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  slug: "my-team-url-slug",
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      | Example                                                                          |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `perimeterId`                                                                    | *string*                                                                         | :heavy_check_mark:                                                               | The perimeter ID.                                                                |                                                                                  |
| `previousVersion`                                                                | *number*                                                                         | :heavy_check_mark:                                                               | The version that must still be current for this mutation.                        |                                                                                  |
| `teamId`                                                                         | *string*                                                                         | :heavy_minus_sign:                                                               | The Team identifier to perform the request on behalf of.                         | team_1a2b3c4d5e6f7g8h9i0j1k2l                                                    |
| `slug`                                                                           | *string*                                                                         | :heavy_minus_sign:                                                               | The Team slug to perform the request on behalf of.                               | my-team-url-slug                                                                 |
| `requestBody`                                                                    | [models.RollbackPerimeterRequestBody](../models/rollbackperimeterrequestbody.md) | :heavy_minus_sign:                                                               | N/A                                                                              |                                                                                  |