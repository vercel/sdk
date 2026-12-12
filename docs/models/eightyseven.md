# EightySeven

The payload of the event, if requested.

## Example Usage

```typescript
import { EightySeven } from "@vercel/sdk/models/usereventjobpayload60provider.js";

let value: EightySeven = {
  drainName: null,
  drainUrl: "https://hefty-habit.name",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `drainName`        | *string*           | :heavy_check_mark: | N/A                |
| `drainUrl`         | *string*           | :heavy_check_mark: | N/A                |
| `id`               | *string*           | :heavy_minus_sign: | N/A                |
| `integrationName`  | *string*           | :heavy_minus_sign: | N/A                |