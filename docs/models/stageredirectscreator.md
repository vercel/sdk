# StageRedirectsCreator

Who created the version. Unset on versions created before it was recorded.

## Example Usage

```typescript
import { StageRedirectsCreator } from "@vercel/sdk/models/stageredirectsop.js";

let value: StageRedirectsCreator = {
  id: "<id>",
  type: "<value>",
};
```

## Fields

| Field                                                                            | Type                                                                             | Required                                                                         | Description                                                                      |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `id`                                                                             | *string*                                                                         | :heavy_check_mark:                                                               | The ID of the creator.                                                           |
| `name`                                                                           | *string*                                                                         | :heavy_minus_sign:                                                               | The display name of the creator, when available. Only set when listing versions. |
| `type`                                                                           | *string*                                                                         | :heavy_check_mark:                                                               | The type of the creator.                                                         |