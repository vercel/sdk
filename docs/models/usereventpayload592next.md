# UserEventPayload592Next

Mirrors the `security-review` setting value in `@api/api-settings`.

## Example Usage

```typescript
import { UserEventPayload592Next } from "@vercel/sdk/models/fivehundredandseventyeight.js";

let value: UserEventPayload592Next = {
  enabled: false,
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `enabled`                                                                              | *boolean*                                                                              | :heavy_check_mark:                                                                     | N/A                                                                                    |
| `projectIds`                                                                           | *string*[]                                                                             | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `projectScope`                                                                         | [models.UserEventPayloadProjectScope](../models/usereventpayloadprojectscope.md)       | :heavy_minus_sign:                                                                     | N/A                                                                                    |
| `repositoryScope`                                                                      | [models.UserEventPayloadRepositoryScope](../models/usereventpayloadrepositoryscope.md) | :heavy_minus_sign:                                                                     | N/A                                                                                    |