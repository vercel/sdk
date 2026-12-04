# ResponseBody6

## Example Usage

```typescript
import { ResponseBody6 } from "@vercel/sdk/models/searchrepoop.js";

let value: ResponseBody6 = {
  gitAccount: {
    namespaceId: 5323.73,
    provider: "bitbucket",
  },
  repos: [],
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `gitAccount`                                                                             | [models.SearchRepoResponseBodyGitAccount](../models/searchreporesponsebodygitaccount.md) | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `repos`                                                                                  | [models.SearchRepoResponseBodyRepos](../models/searchreporesponsebodyrepos.md)[]         | :heavy_check_mark:                                                                       | N/A                                                                                      |