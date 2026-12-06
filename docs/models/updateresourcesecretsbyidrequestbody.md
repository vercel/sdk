# UpdateResourceSecretsByIdRequestBody

## Example Usage

```typescript
import { UpdateResourceSecretsByIdRequestBody } from "@vercel/sdk/models/updateresourcesecretsbyidop.js";

let value: UpdateResourceSecretsByIdRequestBody = {
  secrets: [
    {
      name: "<value>",
      value: "<value>",
    },
  ],
};
```

## Fields

| Field                                                                                                                                                                                                   | Type                                                                                                                                                                                                    | Required                                                                                                                                                                                                | Description                                                                                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `secrets`                                                                                                                                                                                               | [models.UpdateResourceSecretsByIdSecrets](../models/updateresourcesecretsbyidsecrets.md)[]                                                                                                              | :heavy_check_mark:                                                                                                                                                                                      | N/A                                                                                                                                                                                                     |
| `partial`                                                                                                                                                                                               | *boolean*                                                                                                                                                                                               | :heavy_minus_sign:                                                                                                                                                                                      | If true, will only overwrite the provided secrets instead of replacing all secrets.                                                                                                                     |
| `removeSecrets`                                                                                                                                                                                         | *string*[]                                                                                                                                                                                              | :heavy_minus_sign:                                                                                                                                                                                      | Names of secrets to remove from the resource. Requires `partial: true`. The listed secrets are removed and all other existing secrets are kept. A name cannot be in both `secrets` and `removeSecrets`. |