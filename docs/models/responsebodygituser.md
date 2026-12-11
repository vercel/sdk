# ResponseBodyGitUser

Git provider user associated with the commit author email (only set if resolved)

## Example Usage

```typescript
import { ResponseBodyGitUser } from "@vercel/sdk/models/createdeploymentgitsourcedeploymentsresponse200applicationjsonresponsebody26type.js";

let value: ResponseBodyGitUser = {
  id: 5710.09,
  login: "Kaleb_Koepp27",
};
```

## Fields

| Field                                        | Type                                         | Required                                     | Description                                  |
| -------------------------------------------- | -------------------------------------------- | -------------------------------------------- | -------------------------------------------- |
| `id`                                         | *models.CreateDeploymentResponseBodyId*      | :heavy_check_mark:                           | N/A                                          |
| `login`                                      | *string*                                     | :heavy_check_mark:                           | Git provider username/login                  |
| `provider`                                   | *string*                                     | :heavy_minus_sign:                           | The git provider (github, gitlab, bitbucket) |
| `type`                                       | *string*                                     | :heavy_minus_sign:                           | User type                                    |