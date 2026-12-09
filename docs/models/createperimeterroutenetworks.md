# CreatePerimeterRouteNetworks

## Example Usage

```typescript
import { CreatePerimeterRouteNetworks } from "@vercel/sdk/models/createperimeterop.js";

let value: CreatePerimeterRouteNetworks = {
  networkId: "<id>",
  region: "<value>",
};
```

## Fields

| Field                                          | Type                                           | Required                                       | Description                                    |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| `networkId`                                    | *string*                                       | :heavy_check_mark:                             | N/A                                            |
| `region`                                       | *string*                                       | :heavy_check_mark:                             | The Vercel region of the network, like `iad1`. |