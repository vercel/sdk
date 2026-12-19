# FiveHundredAndEightySix

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEightySix } from "@vercel/sdk/models/fivehundredandseventyone.js";

let value: FiveHundredAndEightySix = {
  next: {},
  previous: {},
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload586Next](../models/usereventpayload586next.md)         | :heavy_check_mark:                                                             | Mirrors the `code-review` setting value in `@api/api-settings`.                |
| `previous`                                                                     | [models.UserEventPayload586Previous](../models/usereventpayload586previous.md) | :heavy_check_mark:                                                             | Mirrors the `code-review` setting value in `@api/api-settings`.                |