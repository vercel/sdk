# UpdateOrganizationRequest

## Example Usage

```typescript
import { UpdateOrganizationRequest } from "@vercel/sdk/models/updateorganizationop.js";

let value: UpdateOrganizationRequest = {
  organizationId: "<id>",
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `organizationId`                                                                   | *string*                                                                           | :heavy_check_mark:                                                                 | The ID or slug of the organization.                                                |
| `requestBody`                                                                      | [models.UpdateOrganizationRequestBody](../models/updateorganizationrequestbody.md) | :heavy_minus_sign:                                                                 | N/A                                                                                |