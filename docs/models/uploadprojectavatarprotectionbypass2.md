# UploadProjectAvatarProtectionBypass2

A bypass a first-party Vercel App holds for itself, when it acts as itself rather than for a user. Vercel Apps have no installation to key the bypass to, as integrations do, so the app is the owner.

## Example Usage

```typescript
import { UploadProjectAvatarProtectionBypass2 } from "@vercel/sdk/models/uploadprojectavataroidcproviders.js";

let value: UploadProjectAvatarProtectionBypass2 = {
  appId: "<id>",
  createdAt: 2903.86,
  createdBy: "<value>",
  scope: "app-automation-bypass",
};
```

## Fields

| Field                     | Type                      | Required                  | Description               |
| ------------------------- | ------------------------- | ------------------------- | ------------------------- |
| `appId`                   | *string*                  | :heavy_check_mark:        | N/A                       |
| `createdAt`               | *number*                  | :heavy_check_mark:        | N/A                       |
| `createdBy`               | *string*                  | :heavy_check_mark:        | N/A                       |
| `scope`                   | *"app-automation-bypass"* | :heavy_check_mark:        | N/A                       |