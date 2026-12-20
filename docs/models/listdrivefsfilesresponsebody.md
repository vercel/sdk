# ListDriveFsFilesResponseBody

A page of the directory listing.

## Example Usage

```typescript
import { ListDriveFsFilesResponseBody } from "@vercel/sdk/models/listdrivefsfilesop.js";

let value: ListDriveFsFilesResponseBody = {
  entries: [],
  pagination: {
    count: 1182.11,
    next: "<value>",
  },
};
```

## Fields

| Field                                                                        | Type                                                                         | Required                                                                     | Description                                                                  |
| ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `entries`                                                                    | [models.DriveFsStat](../models/drivefsstat.md)[]                             | :heavy_check_mark:                                                           | The entries of the page, in listing order.                                   |
| `pagination`                                                                 | [models.ListDriveFsFilesPagination](../models/listdrivefsfilespagination.md) | :heavy_check_mark:                                                           | N/A                                                                          |