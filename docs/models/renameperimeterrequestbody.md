# RenamePerimeterRequestBody

## Example Usage

```typescript
import { RenamePerimeterRequestBody } from "@vercel/sdk/models/renameperimeterop.js";

let value: RenamePerimeterRequestBody = {
  name: "<value>",
};
```

## Fields

| Field                                        | Type                                         | Required                                     | Description                                  |
| -------------------------------------------- | -------------------------------------------- | -------------------------------------------- | -------------------------------------------- |
| `name`                                       | *string*                                     | :heavy_check_mark:                           | The Perimeter name. Unique within the owner. |
| `description`                                | *string*                                     | :heavy_minus_sign:                           | A description of the change.                 |