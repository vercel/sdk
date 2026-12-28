# FiveHundredAndNinetyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndNinetyFour } from "@vercel/sdk/models/fivehundredandeighty.js";

let value: FiveHundredAndNinetyFour = {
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
| `next`                                                                         | [models.UserEventPayload594Next](../models/usereventpayload594next.md)         | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |
| `previous`                                                                     | [models.UserEventPayload594Previous](../models/usereventpayload594previous.md) | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |