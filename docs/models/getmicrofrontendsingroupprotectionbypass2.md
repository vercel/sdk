# GetMicrofrontendsInGroupProtectionBypass2

A bypass a first-party Vercel App holds for itself, when it acts as itself rather than for a user. Vercel Apps have no installation to key the bypass to, as integrations do, so the app is the owner.

## Example Usage

```typescript
import { GetMicrofrontendsInGroupProtectionBypass2 } from "@vercel/sdk/models/getmicrofrontendsingroupresponsebody.js";

let value: GetMicrofrontendsInGroupProtectionBypass2 = {
  appId: "<id>",
  createdAt: 8148.12,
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