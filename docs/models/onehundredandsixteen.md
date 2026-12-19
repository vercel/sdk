# OneHundredAndSixteen

The payload of the event, if requested.

## Example Usage

```typescript
import { OneHundredAndSixteen } from "@vercel/sdk/models/usereventjobpayload618deployhook.js";

let value: OneHundredAndSixteen = {
  next: {
    allowUnsafeScriptSrcKeywords: true,
    enabled: false,
    enforcePercentage: 5223.53,
    mode: "<value>",
    newResourceBlockingPolicy: "block",
  },
  previous: null,
  projectId: "<id>",
};
```

## Fields

| Field                                                                          | Type                                                                           | Required                                                                       | Description                                                                    |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| `next`                                                                         | [models.UserEventPayload116Next](../models/usereventpayload116next.md)         | :heavy_check_mark:                                                             | N/A                                                                            |
| `previous`                                                                     | [models.UserEventPayload116Previous](../models/usereventpayload116previous.md) | :heavy_check_mark:                                                             | N/A                                                                            |
| `projectId`                                                                    | *string*                                                                       | :heavy_check_mark:                                                             | N/A                                                                            |