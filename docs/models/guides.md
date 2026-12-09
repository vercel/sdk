# Guides

## Example Usage

```typescript
import { Guides } from "@vercel/sdk/models/createintegrationstoredirectresponsebody.js";

let value: Guides = {
  framework: "<value>",
  steps: [],
  title: "<value>",
};
```

## Fields

| Field                                                                                                                                      | Type                                                                                                                                       | Required                                                                                                                                   | Description                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `credentialTypes`                                                                                                                          | [models.CreateIntegrationStoreDirectIntegrationsCredentialTypes](../models/createintegrationstoredirectintegrationscredentialtypes.md)[][] | :heavy_minus_sign:                                                                                                                         | N/A                                                                                                                                        |
| `framework`                                                                                                                                | *string*                                                                                                                                   | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `steps`                                                                                                                                    | [models.Steps](../models/steps.md)[]                                                                                                       | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |
| `title`                                                                                                                                    | *string*                                                                                                                                   | :heavy_check_mark:                                                                                                                         | N/A                                                                                                                                        |