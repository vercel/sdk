# Sixty

The payload of the event, if requested.

## Example Usage

```typescript
import { Sixty } from "@vercel/sdk/models/usereventpayloadconfiguration.js";

let value: Sixty = {
  job: {
    headInfo: {
      org: "<value>",
      ref: "<value>",
      repo: "<value>",
      repoId: 4252.15,
      sha: "<value>",
    },
    installationId: 5742.5,
    isPrivate: false,
    org: "<value>",
    prId: 9902.23,
    provider: "github-limited",
    repo: "<value>",
    repoId: 120.97,
    repoPushedAt: 2965.56,
    type: "push",
  },
};
```

## Fields

| Field               | Type                | Required            | Description         |
| ------------------- | ------------------- | ------------------- | ------------------- |
| `job`               | *models.PayloadJob* | :heavy_check_mark:  | N/A                 |