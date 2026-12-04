# GetSecurityFirewallConfigRulesetsSecurityResponseConditionGroup

## Example Usage

```typescript
import { GetSecurityFirewallConfigRulesetsSecurityResponseConditionGroup } from "@vercel/sdk/models/getsecurityfirewallconfigsecuritymanagedrules.js";

let value: GetSecurityFirewallConfigRulesetsSecurityResponseConditionGroup = {
  conditions: [
    {
      op: "nex",
      type: "bot_protection",
    },
  ],
};
```

## Fields

| Field                                                                                                                                            | Type                                                                                                                                             | Required                                                                                                                                         | Description                                                                                                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `conditions`                                                                                                                                     | [models.GetSecurityFirewallConfigRulesetsSecurityResponseConditions](../models/getsecurityfirewallconfigrulesetssecurityresponseconditions.md)[] | :heavy_check_mark:                                                                                                                               | N/A                                                                                                                                              |