# ListTeamFirewallConfigsSecurityResponseRules


## Supported Types

### `models.ListTeamFirewallConfigsRulesSecurityResponse1`

```typescript
const value: models.ListTeamFirewallConfigsRulesSecurityResponse1 = {
  action: {},
  active: false,
  conditionGroup: [
    {
      conditions: [],
    },
  ],
  id: "<id>",
  name: "<value>",
  valid: true,
  validationErrors: "<value>",
};
```

### `models.ListTeamFirewallConfigsRulesSecurityResponse2`

```typescript
const value: models.ListTeamFirewallConfigsRulesSecurityResponse2 = {
  action: {},
  active: false,
  conditionGroup: [
    {
      conditions: [
        {
          op: "neq",
          type: "bot_name",
        },
      ],
    },
  ],
  id: "<id>",
  name: "<value>",
  valid: false,
  validationErrors: [
    "<value 1>",
    "<value 2>",
    "<value 3>",
  ],
};
```

