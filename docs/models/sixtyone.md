# SixtyOne

The payload of the event, if requested.

## Example Usage

```typescript
import { SixtyOne } from "@vercel/sdk/models/usereventactasreferenceskind.js";

let value: SixtyOne = {
  job: {
    headInfo: {
      org: "<value>",
      ref: "<value>",
      repo: "<value>",
      repoId: 1102.65,
      sha: "<value>",
    },
    installationId: 1846.17,
    isPrivate: true,
    org: "<value>",
    prId: 1590.55,
    projectId: "<id>",
    provider: "github-limited",
    repo: "<value>",
    repoId: 7735.01,
    type: "now-comment",
  },
};
```

## Fields

| Field               | Type                | Required            | Description         |
| ------------------- | ------------------- | ------------------- | ------------------- |
| `job`               | *models.PayloadJob* | :heavy_check_mark:  | N/A                 |