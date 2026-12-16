# ModifyTeamFirewallConfigDraftRequestBody


## Supported Types

### `models.ModifyTeamFirewallConfigDraftRequestBody1`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody1 = {
  action: "rulesets.insert",
  value: {
    name: "<value>",
    active: true,
    conditionGroup: [],
  },
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody2`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody2 = {
  action: "rulesets.update",
  id: "<id>",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [
      {
        conditions: [],
      },
    ],
  },
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody3`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody3 = {
  action: "rulesets.remove",
  id: "<id>",
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody4`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody4 = {
  action: "rulesets.priority",
  id: "<id>",
  value: 2925.26,
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody5`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody5 = {
  action: "conditions.insert",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [],
  },
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody6`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody6 = {
  action: "conditions.update",
  id: "<id>",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [],
  },
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody7`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody7 = {
  action: "conditions.remove",
  id: "<id>",
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody8`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody8 = {
  action: "firewallEnabled",
  value: false,
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody9`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody9 = {
  action: "rules.insert",
  value: {
    name: "<value>",
    active: true,
    conditionGroup: [
      {
        conditions: [
          {
            type: "raw_path",
            op: "ex",
          },
        ],
      },
    ],
    action: {},
  },
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody10`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody10 = {
  action: "rules.update",
  id: "<id>",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [
      {
        conditions: [
          {
            type: "geo_as_number",
            op: "gt",
          },
        ],
      },
    ],
    action: {},
  },
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody11`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody11 = {
  action: "rules.remove",
  id: "<id>",
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody12`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody12 = {
  action: "rules.priority",
  id: "<id>",
  value: 9362.85,
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody13`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody13 = {
  action: "crs.update",
  id: "sd",
  value: {
    active: true,
    action: "deny",
  },
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody14`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody14 = {
  action: "crs.disable",
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody15`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody15 = {
  action: "ip.insert",
  value: {
    hostname: "surprised-labourer.info",
    ip: "153.53.136.247",
    action: "bypass",
  },
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody16`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody16 = {
  action: "ip.update",
  id: "<id>",
  value: {
    hostname: "growing-pneumonia.com",
    ip: "cf0b:caea:1acb:23f6:43db:ef13:fc3c:eea8",
    action: "log",
  },
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody17`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody17 = {
  action: "ip.remove",
  id: "<id>",
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody18`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody18 = {
  action: "managedRules.update",
  id: "owasp",
  value: {
    active: true,
  },
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody19`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody19 = {
  action: "managedRuleGroup.update",
  id: "vercel_ruleset",
  value: {
    "key": {
      active: true,
    },
  },
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody20`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody20 = {
  action: "botId.toggle",
  value: true,
};
```

### `models.ModifyTeamFirewallConfigDraftRequestBody21`

```typescript
const value: models.ModifyTeamFirewallConfigDraftRequestBody21 = {
  action: "logHeaders.update",
  value: null,
};
```

