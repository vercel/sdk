# GetPerimeterRequest

## Example Usage

```typescript
import { GetPerimeterRequest } from "@vercel/sdk/models/getperimeterop.js";

let value: GetPerimeterRequest = {
  perimeterId: "<id>",
  teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  slug: "my-team-url-slug",
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        | Example                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `perimeterId`                                                                                                      | *any*                                                                                                              | :heavy_check_mark:                                                                                                 | The perimeter ID, or a current or former perimeter name. A former name resolves until another perimeter claims it. |                                                                                                                    |
| `teamId`                                                                                                           | *string*                                                                                                           | :heavy_minus_sign:                                                                                                 | The Team identifier to perform the request on behalf of.                                                           | team_1a2b3c4d5e6f7g8h9i0j1k2l                                                                                      |
| `slug`                                                                                                             | *string*                                                                                                           | :heavy_minus_sign:                                                                                                 | The Team slug to perform the request on behalf of.                                                                 | my-team-url-slug                                                                                                   |