# FiveHundredAndSeventyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventyNine } from "@vercel/sdk/models/fivehundredandsixty.js";

let value: FiveHundredAndSeventyNine = {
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
| `next`                                                                         | [models.UserEventPayload579Next](../models/usereventpayload579next.md)         | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |
| `previous`                                                                     | [models.UserEventPayload579Previous](../models/usereventpayload579previous.md) | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |