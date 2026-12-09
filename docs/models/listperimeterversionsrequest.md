# ListPerimeterVersionsRequest

## Example Usage

```typescript
import { ListPerimeterVersionsRequest } from "@vercel/sdk/models/listperimeterversionsop.js";

let value: ListPerimeterVersionsRequest = {
  perimeterId: "pmtr_abcdefghijklmnopqrstuvwxyz01",
  teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
  slug: "my-team-url-slug",
};
```

## Fields

| Field                                                    | Type                                                     | Required                                                 | Description                                              | Example                                                  |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| `perimeterId`                                            | *string*                                                 | :heavy_check_mark:                                       | The perimeter ID.                                        |                                                          |
| `limit`                                                  | *number*                                                 | :heavy_minus_sign:                                       | Maximum number of versions to return.                    |                                                          |
| `next`                                                   | *string*                                                 | :heavy_minus_sign:                                       | Continuation cursor for the next page.                   |                                                          |
| `teamId`                                                 | *string*                                                 | :heavy_minus_sign:                                       | The Team identifier to perform the request on behalf of. | team_1a2b3c4d5e6f7g8h9i0j1k2l                            |
| `slug`                                                   | *string*                                                 | :heavy_minus_sign:                                       | The Team slug to perform the request on behalf of.       | my-team-url-slug                                         |