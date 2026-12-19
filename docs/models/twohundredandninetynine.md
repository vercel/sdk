# TwoHundredAndNinetyNine

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndNinetyNine } from "@vercel/sdk/models/twohundredandfortyeight.js";

let value: TwoHundredAndNinetyNine = {
  boardId: "<id>",
  fields: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
  name: "<value>",
  operationId: "<id>",
  previousName: "<value>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `boardId`          | *string*           | :heavy_check_mark: | N/A                |
| `fields`           | *string*[]         | :heavy_check_mark: | N/A                |
| `name`             | *string*           | :heavy_check_mark: | N/A                |
| `operationId`      | *string*           | :heavy_check_mark: | N/A                |
| `previousName`     | *string*           | :heavy_check_mark: | N/A                |