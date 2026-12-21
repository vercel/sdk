# GetDriveFsCapabilitiesResponseBody

What the filesystem API supports for the drive at the ref.

## Example Usage

```typescript
import { GetDriveFsCapabilitiesResponseBody } from "@vercel/sdk/models/getdrivefscapabilitiesop.js";

let value: GetDriveFsCapabilitiesResponseBody = {
  capabilities: {
    maxFileSize: 161.56,
    writable: false,
  },
};
```

## Fields

| Field                                                          | Type                                                           | Required                                                       | Description                                                    |
| -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- |
| `capabilities`                                                 | [models.DriveFsCapabilities](../models/drivefscapabilities.md) | :heavy_check_mark:                                             | What the filesystem API supports for a drive at a ref.         |