# ListAiGatewayByokCredentialsCredentials

## Example Usage

```typescript
import { ListAiGatewayByokCredentialsCredentials } from "@vercel/sdk/models/listaigatewaybyokcredentialsop.js";

let value: ListAiGatewayByokCredentialsCredentials = {
  active: false,
  createdAt: 4374.57,
  credential: "<value>",
  credentialId: "<id>",
  deleted: true,
  lastFourChars: "<value>",
  modelMappings: [
    {
      customModelId: "<id>",
      gatewayModelSlug: "<value>",
    },
  ],
  name: "<value>",
  ownerId: "<id>",
  providerSlug: "<value>",
  rotatedAt: 4976.42,
  updatedAt: 866.02,
  zeroDataRetention: false,
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `active`                                             | *boolean*                                            | :heavy_check_mark:                                   | N/A                                                  |
| `createdAt`                                          | *number*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `credential`                                         | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `credentialId`                                       | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `deleted`                                            | *boolean*                                            | :heavy_check_mark:                                   | N/A                                                  |
| `lastFourChars`                                      | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `modelMappings`                                      | [models.ModelMappings](../models/modelmappings.md)[] | :heavy_check_mark:                                   | N/A                                                  |
| `name`                                               | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `ownerId`                                            | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `providerSlug`                                       | *string*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `rotatedAt`                                          | *number*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `updatedAt`                                          | *number*                                             | :heavy_check_mark:                                   | N/A                                                  |
| `zeroDataRetention`                                  | *boolean*                                            | :heavy_check_mark:                                   | N/A                                                  |