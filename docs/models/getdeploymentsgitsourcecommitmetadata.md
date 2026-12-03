# GetDeploymentsGitSourceCommitMetadata

## Example Usage

```typescript
import { GetDeploymentsGitSourceCommitMetadata } from "@vercel/sdk/models/getdeploymentsop.js";

let value: GetDeploymentsGitSourceCommitMetadata = {
  author: {
    date: "2024-02-09",
    email: "Tomasa.Mitchell@hotmail.com",
    name: "<value>",
  },
  committer: {
    date: "2024-02-21",
    email: "Mateo_Gottlieb91@yahoo.com",
    name: "<value>",
  },
  message: "<value>",
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `author`                                                                                 | [models.GetDeploymentsGitSourceAuthor](../models/getdeploymentsgitsourceauthor.md)       | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `committer`                                                                              | [models.GetDeploymentsGitSourceCommitter](../models/getdeploymentsgitsourcecommitter.md) | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `message`                                                                                | *string*                                                                                 | :heavy_check_mark:                                                                       | N/A                                                                                      |