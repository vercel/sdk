# Networks

## Example Usage

```typescript
import { Networks } from "@vercel/sdk/models/perimeter.js";

let value: Networks = {
  networkId: "<id>",
  region: "iad1",
};
```

## Fields

| Field                                          | Type                                           | Required                                       | Description                                    | Example                                        |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| `networkId`                                    | *string*                                       | :heavy_check_mark:                             | N/A                                            |                                                |
| `region`                                       | *string*                                       | :heavy_check_mark:                             | The Vercel region of the network, like `iad1`. | iad1                                           |