# GetProjectTrustedSourcesTo1

The target envs on the current project that may be accessed.

## Example Usage

```typescript
import { GetProjectTrustedSourcesTo1 } from "@vercel/sdk/models/getprojecttrustedsourcesop.js";

let value: GetProjectTrustedSourcesTo1 = {
  slugs: [
    "<value 1>",
  ],
};
```

## Fields

| Field                                                                                                                 | Type                                                                                                                  | Required                                                                                                              | Description                                                                                                           |
| --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `preset`                                                                                                              | [models.GetProjectTrustedSourcesToPreset](../models/getprojecttrustedsourcestopreset.md)                              | :heavy_minus_sign:                                                                                                    | N/A                                                                                                                   |
| `slugs`                                                                                                               | *string*[]                                                                                                            | :heavy_check_mark:                                                                                                    | System environment slugs (`production`, `preview`) and/or custom environment slugs defined on the referenced project. |