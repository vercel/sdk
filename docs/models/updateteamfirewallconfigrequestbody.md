# UpdateTeamFirewallConfigRequestBody


## Supported Types

### `models.UpdateTeamFirewallConfigRequestBody1`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody1 = {
  action: "rulesets.insert",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [],
  },
};
```

### `models.UpdateTeamFirewallConfigRequestBody2`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody2 = {
  action: "rulesets.update",
  id: "<id>",
  value: {
    name: "<value>",
    active: true,
    conditionGroup: [],
  },
};
```

### `models.UpdateTeamFirewallConfigRequestBody3`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody3 = {
  action: "rulesets.remove",
  id: "<id>",
};
```

### `models.UpdateTeamFirewallConfigRequestBody4`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody4 = {
  action: "rulesets.priority",
  id: "<id>",
  value: 4626.18,
};
```

### `models.UpdateTeamFirewallConfigRequestBody5`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody5 = {
  action: "conditions.insert",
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

### `models.UpdateTeamFirewallConfigRequestBody6`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody6 = {
  action: "conditions.update",
  id: "<id>",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [],
  },
};
```

### `models.UpdateTeamFirewallConfigRequestBody7`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody7 = {
  action: "conditions.remove",
  id: "<id>",
};
```

### `models.UpdateTeamFirewallConfigRequestBody8`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody8 = {
  action: "firewallEnabled",
  value: true,
};
```

### `models.UpdateTeamFirewallConfigRequestBody9`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody9 = {
  action: "rules.insert",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [],
    action: {},
  },
};
```

### `models.UpdateTeamFirewallConfigRequestBody10`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody10 = {
  action: "rules.update",
  id: "<id>",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [],
    action: {},
  },
};
```

### `models.UpdateTeamFirewallConfigRequestBody11`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody11 = {
  action: "rules.remove",
  id: "<id>",
};
```

### `models.UpdateTeamFirewallConfigRequestBody12`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody12 = {
  action: "rules.priority",
  id: "<id>",
  value: 1932.23,
};
```

### `models.UpdateTeamFirewallConfigRequestBody13`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody13 = {
  action: "crs.update",
  id: "ma",
  value: {
    active: false,
    action: "deny",
  },
};
```

### `models.UpdateTeamFirewallConfigRequestBody14`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody14 = {
  action: "crs.disable",
};
```

### `models.UpdateTeamFirewallConfigRequestBody15`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody15 = {
  action: "ip.insert",
  value: {
    hostname: "petty-piglet.org",
    ip: "9.202.106.193",
    action: "bypass",
  },
};
```

### `models.UpdateTeamFirewallConfigRequestBody16`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody16 = {
  action: "ip.update",
  id: "<id>",
  value: {
    hostname: "flickering-footrest.name",
    ip: "8bf8:dc6c:b668:ba38:78ba:8fd3:e311:8e1a",
    action: "log",
  },
};
```

### `models.UpdateTeamFirewallConfigRequestBody17`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody17 = {
  action: "ip.remove",
  id: "<id>",
};
```

### `models.UpdateTeamFirewallConfigRequestBody18`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody18 = {
  action: "managedRules.update",
  id: "bot_protection",
  value: {
    active: false,
  },
};
```

### `models.UpdateTeamFirewallConfigRequestBody19`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody19 = {
  action: "managedRuleGroup.update",
  id: "vercel_ruleset",
  value: {
    "key": {
      active: false,
    },
  },
};
```

### `models.UpdateTeamFirewallConfigRequestBody20`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody20 = {
  action: "botId.toggle",
  value: true,
};
```

### `models.UpdateTeamFirewallConfigRequestBody21`

```typescript
const value: models.UpdateTeamFirewallConfigRequestBody21 = {
  action: "logHeaders.update",
  value: null,
};
```

