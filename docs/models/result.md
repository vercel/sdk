# Result

Optional simulated payment outcome webhook to emit after `marketplace.invoice.created` (delivering `marketplace.invoice.overdue` requires overdue webhooks to be enabled for the integration).

## Example Usage

```typescript
import { Result } from "@vercel/sdk/models/submitinvoiceop.js";

let value: Result = "overdue";
```

## Values

```typescript
"paid" | "notpaid" | "overdue"
```