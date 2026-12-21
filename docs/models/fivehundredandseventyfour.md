# FiveHundredAndSeventyFour

The payload of the event, if requested.

## Example Usage

```typescript
import { FiveHundredAndSeventyFour } from "@vercel/sdk/models/fivehundredandseventyfour.js";

let value: FiveHundredAndSeventyFour = {
  digest: "<value>",
  projectName: "<value>",
  pullingTeamId: "<id>",
  reference: "<value>",
  repositoryName: "<value>",
  repositoryOwnerTeamId: "<id>",
};
```

## Fields

| Field                   | Type                    | Required                | Description             |
| ----------------------- | ----------------------- | ----------------------- | ----------------------- |
| `digest`                | *string*                | :heavy_check_mark:      | N/A                     |
| `projectId`             | *string*                | :heavy_minus_sign:      | N/A                     |
| `projectName`           | *string*                | :heavy_check_mark:      | N/A                     |
| `pullingTeamId`         | *string*                | :heavy_check_mark:      | N/A                     |
| `reference`             | *string*                | :heavy_check_mark:      | N/A                     |
| `repositoryName`        | *string*                | :heavy_check_mark:      | N/A                     |
| `repositoryOwnerTeamId` | *string*                | :heavy_check_mark:      | N/A                     |
| `repositoryProjectId`   | *string*                | :heavy_minus_sign:      | N/A                     |