# QueryParamKind

Type of metrics to list. The default `all` includes both system and recently observed custom metrics. `system` skips custom metric discovery.

## Example Usage

```typescript
import { QueryParamKind } from "@vercel/sdk/models/listobservabilitymetricsop.js";

let value: QueryParamKind = "system";
```

## Values

```typescript
"all" | "system" | "custom"
```