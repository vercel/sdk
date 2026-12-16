# UserEventPayload571Previous

Mirrors the `security-review` setting value in `@api/api-settings`.

## Example Usage

```typescript
import { UserEventPayload571Previous } from "@vercel/sdk/models/fivehundredandfiftytwo.js";

let value: UserEventPayload571Previous = {
  enabled: true,
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `enabled`                                                                                    | *boolean*                                                                                    | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `projectIds`                                                                                 | *string*[]                                                                                   | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `projectScope`                                                                               | [models.PayloadProjectScope](../models/payloadprojectscope.md)                               | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `repositoryScope`                                                                            | [models.UserEventPayload571RepositoryScope](../models/usereventpayload571repositoryscope.md) | :heavy_minus_sign:                                                                           | N/A                                                                                          |