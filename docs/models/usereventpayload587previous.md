# UserEventPayload587Previous

Mirrors the `security-review` setting value in `@api/api-settings`.

## Example Usage

```typescript
import { UserEventPayload587Previous } from "@vercel/sdk/models/fivehundredandseventyone.js";

let value: UserEventPayload587Previous = {
  enabled: false,
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `enabled`                                                                                    | *boolean*                                                                                    | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `projectIds`                                                                                 | *string*[]                                                                                   | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `projectScope`                                                                               | [models.PayloadProjectScope](../models/payloadprojectscope.md)                               | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `repositoryScope`                                                                            | [models.UserEventPayload587RepositoryScope](../models/usereventpayload587repositoryscope.md) | :heavy_minus_sign:                                                                           | N/A                                                                                          |