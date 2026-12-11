# FiveHundredAndSixtyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSixtyEight } from "@vercel/sdk/models/fivehundredandfortynine.js";

let value: FiveHundredAndSixtyEight = {
  next: {
    enabled: true,
    projectScope: "none",
  },
  previous: {
    enabled: false,
    projectScope: "all",
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload568Next](../models/usereventpayload568next.md)         | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |
| `previous`                                                                     | [models.UserEventPayload568Previous](../models/usereventpayload568previous.md) | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |