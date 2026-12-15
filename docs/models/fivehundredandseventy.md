# FiveHundredAndSeventy

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventy } from "@vercel/sdk/models/fivehundredandfiftytwo.js";

let value: FiveHundredAndSeventy = {
  next: {},
  previous: {},
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload570Next](../models/usereventpayload570next.md)         | :heavy_check_mark:                                                             | Mirrors the `code-review` setting value in `@api/api-settings`.                |
| `previous`                                                                     | [models.UserEventPayload570Previous](../models/usereventpayload570previous.md) | :heavy_check_mark:                                                             | Mirrors the `code-review` setting value in `@api/api-settings`.                |