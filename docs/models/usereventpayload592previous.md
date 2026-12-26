# UserEventPayload592Previous

Mirrors the `security-review` setting value in `@api/api-settings`.

## Example Usage

```typescript
import { UserEventPayload592Previous } from "@vercel/sdk/models/fivehundredandseventyeight.js";

let value: UserEventPayload592Previous = {
  enabled: false,
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `enabled`                                                                                    | *boolean*                                                                                    | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `projectIds`                                                                                 | *string*[]                                                                                   | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `projectScope`                                                                               | [models.PayloadProjectScope](../models/payloadprojectscope.md)                               | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `repositoryScope`                                                                            | [models.UserEventPayload592RepositoryScope](../models/usereventpayload592repositoryscope.md) | :heavy_minus_sign:                                                                           | N/A                                                                                          |