# ImportDriveFsResponseBody

The archive is imported and the drive is flushed.

## Example Usage

```typescript
import { ImportDriveFsResponseBody } from "@vercel/sdk/models/importdrivefsop.js";

let value: ImportDriveFsResponseBody = {
  revision: "<value>",
};
```

## Fields

| Field                                                                   | Type                                                                    | Required                                                                | Description                                                             |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `revision`                                                              | *string*                                                                | :heavy_check_mark:                                                      | The revision of the drive after the import, or `null` when it has none. |