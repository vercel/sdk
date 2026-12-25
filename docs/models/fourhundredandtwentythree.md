# FourHundredAndTwentyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndTwentyThree } from "@vercel/sdk/models/usereventpayload392action.js";

let value: FourHundredAndTwentyThree = {
  algorithm: "<value>",
  issuerId: "<id>",
  issuerName: "<value>",
  origin: "<value>",
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `algorithm`                                                        | *string*                                                           | :heavy_check_mark:                                                 | N/A                                                                |
| `appId`                                                            | *string*                                                           | :heavy_minus_sign:                                                 | N/A                                                                |
| `grantId`                                                          | *string*                                                           | :heavy_minus_sign:                                                 | N/A                                                                |
| `issuerId`                                                         | *string*                                                           | :heavy_check_mark:                                                 | N/A                                                                |
| `issuerName`                                                       | *string*                                                           | :heavy_check_mark:                                                 | N/A                                                                |
| `issuerUrl`                                                        | *string*                                                           | :heavy_minus_sign:                                                 | N/A                                                                |
| `managedBy`                                                        | *string*                                                           | :heavy_minus_sign:                                                 | N/A                                                                |
| `origin`                                                           | *string*                                                           | :heavy_check_mark:                                                 | N/A                                                                |
| `policyKind`                                                       | *string*                                                           | :heavy_minus_sign:                                                 | The kind of the policy attached while creating the issuer, if any. |