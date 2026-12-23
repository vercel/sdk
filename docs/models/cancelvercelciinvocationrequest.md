# CancelVercelCiInvocationRequest

## Example Usage

```typescript
import { CancelVercelCiInvocationRequest } from "@vercel/sdk/models/cancelvercelciinvocationop.js";

let value: CancelVercelCiInvocationRequest = {
  invocationId: "<id>",
  attempt: "1123",
  slug: "my-team-url-slug",
  teamId: "team_1a2b3c4d5e6f7g8h9i0j1k2l",
};
```

## Fields

| Field                                                                                                              | Type                                                                                                               | Required                                                                                                           | Description                                                                                                        | Example                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| `invocationId`                                                                                                     | *string*                                                                                                           | :heavy_check_mark:                                                                                                 | Invocation ID, with or without the `invo1_` prefix (for example, the ID from a `vercel.com/<team>/~/ci/<id>` URL). |                                                                                                                    |
| `attempt`                                                                                                          | *string*                                                                                                           | :heavy_check_mark:                                                                                                 | N/A                                                                                                                |                                                                                                                    |
| `slug`                                                                                                             | *string*                                                                                                           | :heavy_minus_sign:                                                                                                 | N/A                                                                                                                | my-team-url-slug                                                                                                   |
| `teamId`                                                                                                           | *string*                                                                                                           | :heavy_minus_sign:                                                                                                 | The Team identifier to perform the request on behalf of.                                                           | team_1a2b3c4d5e6f7g8h9i0j1k2l                                                                                      |