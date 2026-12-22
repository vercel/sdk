# ThreeHundredAndOne

The payload of the event, if requested.

## Example Usage

```typescript
import { ThreeHundredAndOne } from "@vercel/sdk/models/usereventpayload253actortype.js";

let value: ThreeHundredAndOne = {
  boardId: "<id>",
  fields: [
    "<value 1>",
    "<value 2>",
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