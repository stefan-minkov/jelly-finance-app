# Types Directory Structure

This directory contains all TypeScript type definitions organized by category.

## Structure

```
lib/types/
├── common/           # Common types, enums, and unions
│   └── index.ts     # AccountType, TransactionType, TransactionCategory, etc.
├── models/          # Data model interfaces
│   ├── account.ts
│   ├── transaction.ts
│   ├── budget.ts
│   ├── goal.ts
│   ├── category.ts
│   ├── user.ts
│   └── index.ts
├── api/             # API request and response types
│   ├── common.ts    # Common API types (ApiResponse, Pagination, etc.)
│   ├── account.ts
│   ├── transaction.ts
│   ├── budget.ts
│   ├── goal.ts
│   ├── analytics.ts
│   ├── user.ts
│   └── index.ts
├── components/      # Component prop types
│   └── index.ts     # All component prop interfaces
└── index.ts         # Main export file
```

## Usage

### Importing Types

```typescript
// Import from specific category
import type { Account, Transaction } from "@/lib/types/models"
import type { CreateAccountRequest, GetAccountsResponse } from "@/lib/types/api"
import type { AccountCardProps, BudgetCardProps } from "@/lib/types/components"
import type { AccountType, TransactionCategory } from "@/lib/types/common"

// Or import everything from main index
import type { Account, AccountType, CreateAccountRequest } from "@/lib/types"
```

### Best Practices

1. **Models**: Use for data structures that represent entities in your application
2. **API Types**: Use for request/response payloads when communicating with APIs
3. **Component Props**: Use for React component prop interfaces
4. **Common Types**: Use for shared enums, unions, and utility types

### Adding New Types

1. Determine the appropriate category (models, api, components, or common)
2. Add the type to the relevant file or create a new file if needed
3. Export from the category's index.ts file
4. The main index.ts will automatically export it

