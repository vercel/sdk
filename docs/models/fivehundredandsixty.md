# FiveHundredAndSixty

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSixty } from "@vercel/sdk/models/fivehundredandthirtysix.js";

let value: FiveHundredAndSixty = {
  next: {
    enabled: false,
    projectScope: "none",
  },
  previous: {
    enabled: false,
    projectScope: "none",
  },
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload560Next](../models/usereventpayload560next.md)         | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |
| `previous`                                                                     | [models.UserEventPayload560Previous](../models/usereventpayload560previous.md) | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |