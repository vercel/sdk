# CreateDeploymentServicesDeploymentsSchedulesEntrypoint

Set when this build serves JavaScript or TypeScript schedules: the `files` its entrypoint names, relative to its root. A file's default export runs its firings, and its `export const config` sets its schedule.

## Example Usage

```typescript
import { CreateDeploymentServicesDeploymentsSchedulesEntrypoint } from "@vercel/sdk/models/createdeploymentservicesdeploymentsbuilder.js";

let value: CreateDeploymentServicesDeploymentsSchedulesEntrypoint = {
  files: [
    "<value 1>",
  ],
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `files`            | *string*[]         | :heavy_check_mark: | N/A                |