# PutPerimeterDefaultRouteNetworks

## Example Usage

```typescript
import { PutPerimeterDefaultRouteNetworks } from "@vercel/sdk/models/putperimeterop.js";

let value: PutPerimeterDefaultRouteNetworks = {
  networkId: "<id>",
  region: "<value>",
};
```

## Fields

| Field                                          | Type                                           | Required                                       | Description                                    |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| `networkId`                                    | *string*                                       | :heavy_check_mark:                             | N/A                                            |
| `region`                                       | *string*                                       | :heavy_check_mark:                             | The Vercel region of the network, like `iad1`. |