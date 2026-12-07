# FiveHundredAndFiftyFive

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndFiftyFive } from "@vercel/sdk/models/fivehundredandthirtyone.js";

let value: FiveHundredAndFiftyFive = {
  next: {
    enabled: false,
    projectScope: "none",
  },
  previous: {
    enabled: false,
    projectScope: "selected",
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload555Next](../models/usereventpayload555next.md)         | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |
| `previous`                                                                     | [models.UserEventPayload555Previous](../models/usereventpayload555previous.md) | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |