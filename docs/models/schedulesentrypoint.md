# SchedulesEntrypoint

Set when this build serves JavaScript or TypeScript schedules: the `files` its entrypoint names, relative to its root. A file's default export runs its firings, and its `export const config` sets its schedule.

## Example Usage

```typescript
import { SchedulesEntrypoint } from "@vercel/sdk/models/canceldeploymentresponsebody.js";

let value: SchedulesEntrypoint = {
  files: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
};
```

## Fields

| Field              | Type               | Required           | Description        |
| ------------------ | ------------------ | ------------------ | ------------------ |
| `files`            | *string*[]         | :heavy_check_mark: | N/A                |