# GetRollingReleaseHealthChecksResponseBody

## Example Usage

```typescript
import { GetRollingReleaseHealthChecksResponseBody } from "@vercel/sdk/models/getrollingreleasehealthchecksop.js";

let value: GetRollingReleaseHealthChecksResponseBody = {
  healthChecks: [],
  pagination: {
    count: 20,
    next: 1540095775951,
    prev: 1540095775951,
  },
};
```

## Fields

| Field                                                                                                                                                           | Type                                                                                                                                                            | Required                                                                                                                                                        | Description                                                                                                                                                     |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `healthChecks`                                                                                                                                                  | [models.HealthChecks](../models/healthchecks.md)[]                                                                                                              | :heavy_check_mark:                                                                                                                                              | The stage's health-check runs, newest first                                                                                                                     |
| `pagination`                                                                                                                                                    | [models.Pagination](../models/pagination.md)                                                                                                                    | :heavy_check_mark:                                                                                                                                              | This object contains information related to the pagination of the current request, including the necessary parameters to get the next or previous page of data. |