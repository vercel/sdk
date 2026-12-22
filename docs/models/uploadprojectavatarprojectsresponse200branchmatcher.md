# UploadProjectAvatarProjectsResponse200BranchMatcher

## Example Usage

```typescript
import { UploadProjectAvatarProjectsResponse200BranchMatcher } from "@vercel/sdk/models/uploadprojectavatarprojectsbranchmatcher.js";

let value: UploadProjectAvatarProjectsResponse200BranchMatcher = {
  pattern: "<value>",
  type: "equals",
};
```

## Fields

| Field                                                                                                                                                                        | Type                                                                                                                                                                         | Required                                                                                                                                                                     | Description                                                                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pattern`                                                                                                                                                                    | *string*                                                                                                                                                                     | :heavy_check_mark:                                                                                                                                                           | The pattern to match against branch names                                                                                                                                    |
| `type`                                                                                                                                                                       | [models.UploadProjectAvatarProjectsResponse200ApplicationJSONResponseBodyAliasType](../models/uploadprojectavatarprojectsresponse200applicationjsonresponsebodyaliastype.md) | :heavy_check_mark:                                                                                                                                                           | The type of matching to perform                                                                                                                                              |