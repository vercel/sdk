# TwoHundredAndThirtyEight

The payload of the event, if requested.

## Example Usage

```typescript
import { TwoHundredAndThirtyEight } from "@vercel/sdk/models/payloadenvironment.js";

let value: TwoHundredAndThirtyEight = {
  teamName: "<value>",
};
```

## Fields

| Field               | Type                | Required            | Description         |
| ------------------- | ------------------- | ------------------- | ------------------- |
| `bitbucketUsername` | *string*            | :heavy_minus_sign:  | N/A                 |
| `githubUsername`    | *string*            | :heavy_minus_sign:  | N/A                 |
| `gitlabUsername`    | *string*            | :heavy_minus_sign:  | N/A                 |
| `gitUsername`       | *string*            | :heavy_minus_sign:  | N/A                 |
| `teamId`            | *string*            | :heavy_minus_sign:  | N/A                 |
| `teamName`          | *string*            | :heavy_check_mark:  | N/A                 |
| `updatedUid`        | *string*            | :heavy_minus_sign:  | N/A                 |
| `username`          | *string*            | :heavy_minus_sign:  | N/A                 |