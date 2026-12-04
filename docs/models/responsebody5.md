# ResponseBody5

## Example Usage

```typescript
import { ResponseBody5 } from "@vercel/sdk/models/searchrepoop.js";

let value: ResponseBody5 = {
  gitAccount: {
    namespaceId: "<id>",
    provider: "entire",
  },
  repos: [],
};
```

## Fields

| Field                                                                | Type                                                                 | Required                                                             | Description                                                          |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `gitAccount`                                                         | [models.ResponseBodyGitAccount](../models/responsebodygitaccount.md) | :heavy_check_mark:                                                   | N/A                                                                  |
| `repos`                                                              | [models.ResponseBodyRepos](../models/responsebodyrepos.md)[]         | :heavy_check_mark:                                                   | N/A                                                                  |