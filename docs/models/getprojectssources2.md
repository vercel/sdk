# GetProjectsSources2

Allowlist entry for GitLab, which uses nested groups rather than a flat org/repo. `namespace` is the full group path (e.g. `group` or `group/subgroup`); `project` is the leaf project name. Omit `project` to match any project under the namespace. Namespace is matched case-insensitively.

## Example Usage

```typescript
import { GetProjectsSources2 } from "@vercel/sdk/models/getprojectsresponsebodyprojectsresponse200applicationjson3projectslastaliasrequesttype.js";

let value: GetProjectsSources2 = {
  namespace: "<value>",
  provider: "gitlab",
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `namespace`        | *string*           | :heavy_check_mark: | N/A                |
| `project`          | *string*           | :heavy_minus_sign: | N/A                |
| `provider`         | *"gitlab"*         | :heavy_check_mark: | N/A                |