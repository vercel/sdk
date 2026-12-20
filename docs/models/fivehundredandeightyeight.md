# FiveHundredAndEightyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEightyEight } from "@vercel/sdk/models/fivehundredandseventytwo.js";

let value: FiveHundredAndEightyEight = {
  next: {
    enabled: false,
  },
  previous: {
    enabled: false,
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload588Next](../models/usereventpayload588next.md)         | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |
| `previous`                                                                     | [models.UserEventPayload588Previous](../models/usereventpayload588previous.md) | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |