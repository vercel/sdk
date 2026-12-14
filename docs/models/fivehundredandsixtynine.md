# FiveHundredAndSixtyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSixtyNine } from "@vercel/sdk/models/fivehundredandfiftyone.js";

let value: FiveHundredAndSixtyNine = {
  next: {},
  previous: {},
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload569Next](../models/usereventpayload569next.md)         | :heavy_check_mark:                                                             | Mirrors the `code-review` setting value in `@api/api-settings`.                |
| `previous`                                                                     | [models.UserEventPayload569Previous](../models/usereventpayload569previous.md) | :heavy_check_mark:                                                             | Mirrors the `code-review` setting value in `@api/api-settings`.                |