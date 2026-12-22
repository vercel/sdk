# GetDeploymentServicesDeploymentsSchedulesEntrypoint

Set when this build serves JavaScript or TypeScript schedules: the `files` its entrypoint names, relative to its root. A file's default export runs its firings, and its `export const config` sets its schedule.

## Example Usage

```typescript
import { GetDeploymentServicesDeploymentsSchedulesEntrypoint } from "@vercel/sdk/models/getdeploymenthasdeploymentsresponse200applicationjsonresponsebody2services2routesvalue.js";

let value: GetDeploymentServicesDeploymentsSchedulesEntrypoint = {
  files: [
    "<value 1>",
  ],
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `files`            | *string*[]         | :heavy_check_mark: | N/A                |