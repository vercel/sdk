# FiveHundredAndEightySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEightySeven } from "@vercel/sdk/models/fivehundredandseventytwo.js";

let value: FiveHundredAndEightySeven = {
  next: {},
  previous: {},
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload587Next](../models/usereventpayload587next.md)         | :heavy_check_mark:                                                             | Mirrors the `code-review` setting value in `@api/api-settings`.                |
| `previous`                                                                     | [models.UserEventPayload587Previous](../models/usereventpayload587previous.md) | :heavy_check_mark:                                                             | Mirrors the `code-review` setting value in `@api/api-settings`.                |