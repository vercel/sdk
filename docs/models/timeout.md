# Timeout

## Example Usage

```typescript
import { Timeout } from "@vercel/sdk/models/observabilityapierrorresponse.js";

let value: Timeout = {
  queryId: "<id>",
  source: {
    event: "<value>",
    kind: "aggregate",
  },
  resultKind: "data",
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `queryId`                                                                                      | *string*                                                                                       | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `source`                                                                                       | [models.ObservabilityApiErrorResponseSource](../models/observabilityapierrorresponsesource.md) | :heavy_check_mark:                                                                             | N/A                                                                                            |
| `resultKind`                                                                                   | [models.ResultKind](../models/resultkind.md)                                                   | :heavy_check_mark:                                                                             | N/A                                                                                            |