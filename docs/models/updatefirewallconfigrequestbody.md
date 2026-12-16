# UpdateFirewallConfigRequestBody


## Supported Types

### `models.UpdateFirewallConfigRequestBody1`

```typescript
const value: models.UpdateFirewallConfigRequestBody1 = {
  action: "rulesetAction.update",
  id: "<id>",
  value: {
    action: "log",
  },
};
```

### `models.UpdateFirewallConfigRequestBody2`

```typescript
const value: models.UpdateFirewallConfigRequestBody2 = {
  action: "rulesetAction.remove",
  id: "<id>",
};
```

### `models.UpdateFirewallConfigRequestBody3`

```typescript
const value: models.UpdateFirewallConfigRequestBody3 = {
  action: "firewallEnabled",
  value: false,
};
```

### `models.UpdateFirewallConfigRequestBody4`

```typescript
const value: models.UpdateFirewallConfigRequestBody4 = {
  action: "rules.insert",
  value: {
    name: "<value>",
    active: true,
    conditionGroup: [
      {
        conditions: [
          {
            type: "ip_address",
            op: "re",
          },
        ],
      },
    ],
    action: {},
  },
};
```

### `models.UpdateFirewallConfigRequestBody5`

```typescript
const value: models.UpdateFirewallConfigRequestBody5 = {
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

### `models.UpdateFirewallConfigRequestBody6`

```typescript
const value: models.UpdateFirewallConfigRequestBody6 = {
  action: "rules.remove",
  id: "<id>",
};
```

### `models.UpdateFirewallConfigRequestBody7`

```typescript
const value: models.UpdateFirewallConfigRequestBody7 = {
  action: "rules.priority",
  id: "<id>",
  value: 822.73,
};
```

### `models.UpdateFirewallConfigRequestBody8`

```typescript
const value: models.UpdateFirewallConfigRequestBody8 = {
  action: "crs.update",
  id: "gen",
  value: {
    active: false,
    action: "log",
  },
};
```

### `models.UpdateFirewallConfigRequestBody9`

```typescript
const value: models.UpdateFirewallConfigRequestBody9 = {
  action: "crs.disable",
};
```

### `models.UpdateFirewallConfigRequestBody10`

```typescript
const value: models.UpdateFirewallConfigRequestBody10 = {
  action: "ip.insert",
  value: {
    hostname: "second-formation.biz",
    ip: "2443:b13f:c4f6:aff3:13bd:a709:3cac:a6ae",
    action: "deny",
  },
};
```

### `models.RequestBody11`

```typescript
const value: models.RequestBody11 = {
  action: "ip.update",
  id: "<id>",
  value: {
    hostname: "unkempt-following.biz",
    ip: "138.174.97.13",
    action: "challenge",
  },
};
```

### `models.RequestBody12`

```typescript
const value: models.RequestBody12 = {
  action: "ip.remove",
  id: "<id>",
};
```

### `models.RequestBody13`

```typescript
const value: models.RequestBody13 = {
  action: "managedRules.update",
  id: "traffic_sources",
  value: {
    active: false,
  },
};
```

### `models.RequestBody14`

```typescript
const value: models.RequestBody14 = {
  action: "managedRuleGroup.update",
  id: "bot_protection",
  value: {
    "key": {
      active: false,
    },
  },
};
```

### `models.RequestBody15`

```typescript
const value: models.RequestBody15 = {
  action: "botId.toggle",
  value: true,
};
```

### `models.RequestBody16`

```typescript
const value: models.RequestBody16 = {
  action: "logHeaders.update",
  value: "<value>",
};
```

