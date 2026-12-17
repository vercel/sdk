# FourHundredAndTwenty

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndTwenty } from "@vercel/sdk/models/usereventpayload378configuration.js";

let value: FourHundredAndTwenty = {
  issuerId: "<id>",
  issuerName: "<value>",
  kind: "<value>",
  policyKey: "<value>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `appId`            | *string*           | :heavy_minus_sign: | N/A                |
| `grantId`          | *string*           | :heavy_minus_sign: | N/A                |
| `issuerId`         | *string*           | :heavy_check_mark: | N/A                |
| `issuerName`       | *string*           | :heavy_check_mark: | N/A                |
| `issuerUrl`        | *string*           | :heavy_minus_sign: | N/A                |
| `kind`             | *string*           | :heavy_check_mark: | N/A                |
| `policyKey`        | *string*           | :heavy_check_mark: | N/A                |