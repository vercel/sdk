# APIKeyMetadata

Generic metadata attached to the API key.

The accepted shape depends on the key's `purpose` and is validated when the key is created. For `ai-gateway` keys this carries `environment` and `spendAttribution`, plus `budgetGroupId` when the key is bound to a budget group: the ID of a budget group in the key's team. Once group budgets are on for the team, the key's spend counts toward that group's budget, in addition to its other budgets.

## Example Usage

```typescript
import { APIKeyMetadata } from "@vercel/sdk/models/apikey.js";

let value: APIKeyMetadata = {};
```

## Fields

| Field       | Type        | Required    | Description |
| ----------- | ----------- | ----------- | ----------- |