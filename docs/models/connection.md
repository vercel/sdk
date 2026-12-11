# Connection

The team's own Single Sign-On connection, if it has one.

## Example Usage

```typescript
import { Connection } from "@vercel/sdk/models/organizationteamlistitem.js";

let value: Connection = {
  state: "Michigan",
  type: "<value>",
};
```

## Fields

| Field                                                  | Type                                                   | Required                                               | Description                                            |
| ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ |
| `state`                                                | *string*                                               | :heavy_check_mark:                                     | Current state of the connection, for example `active`. |
| `type`                                                 | *string*                                               | :heavy_check_mark:                                     | The Identity Provider type, for example `OktaSAML`.    |