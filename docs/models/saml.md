# Saml

The team's own SAML Single Sign-On configuration. Absent when the team has none. A team can keep its own configuration while `ssoMode` or `dsyncMode` is `organization`.

## Example Usage

```typescript
import { Saml } from "@vercel/sdk/models/organizationteamlistitem.js";

let value: Saml = {
  enforced: false,
};
```

## Fields

| Field                                                                       | Type                                                                        | Required                                                                    | Description                                                                 |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `connection`                                                                | [models.Connection](../models/connection.md)                                | :heavy_minus_sign:                                                          | The team's own Single Sign-On connection, if it has one.                    |
| `directory`                                                                 | [models.Directory](../models/directory.md)                                  | :heavy_minus_sign:                                                          | The team's own Directory Sync directory, if it has one.                     |
| `enforced`                                                                  | *boolean*                                                                   | :heavy_check_mark:                                                          | Whether the team's own configuration requires members to sign in with SAML. |