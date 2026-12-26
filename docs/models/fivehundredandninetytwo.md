# FiveHundredAndNinetyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndNinetyTwo } from "@vercel/sdk/models/fivehundredandseventyeight.js";

let value: FiveHundredAndNinetyTwo = {
  next: {
    enabled: false,
  },
  previous: {
    enabled: true,
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload592Next](../models/usereventpayload592next.md)         | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |
| `previous`                                                                     | [models.UserEventPayload592Previous](../models/usereventpayload592previous.md) | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |