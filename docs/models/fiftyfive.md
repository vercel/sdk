# FiftyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FiftyFive } from "@vercel/sdk/models/resources.js";

let value: FiftyFive = {
  actorAccountId: 136.83,
  actorLogin: "<value>",
  gitOwnerName: "<value>",
  gitRepositoryName: "<value>",
  headSha: "<value>",
  prNumber: 9825.73,
  reviewUrl: "https://shameless-gazebo.net/",
  team: "<value>",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `actorAccountId`                                                       | *number*                                                               | :heavy_check_mark:                                                     | Stable GitHub user id.                                                 |
| `actorLogin`                                                           | *string*                                                               | :heavy_check_mark:                                                     | Display name only. Logins are mutable; join on `actorAccountId`.       |
| `gitOwnerName`                                                         | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `gitRepositoryName`                                                    | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `headSha`                                                              | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `isAuthor`                                                             | *boolean*                                                              | :heavy_minus_sign:                                                     | The actor opted in on their own pull request instead of approving it.  |
| `prNumber`                                                             | *number*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `reviewUrl`                                                            | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `team`                                                                 | *string*                                                               | :heavy_check_mark:                                                     | The `:must-assume` team the approval counted for, e.g. "vercel/leads". |