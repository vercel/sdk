# FiveHundredAndNinetyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndNinetyOne } from "@vercel/sdk/models/fivehundredandseventyeight.js";

let value: FiveHundredAndNinetyOne = {
  next: {},
  previous: {},
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload591Next](../models/usereventpayload591next.md)         | :heavy_check_mark:                                                             | Mirrors the `code-review` setting value in `@api/api-settings`.                |
| `previous`                                                                     | [models.UserEventPayload591Previous](../models/usereventpayload591previous.md) | :heavy_check_mark:                                                             | Mirrors the `code-review` setting value in `@api/api-settings`.                |