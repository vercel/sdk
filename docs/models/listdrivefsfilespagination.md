# ListDriveFsFilesPagination

## Example Usage

```typescript
import { ListDriveFsFilesPagination } from "@vercel/sdk/models/listdrivefsfilesop.js";

let value: ListDriveFsFilesPagination = {
  count: 2942,
  next: "<value>",
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `count`                                              | *number*                                             | :heavy_check_mark:                                   | Number of entries in the page.                       |
| `next`                                               | *string*                                             | :heavy_check_mark:                                   | Cursor of the next page, or `null` on the last page. |