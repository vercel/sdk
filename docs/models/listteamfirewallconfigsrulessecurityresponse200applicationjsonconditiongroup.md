# ListTeamFirewallConfigsRulesSecurityResponse200ApplicationJSONConditionGroup

## Example Usage

```typescript
import { ListTeamFirewallConfigsRulesSecurityResponse200ApplicationJSONConditionGroup } from "@vercel/sdk/models/listteamfirewallconfigsrulesetssecurityresponseop.js";

let value:
  ListTeamFirewallConfigsRulesSecurityResponse200ApplicationJSONConditionGroup =
    {
      conditions: [
        {
          op: "ninc",
          type: "ja4_digest",
        },
      ],
    };
```

## Fields

| Field                                                                                                                                                                      | Type                                                                                                                                                                       | Required                                                                                                                                                                   | Description                                                                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `conditions`                                                                                                                                                               | [models.ListTeamFirewallConfigsRulesSecurityResponse200ApplicationJSONConditions](../models/listteamfirewallconfigsrulessecurityresponse200applicationjsonconditions.md)[] | :heavy_check_mark:                                                                                                                                                         | N/A                                                                                                                                                                        |