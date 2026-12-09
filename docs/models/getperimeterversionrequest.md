# GetPerimeterVersionRequest

## Example Usage

```typescript
import { GetPerimeterVersionRequest } from "@vercel/sdk/models/getperimeterversionop.js";

let value: GetPerimeterVersionRequest = {
  perimeterId: "pmtr_abcdefghijklmnopqrstuvwxyz01",
  number: 760802,
  teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  slug: "my-team-url-slug",
};
```

## Fields

| Field                                                    | Type                                                     | Required                                                 | Description                                              | Example                                                  |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| `perimeterId`                                            | *string*                                                 | :heavy_check_mark:                                       | The perimeter ID.                                        |                                                          |
| `number`                                                 | *number*                                                 | :heavy_check_mark:                                       | The perimeter version.                                   |                                                          |
| `teamId`                                                 | *string*                                                 | :heavy_minus_sign:                                       | The Team identifier to perform the request on behalf of. | team_1a2b3c4d5e6f7g8h9i0j1k2l                            |
| `slug`                                                   | *string*                                                 | :heavy_minus_sign:                                       | The Team slug to perform the request on behalf of.       | my-team-url-slug                                         |