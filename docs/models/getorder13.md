# GetOrder13

## Example Usage

```typescript
import { GetOrder13 } from "@vercel/sdk/models/getorderop.js";

let value: GetOrder13 = {
  code: "tld-outage",
  details: {
    tlds: [
      {
        tldName: "<value>",
        endsAt: "<value>",
      },
    ],
  },
};
```

## Fields

| Field                                        | Type                                         | Required                                     | Description                                  |
| -------------------------------------------- | -------------------------------------------- | -------------------------------------------- | -------------------------------------------- |
| `code`                                       | *"tld-outage"*                               | :heavy_check_mark:                           | N/A                                          |
| `details`                                    | [models.OneDetails](../models/onedetails.md) | :heavy_check_mark:                           | N/A                                          |