# UserEventPayload568Previous

Mirrors the `security-review` setting value in `@api/api-settings`.

## Example Usage

```typescript
import { UserEventPayload568Previous } from "@vercel/sdk/models/fivehundredandfortynine.js";

let value: UserEventPayload568Previous = {
  enabled: false,
  projectScope: "none",
};
```

## Fields

| Field                                                                                        | Type                                                                                         | Required                                                                                     | Description                                                                                  |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `enabled`                                                                                    | *boolean*                                                                                    | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `projectIds`                                                                                 | *string*[]                                                                                   | :heavy_minus_sign:                                                                           | N/A                                                                                          |
| `projectScope`                                                                               | [models.PayloadProjectScope](../models/payloadprojectscope.md)                               | :heavy_check_mark:                                                                           | N/A                                                                                          |
| `repositoryScope`                                                                            | [models.UserEventPayload568RepositoryScope](../models/usereventpayload568repositoryscope.md) | :heavy_minus_sign:                                                                           | N/A                                                                                          |