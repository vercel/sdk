# FiveHundredAndSixtyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSixtyEight } from "@vercel/sdk/models/fivehundredandsixtyfour.js";

let value: FiveHundredAndSixtyEight = {
  projectId: "<id>",
  projectName: "<value>",
  public: true,
  repositoryName: "<value>",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `projectId`        | *string*           | :heavy_check_mark: | N/A                |
| `projectName`      | *string*           | :heavy_check_mark: | N/A                |
| `public`           | *boolean*          | :heavy_check_mark: | N/A                |
| `repositoryName`   | *string*           | :heavy_check_mark: | N/A                |