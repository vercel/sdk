# FiveHundredAndNinetyThree

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndNinetyThree } from "@vercel/sdk/models/fivehundredandeighty.js";

let value: FiveHundredAndNinetyThree = {
  next: {},
  previous: {},
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload593Next](../models/usereventpayload593next.md)         | :heavy_check_mark:                                                             | Mirrors the `code-review` setting value in `@api/api-settings`.                |
| `previous`                                                                     | [models.UserEventPayload593Previous](../models/usereventpayload593previous.md) | :heavy_check_mark:                                                             | Mirrors the `code-review` setting value in `@api/api-settings`.                |