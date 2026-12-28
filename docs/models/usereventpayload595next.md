# UserEventPayload595Next

## Example Usage

```typescript
import { UserEventPayload595Next } from "@vercel/sdk/models/fivehundredandeighty.js";

let value: UserEventPayload595Next = {
  enabled: false,
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `enabled`                                                                                    | *boolean*                                                                                    | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `repositoryScope`                                                                            | [models.UserEventPayload595RepositoryScope](../models/usereventpayload595repositoryscope.md) | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `attachScreenshots`                                                                          | *boolean*                                                                                    | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `autofix`                                                                                    | *boolean*                                                                                    | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `repositoriesWithAttachScreenshots`                                                          | *number*                                                                                     | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `repositoriesWithAutofix`                                                                    | *number*                                                                                     | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `repositoriesWithoutAttachScreenshots`                                                       | *number*                                                                                     | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `repositoriesWithoutAutofix`                                                                 | *number*                                                                                     | :heavy_minus_sign:                                                                           | N/A                                                                                          |