# UpdateMicrofrontendsConnectConfigurations

## Example Usage

```typescript
import { UpdateMicrofrontendsConnectConfigurations } from "@vercel/sdk/models/updatemicrofrontendsprojectsresponse200applicationjsonresponsebodylatestdeploymentstype.js";

let value: UpdateMicrofrontendsConnectConfigurations = {
  buildsEnabled: true,
  connectConfigurationId: "<id>",
  createdAt: 5744.71,
  envId: "<id>",
  passive: true,
  updatedAt: 7608.59,
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `aws`                                                                  | [models.UpdateMicrofrontendsAws](../models/updatemicrofrontendsaws.md) | :heavy_minus_sign:                                                     | N/A                                                                    |
| `buildsEnabled`                                                        | *boolean*                                                              | :heavy_check_mark:                                                     | N/A                                                                    |
| `connectConfigurationId`                                               | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `createdAt`                                                            | *number*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `dc`                                                                   | *string*                                                               | :heavy_minus_sign:                                                     | N/A                                                                    |
| `envId`                                                                | *models.UpdateMicrofrontendsEnvId*                                     | :heavy_check_mark:                                                     | N/A                                                                    |
| `passive`                                                              | *boolean*                                                              | :heavy_check_mark:                                                     | N/A                                                                    |
| `updatedAt`                                                            | *number*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |