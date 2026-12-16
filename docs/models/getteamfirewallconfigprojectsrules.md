# GetTeamFirewallConfigProjectsRules


## Supported Types

### `models.GetTeamFirewallConfigProjectsRules1`

```typescript
const value: models.GetTeamFirewallConfigProjectsRules1 = {
  action: {},
  active: true,
  conditionGroup: [],
  id: "<id>",
  name: "<value>",
  valid: true,
  validationErrors: "<value>",
};
```

### `models.GetTeamFirewallConfigProjectsRules2`

```typescript
const value: models.GetTeamFirewallConfigProjectsRules2 = {
  action: {},
  active: true,
  conditionGroup: [
    {
      conditions: [
        {
          op: "ex",
          type: "trusted_source",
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

