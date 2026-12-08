# ThreeHundredAndNinetyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndNinetyThree } from "@vercel/sdk/models/usereventpayload347action.js";

let value: ThreeHundredAndNinetyThree = {
  oldPasswordProtection: {
    deploymentType: "all",
  },
  passwordProtection: {
    deploymentType: "all",
  },
  scope: "team",
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `oldPasswordProtection`                                                          | [models.PayloadOldPasswordProtection](../models/payloadoldpasswordprotection.md) | :heavy_check_mark:                                                               | N/A                                                                              |
| `passwordChanged`                                                                | *boolean*                                                                        | :heavy_minus_sign:                                                               | N/A                                                                              |
| `passwordProtection`                                                             | [models.PayloadPasswordProtection](../models/payloadpasswordprotection.md)       | :heavy_check_mark:                                                               | N/A                                                                              |
| `scope`                                                                          | [models.UserEventPayload393Scope](../models/usereventpayload393scope.md)         | :heavy_check_mark:                                                               | N/A                                                                              |