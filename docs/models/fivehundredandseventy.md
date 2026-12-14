# FiveHundredAndSeventy

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventy } from "@vercel/sdk/models/fivehundredandfiftyone.js";

let value: FiveHundredAndSeventy = {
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
| `next`                                                                         | [models.UserEventPayload570Next](../models/usereventpayload570next.md)         | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |
| `previous`                                                                     | [models.UserEventPayload570Previous](../models/usereventpayload570previous.md) | :heavy_check_mark:                                                             | Mirrors the `security-review` setting value in `@api/api-settings`.            |