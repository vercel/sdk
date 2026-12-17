# TwoHundredAndNinetySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndNinetySeven } from "@vercel/sdk/models/payloadenvironment.js";

let value: TwoHundredAndNinetySeven = {
  boardId: "<id>",
  fields: [
    "<value 1>",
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