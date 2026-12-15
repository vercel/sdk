# UpdateFirewallConfigRequestBody


## Supported Types

### `models.UpdateFirewallConfigRequestBody1`

```typescript
const value: models.UpdateFirewallConfigRequestBody1 = {
  action: "rulesets.insert",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [],
  },
};
```

### `models.UpdateFirewallConfigRequestBody2`

```typescript
const value: models.UpdateFirewallConfigRequestBody2 = {
  action: "rulesets.update",
  id: "<id>",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [],
  },
};
```

### `models.UpdateFirewallConfigRequestBody3`

```typescript
const value: models.UpdateFirewallConfigRequestBody3 = {
  action: "rulesets.remove",
  id: "<id>",
};
```

### `models.UpdateFirewallConfigRequestBody4`

```typescript
const value: models.UpdateFirewallConfigRequestBody4 = {
  action: "rulesets.priority",
  id: "<id>",
  value: 4033.72,
};
```

### `models.UpdateFirewallConfigRequestBody5`

```typescript
const value: models.UpdateFirewallConfigRequestBody5 = {
  action: "conditions.insert",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [],
  },
};
```

### `models.UpdateFirewallConfigRequestBody6`

```typescript
const value: models.UpdateFirewallConfigRequestBody6 = {
  action: "conditions.update",
  id: "<id>",
  value: {
    name: "<value>",
    active: true,
    conditionGroup: [],
  },
};
```

### `models.UpdateFirewallConfigRequestBody7`

```typescript
const value: models.UpdateFirewallConfigRequestBody7 = {
  action: "conditions.remove",
  id: "<id>",
};
```

### `models.UpdateFirewallConfigRequestBody8`

```typescript
const value: models.UpdateFirewallConfigRequestBody8 = {
  action: "rulesetAction.update",
  id: "<id>",
  value: {
    action: "log",
  },
};
```

### `models.UpdateFirewallConfigRequestBody9`

```typescript
const value: models.UpdateFirewallConfigRequestBody9 = {
  action: "rulesetAction.remove",
  id: "<id>",
};
```

### `models.UpdateFirewallConfigRequestBody10`

```typescript
const value: models.UpdateFirewallConfigRequestBody10 = {
  action: "firewallEnabled",
  value: false,
};
```

### `models.RequestBody11`

```typescript
const value: models.RequestBody11 = {
  action: "rules.insert",
  value: {
    name: "<value>",
    active: false,
    conditionGroup: [],
    action: {},
  },
};
```

### `models.RequestBody12`

```typescript
const value: models.RequestBody12 = {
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

### `models.RequestBody13`

```typescript
const value: models.RequestBody13 = {
  action: "rules.remove",
  id: "<id>",
};
```

### `models.RequestBody14`

```typescript
const value: models.RequestBody14 = {
  action: "rules.priority",
  id: "<id>",
  value: 3740.8,
};
```

### `models.RequestBody15`

```typescript
const value: models.RequestBody15 = {
  action: "crs.update",
  id: "ma",
  value: {
    active: false,
    action: "log",
  },
};
```

### `models.RequestBody16`

```typescript
const value: models.RequestBody16 = {
  action: "crs.disable",
};
```

### `models.RequestBody17`

```typescript
const value: models.RequestBody17 = {
  action: "ip.insert",
  value: {
    hostname: "wavy-bob.org",
    ip: "b1f6:cbcb:1f8a:c3d0:9461:4e6f:e6dd:d8e4",
    action: "bypass",
  },
};
```

### `models.RequestBody18`

```typescript
const value: models.RequestBody18 = {
  action: "ip.update",
  id: "<id>",
  value: {
    hostname: "gentle-monasticism.org",
    ip: "128.99.14.212",
    action: "bypass",
  },
};
```

### `models.RequestBody19`

```typescript
const value: models.RequestBody19 = {
  action: "ip.remove",
  id: "<id>",
};
```

### `models.RequestBody20`

```typescript
const value: models.RequestBody20 = {
  action: "managedRules.update",
  id: "ai_bots",
  value: {
    active: true,
  },
};
```

### `models.RequestBody21`

```typescript
const value: models.RequestBody21 = {
  action: "managedRuleGroup.update",
  id: "bot_protection",
  value: {},
};
```

### `models.RequestBody22`

```typescript
const value: models.RequestBody22 = {
  action: "botId.toggle",
  value: false,
};
```

### `models.RequestBody23`

```typescript
const value: models.RequestBody23 = {
  action: "botIdRoutes.insert",
  value: {
    path: "/bin",
    method: "*",
  },
};
```

### `models.RequestBody24`

```typescript
const value: models.RequestBody24 = {
  action: "botIdRoutes.update",
  id: "<id>",
  value: {
    path: "/sys",
    method: "PUT",
  },
};
```

### `models.RequestBody25`

```typescript
const value: models.RequestBody25 = {
  action: "botIdRoutes.remove",
  id: "<id>",
};
```

### `models.RequestBody26`

```typescript
const value: models.RequestBody26 = {
  action: "logHeaders.update",
  value: [],
};
```

