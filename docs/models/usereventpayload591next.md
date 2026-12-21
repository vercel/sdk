# UserEventPayload591Next

## Example Usage

```typescript
import { UserEventPayload591Next } from "@vercel/sdk/models/fivehundredandseventyfour.js";

let value: UserEventPayload591Next = {
  enabled: true,
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `enabled`                                                                                    | *boolean*                                                                                    | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `repositoryScope`                                                                            | [models.UserEventPayload591RepositoryScope](../models/usereventpayload591repositoryscope.md) | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `attachScreenshots`                                                                          | *boolean*                                                                                    | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `autofix`                                                                                    | *boolean*                                                                                    | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `repositoriesWithAttachScreenshots`                                                          | *number*                                                                                     | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `repositoriesWithAutofix`                                                                    | *number*                                                                                     | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `repositoriesWithoutAttachScreenshots`                                                       | *number*                                                                                     | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `repositoriesWithoutAutofix`                                                                 | *number*                                                                                     | :heavy_minus_sign:                                                                           | N/A                                                                                          |