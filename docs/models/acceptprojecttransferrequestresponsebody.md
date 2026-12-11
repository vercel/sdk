# AcceptProjectTransferRequestResponseBody

The API accepted the request and started the transfer. The transfer continues after this response. The transfer is complete when `GET /v9/projects/{idOrName}` in the destination team returns a value for `transferCompletedAt`.

## Example Usage

```typescript
import { AcceptProjectTransferRequestResponseBody } from "@vercel/sdk/models/acceptprojecttransferrequestop.js";

let value: AcceptProjectTransferRequestResponseBody = {
  partnerCalls: [],
  projectName: "<value>",
  resourceTransferErrors: [
    {},
  ],
  transferredStoreIds: [],
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `partnerCalls`                                                         | [models.PartnerCalls](../models/partnercalls.md)[]                     | :heavy_check_mark:                                                     | N/A                                                                    |
| `projectName`                                                          | *string*                                                               | :heavy_check_mark:                                                     | N/A                                                                    |
| `resourceTransferErrors`                                               | [models.ResourceTransferErrors](../models/resourcetransfererrors.md)[] | :heavy_check_mark:                                                     | N/A                                                                    |
| `transferredStoreIds`                                                  | *string*[]                                                             | :heavy_check_mark:                                                     | N/A                                                                    |