# EightyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { EightyEight } from "@vercel/sdk/models/usereventjobpayload818headinfo.js";

let value: EightyEight = {
  mode: "none",
  previousMode: "none",
  scope: "organization",
};
```

## Fields

| Field                                                                  | Type                                                                   | Required                                                               | Description                                                            |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `mode`                                                                 | [models.UserEventPayload88Mode](../models/usereventpayload88mode.md)   | :heavy_check_mark:                                                     | N/A                                                                    |
| `previousMode`                                                         | [models.PreviousMode](../models/previousmode.md)                       | :heavy_check_mark:                                                     | N/A                                                                    |
| `scope`                                                                | [models.UserEventPayload88Scope](../models/usereventpayload88scope.md) | :heavy_check_mark:                                                     | N/A                                                                    |