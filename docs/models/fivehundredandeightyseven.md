# FiveHundredAndEightySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEightySeven } from "@vercel/sdk/models/fivehundredandseventyone.js";

let value: FiveHundredAndEightySeven = {
  next: {
    enabled: true,
  },
  previous: {
    enabled: false,
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload587Next](../models/usereventpayload587next.md)         | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |
| `previous`                                                                     | [models.UserEventPayload587Previous](../models/usereventpayload587previous.md) | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |