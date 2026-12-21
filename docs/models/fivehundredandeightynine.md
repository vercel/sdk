# FiveHundredAndEightyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndEightyNine } from "@vercel/sdk/models/fivehundredandseventyfour.js";

let value: FiveHundredAndEightyNine = {
  next: {},
  previous: {},
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload589Next](../models/usereventpayload589next.md)         | :heavy_check_mark:                                                             | Mirrors the `code-review` setting value in `@api/api-settings`.                |
| `previous`                                                                     | [models.UserEventPayload589Previous](../models/usereventpayload589previous.md) | :heavy_check_mark:                                                             | Mirrors the `code-review` setting value in `@api/api-settings`.                |