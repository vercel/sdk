# FiveHundredAndNinety

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndNinety } from "@vercel/sdk/models/fivehundredandseventyfour.js";

let value: FiveHundredAndNinety = {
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
| `next`                                                                         | [models.UserEventPayload590Next](../models/usereventpayload590next.md)         | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |
| `previous`                                                                     | [models.UserEventPayload590Previous](../models/usereventpayload590previous.md) | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |