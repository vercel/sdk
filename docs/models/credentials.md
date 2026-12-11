# Credentials

The Vercel managed credentials the sandbox has configured. Absent when it has none.

## Example Usage

```typescript
import { Credentials } from "@vercel/sdk/models/namedsandbox.js";

let value: Credentials = {};
```

## Fields

| Field                                                    | Type                                                     | Required                                                 | Description                                              |
| -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| `aiGateway`                                              | *true*                                                   | :heavy_minus_sign:                                       | The sandbox can call AI Gateway models.                  |
| `npm`                                                    | *true*                                                   | :heavy_minus_sign:                                       | The sandbox can install the team's private npm packages. |