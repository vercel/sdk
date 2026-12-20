# UserEventPayload588Previous

Mirrors the `security-review` setting value in `@api/api-settings`.

## Example Usage

```typescript
import { UserEventPayload588Previous } from "@vercel/sdk/models/fivehundredandseventytwo.js";

let value: UserEventPayload588Previous = {
  enabled: false,
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `enabled`                                                                                    | *boolean*                                                                                    | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `projectIds`                                                                                 | *string*[]                                                                                   | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `projectScope`                                                                               | [models.PayloadProjectScope](../models/payloadprojectscope.md)                               | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `repositoryScope`                                                                            | [models.UserEventPayload588RepositoryScope](../models/usereventpayload588repositoryscope.md) | :heavy_minus_sign:                                                                           | N/A                                                                                          |