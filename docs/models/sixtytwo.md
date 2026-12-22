# SixtyTwo

The payload of the event, if requested.

## Example Usage

```typescript
import { SixtyTwo } from "@vercel/sdk/models/usereventpayload18provider.js";

let value: SixtyTwo = {
  job: {
    headInfo: {
      owner: "<value>",
      ref: "<value>",
      repo: "<value>",
      repoId: "<id>",
      sha: "<value>",
    },
    installationId: "<id>",
    owner: "<value>",
    ownerId: "<id>",
    provider: "entire",
    ref: "<value>",
    repo: "<value>",
    repoId: "<id>",
    sha: "<value>",
    type: "entire-push",
  },
};
```

## Fields

| Field               | Type                | Required            | Description         |
| ------------------- | ------------------- | ------------------- | ------------------- |
| `job`               | *models.PayloadJob* | :heavy_check_mark:  | N/A                 |