# GitSource1

## Example Usage

```typescript
import { GitSource1 } from "@vercel/sdk/models/createdeploymentgitsourcedeploymentsresponse200applicationjsonresponsebody26type.js";

let value: GitSource1 = {
  type: "vercel",
  repoId: "123456789",
  sha: "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0",
};
```

## Fields

| Field                                              | Type                                               | Required                                           | Description                                        | Example                                            |
| -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- | -------------------------------------------------- |
| `type`                                             | [models.GitSourceType](../models/gitsourcetype.md) | :heavy_check_mark:                                 | N/A                                                |                                                    |
| `repoId`                                           | *string*                                           | :heavy_check_mark:                                 | The stable Vercel Git repository ID.               | 123456789                                          |
| `sha`                                              | *string*                                           | :heavy_check_mark:                                 | N/A                                                | a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0           |