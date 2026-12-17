# FiveHundredAndSeventyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventyEight } from "@vercel/sdk/models/fivehundredandsixty.js";

let value: FiveHundredAndSeventyEight = {
  next: {},
  previous: {},
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload578Next](../models/usereventpayload578next.md)         | :heavy_check_mark:                                                             | Mirrors the `code-review` setting value in `@api/api-settings`.                |
| `previous`                                                                     | [models.UserEventPayload578Previous](../models/usereventpayload578previous.md) | :heavy_check_mark:                                                             | Mirrors the `code-review` setting value in `@api/api-settings`.                |