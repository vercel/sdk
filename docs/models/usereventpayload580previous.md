# UserEventPayload580Previous

Mirrors the `security-review` setting value in `@api/api-settings`.

## Example Usage

```typescript
import { UserEventPayload580Previous } from "@vercel/sdk/models/fivehundredandsixtyfour.js";

let value: UserEventPayload580Previous = {
  enabled: false,
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `enabled`                                                                                    | *boolean*                                                                                    | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `projectIds`                                                                                 | *string*[]                                                                                   | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `projectScope`                                                                               | [models.PayloadProjectScope](../models/payloadprojectscope.md)                               | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `repositoryScope`                                                                            | [models.UserEventPayload580RepositoryScope](../models/usereventpayload580repositoryscope.md) | :heavy_minus_sign:                                                                           | N/A                                                                                          |