# GetUrlProtectionBypassResponseBody

The shareable links of the URL, keyed by secret. Empty when there is none.

## Example Usage

```typescript
import { GetUrlProtectionBypassResponseBody } from "@vercel/sdk/models/geturlprotectionbypassop.js";

let value: GetUrlProtectionBypassResponseBody = {
  protectionBypass: {
    "key": {
      createdAt: 6685.87,
      createdBy: "<value>",
      scope: "shareable-link",
    },
  },
};
```

## Fields

| Field                                                                                                                | Type                                                                                                                 | Required                                                                                                             | Description                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `customShareableLink`                                                                                                | [models.CustomShareableLink](../models/customshareablelink.md)                                                       | :heavy_minus_sign:                                                                                                   | N/A                                                                                                                  |
| `protectionBypass`                                                                                                   | Record<string, [models.GetUrlProtectionBypassProtectionBypass](../models/geturlprotectionbypassprotectionbypass.md)> | :heavy_check_mark:                                                                                                   | N/A                                                                                                                  |