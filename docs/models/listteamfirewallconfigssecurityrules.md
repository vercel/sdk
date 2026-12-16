# ListTeamFirewallConfigsSecurityRules


## Supported Types

### `models.ListTeamFirewallConfigsRulesSecurity1`

```typescript
const value: models.ListTeamFirewallConfigsRulesSecurity1 = {
  action: {},
  active: false,
  conditionGroup: [],
  id: "<id>",
  name: "<value>",
  valid: true,
  validationErrors: "<value>",
};
```

### `models.ListTeamFirewallConfigsRulesSecurity2`

```typescript
const value: models.ListTeamFirewallConfigsRulesSecurity2 = {
  action: {},
  active: true,
  conditionGroup: [
    {
      conditions: [],
    },
  ],
  id: "<id>",
  name: "<value>",
  valid: false,
  validationErrors: [
    "<value 1>",
    "<value 2>",
  ],
};
```

