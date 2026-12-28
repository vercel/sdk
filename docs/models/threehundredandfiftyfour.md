# ThreeHundredAndFiftyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndFiftyFour } from "@vercel/sdk/models/usereventpayload322refreshperiod.js";

let value: ThreeHundredAndFiftyFour = {
  databaseId: "<id>",
  environment: "<value>",
  projectId: "<id>",
  projectName: "<value>",
  expiresAt: 3939.2,
};
```

## Fields

| Field                                                      | Type                                                       | Required                                                   | Description                                                |
| ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- |
| `branch`                                                   | *string*                                                   | :heavy_minus_sign:                                         | N/A                                                        |
| `databaseId`                                               | *string*                                                   | :heavy_check_mark:                                         | N/A                                                        |
| `environment`                                              | *string*                                                   | :heavy_check_mark:                                         | N/A                                                        |
| `projectId`                                                | *string*                                                   | :heavy_check_mark:                                         | N/A                                                        |
| `projectName`                                              | *string*                                                   | :heavy_check_mark:                                         | N/A                                                        |
| `expiresAt`                                                | *number*                                                   | :heavy_check_mark:                                         | When the token stops opening connections, in milliseconds. |