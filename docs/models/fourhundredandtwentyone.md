# FourHundredAndTwentyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { FourHundredAndTwentyOne } from "@vercel/sdk/models/usereventpayload380configuration.js";

let value: FourHundredAndTwentyOne = {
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