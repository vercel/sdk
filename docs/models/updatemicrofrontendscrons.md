# UpdateMicrofrontendsCrons

## Example Usage

```typescript
import { UpdateMicrofrontendsCrons } from "@vercel/sdk/models/updatemicrofrontendsprojectsresponse200applicationjsonresponsebodylatestdeploymentstype.js";

let value: UpdateMicrofrontendsCrons = {
  definitions: [],
  deploymentId: "<id>",
  disabledAt: 3879.41,
  enabledAt: 3624.36,
  updatedAt: 8806.92,
};
```

## Fields

| Field                                                                                                                              | Type                                                                                                                               | Required                                                                                                                           | Description                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `definitions`                                                                                                                      | [models.UpdateMicrofrontendsDefinitions](../models/updatemicrofrontendsdefinitions.md)[]                                           | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |
| `deploymentId`                                                                                                                     | *string*                                                                                                                           | :heavy_check_mark:                                                                                                                 | The ID of the Deployment from which the definitions originated.                                                                    |
| `disabledAt`                                                                                                                       | *number*                                                                                                                           | :heavy_check_mark:                                                                                                                 | The time the feature was disabled for this project.                                                                                |
| `enabledAt`                                                                                                                        | *number*                                                                                                                           | :heavy_check_mark:                                                                                                                 | The time the feature was enabled for this project. Note: It enables automatically with the first Deployment that outputs cronjobs. |
| `updatedAt`                                                                                                                        | *number*                                                                                                                           | :heavy_check_mark:                                                                                                                 | N/A                                                                                                                                |