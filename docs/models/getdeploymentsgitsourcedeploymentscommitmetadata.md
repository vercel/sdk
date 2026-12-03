# GetDeploymentsGitSourceDeploymentsCommitMetadata

## Example Usage

```typescript
import { GetDeploymentsGitSourceDeploymentsCommitMetadata } from "@vercel/sdk/models/getdeploymentsop.js";

let value: GetDeploymentsGitSourceDeploymentsCommitMetadata = {
  author: {
    date: "2024-01-03",
    email: "Ambrose.Bayer@yahoo.com",
    name: "<value>",
  },
  committer: {
    date: "2024-12-29",
    email: "Johann_Hermiston44@yahoo.com",
    name: "<value>",
  },
  message: "<value>",
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `author`                                                                                                       | [models.GetDeploymentsGitSourceDeploymentsAuthor](../models/getdeploymentsgitsourcedeploymentsauthor.md)       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `committer`                                                                                                    | [models.GetDeploymentsGitSourceDeploymentsCommitter](../models/getdeploymentsgitsourcedeploymentscommitter.md) | :heavy_check_mark:                                                                                             | N/A                                                                                                            |
| `message`                                                                                                      | *string*                                                                                                       | :heavy_check_mark:                                                                                             | N/A                                                                                                            |