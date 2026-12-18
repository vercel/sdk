# FiveHundredAndEighty

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEighty } from "@vercel/sdk/models/fivehundredandsixtyfour.js";

let value: FiveHundredAndEighty = {
  next: {
    enabled: true,
  },
  previous: {
    enabled: true,
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload580Next](../models/usereventpayload580next.md)         | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |
| `previous`                                                                     | [models.UserEventPayload580Previous](../models/usereventpayload580previous.md) | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |