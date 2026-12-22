# ErrorT

## Example Usage

```typescript
import { ErrorT } from "@vercel/sdk/models/observabilityapierrorresponse.js";

let value: ErrorT = {
  code: "unauthorized",
  message: "<value>",
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `code`                                                                                        | [models.ObservabilityApiErrorResponseCode](../models/observabilityapierrorresponsecode.md)    | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `message`                                                                                     | *string*                                                                                      | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `reason`                                                                                      | [models.Reason](../models/reason.md)                                                          | :heavy_minus_sign:                                                                            | N/A                                                                                           |
| `availableFrom`                                                                               | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_minus_sign:                                                                            | N/A                                                                                           |
| `limit`                                                                                       | [models.ObservabilityApiErrorResponseLimit](../models/observabilityapierrorresponselimit.md)  | :heavy_minus_sign:                                                                            | N/A                                                                                           |
| `issues`                                                                                      | [models.Issues](../models/issues.md)[]                                                        | :heavy_minus_sign:                                                                            | N/A                                                                                           |
| `queryId`                                                                                     | *string*                                                                                      | :heavy_minus_sign:                                                                            | N/A                                                                                           |