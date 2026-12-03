# FiveHundredAndFiftySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFiftySeven } from "@vercel/sdk/models/mxoutcome.js";

let value: FiveHundredAndFiftySeven = {
  next: {
    enabled: true,
    issuerUrls: [],
  },
  previous: {
    enabled: true,
    issuerUrls: [],
  },
  scope: "organization",
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload557Next](../models/usereventpayload557next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload557Previous](../models/usereventpayload557previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |
| `scope`                                                                        | [models.UserEventPayload557Scope](../models/usereventpayload557scope.md)       | :heavy_check_mark:                                                             | N/A                                                                            |