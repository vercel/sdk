# UserEventJobPayload14111NsnbSideEffect

Since March 2026 Records a successful NSNB auto-add result so later GitHub PR comments can deterministically explain why this SHA was allowed to deploy.

## Example Usage

```typescript
import { UserEventJobPayload14111NsnbSideEffect } from "@vercel/sdk/models/usereventjobpayload141nsnbsideeffect.js";

let value: UserEventJobPayload14111NsnbSideEffect = {
  action: "auto-approved-pending-invite",
  gitUserLogin: "<value>",
};
```

## Fields

| Field                                                                                | Type                                                                                 | Required                                                                             | Description                                                                          |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `action`                                                                             | [models.UserEventJobPayload14111Action](../models/usereventjobpayload14111action.md) | :heavy_check_mark:                                                                   | N/A                                                                                  |
| `gitUserLogin`                                                                       | *string*                                                                             | :heavy_check_mark:                                                                   | N/A                                                                                  |