# Abort

Present when the release was aborted

## Example Usage

```typescript
import { Abort } from "@vercel/sdk/models/getrollingreleasev2op.js";

let value: Abort = {
  cause: "HEALTH_CHECK",
  healthCheckNumber: 12,
  stageIndex: 1,
  userId: "usr_abc123",
};
```

## Fields

| Field                                                                         | Type                                                                          | Required                                                                      | Description                                                                   | Example                                                                       |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `cause`                                                                       | [models.Cause](../models/cause.md)                                            | :heavy_check_mark:                                                            | What aborted the release                                                      | HEALTH_CHECK                                                                  |
| `healthCheckNumber`                                                           | *number*                                                                      | :heavy_minus_sign:                                                            | The health-check run that aborted the release, when `cause` is `HEALTH_CHECK` | 12                                                                            |
| `stageIndex`                                                                  | *number*                                                                      | :heavy_check_mark:                                                            | The 0-based index into `stages` of the stage the release was aborted in       | 1                                                                             |
| `userId`                                                                      | *string*                                                                      | :heavy_minus_sign:                                                            | The user who aborted the release                                              | usr_abc123                                                                    |