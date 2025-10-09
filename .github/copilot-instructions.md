# Liquidation System - AI Coding Agent Instructions

## Project Overview
Vietnamese e-commerce platform for liquidation/clearance sales with affiliate/collaborator commission system. Built with Next.js 15 (App Router), TypeScript, MongoDB, and Better Auth.

## Core Architecture

### Tech Stack
- **Framework**: Next.js 15 with App Router, React 19, TypeScript
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: Better Auth with role-based access control (admin, staff, collaborator)
- **State Management**: Zustand (client state), TanStack Query (server state)
- **Styling**: Tailwind CSS 4, Radix UI components, shadcn/ui
- **Media**: Cloudinary for image/video uploads
- **Email**: Resend for transactional emails

### Route Structure
- `(root)/*` - Public-facing e-commerce pages (product listings, checkout, etc.)
- `(admin)/admin/*` - Admin & staff management dashboard
- `(affiliate)/affiliate/*` - Collaborator/affiliate dashboard
- `(auth)/auth/*` - Authentication pages (sign-in, sign-up, password reset)

**Critical**: Middleware enforces role-based routing. Collaborators redirect to `/affiliate`, admin/staff to `/admin`.

### Data Flow Pattern
**Server Actions → Server Components → Client Components with React Query**

1. **Server Actions** (`src/actions/*.action.ts`): All database operations with `'use server'` directive
2. **Client Components**: Use TanStack Query (`useQuery`, `useMutation`) to call server actions
3. **Revalidation**: Use `revalidatePath()` in server actions after mutations

Example pattern:
```typescript
// In action file
'use server'
export async function createProduct(data: IProductInput) {
  await connectDb();
  const product = await Product.create(data);
  revalidatePath('/admin/products/list');
  return { success: true, data: JSON.parse(JSON.stringify(product)) };
}

// In client component
const mutation = useMutation({
  mutationFn: createProduct,
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] })
});
```

## Development Workflows

### Environment Setup
```bash
npm run setup-env          # Creates .env from .env.example + generates secrets
npm run jwt-key            # Regenerates BETTER_AUTH_SECRET only
npm run db:create-admin    # Interactive: Create first admin account
npm run db:seed            # Seed all sample data (categories, products, collaborators, orders)
npm run dev                # Start dev server with Turbopack
```

**Database seeding order** (automated in `db:seed`):
1. Categories → 2. Products → 3. Collaborators → 4. Orders

Individual seeders: `db:seed:categories`, `db:seed:products`, `db:seed:collaborators`, `db:seed:orders`

Use `--clear` flag to wipe existing data: `npm run db:seed -- --clear`

**Important**: All env vars validated via Zod schema in `src/env.ts` on startup.

### Database Connection
MongoDB uses **connection caching** via global object (`src/lib/mongodb.ts`). Always use `connectDb()` in server actions before Mongoose queries.

### Authentication Flow
- Uses Better Auth with MongoDB adapter
- Session cookies with 24h cache enabled
- 2FA support via `speakeasy` (OTP_SECRET env var)
- Role-based permissions defined in `src/lib/permissions.ts` using Better Auth AC system
- Client auth hooks from `src/lib/auth-client.ts` (`useSession`, `signIn`, `signOut`)

### Type Safety
All input types derived from Zod schemas in `src/lib/validator.ts`:
```typescript
export type IProductInput = z.infer<typeof ProductInputSchema>;
```
Use these types for forms, server actions, and database models.

### Mongoose Models
Models in `src/models/*.model.ts` follow pattern:
```typescript
export interface ProductType extends Document, IProductInput {
  _id: string;
  createdAt: Date;
  updatedAt: Date;
}
// Model exports handle both server/client env via models cache check
export const Product = (models.Product as Model<ProductType>) || model<ProductType>('Product', ProductSchema);
```

### State Management
- **Client-side persistent state**: Zustand with persist middleware (`cart-store.ts`, `referral-code-store.ts`)
- **Server state**: TanStack Query (caching, mutations) in `ReactQueryProvider`
- **Session state**: Better Auth session (accessed via `useSession()` hook or `getSession()` server action)

## Key Conventions

### File Naming
- Server Actions: `*.action.ts`
- Models: `*.model.ts`
- Client Components: PascalCase `.tsx`
- Utilities: kebab-case `.ts`

### Route Segments
Next.js route groups keep auth/admin/affiliate pages separate while sharing layouts:
- `(admin)` - Protected, admin/staff only
- `(affiliate)` - Protected, collaborators only
- `(root)` - Public e-commerce
- `(auth)` - Public auth pages

### Form Validation
1. Define Zod schema in `src/lib/validator.ts`
2. Use `@hookform/resolvers` with `zodResolver` in forms
3. Server actions re-validate with `.safeParse()` for security

### Media Uploads
Cloudinary integration via environment variables. Images stored at `https://res.cloudinary.com/pharmacydev/**`. Configure allowed patterns in `next.config.ts`.

### Slug Generation
Products/categories use `slugify` with uniqueness checks. Auto-append `nanoid(4)` suffix on conflicts (see `src/actions/products.action.ts:createProduct`).

## Business Logic Specifics

### Affiliate/Collaborator System
- Collaborators earn commission on orders with their referral code
- Commission tracked in `Collaborator.commissionHistory` subdocument
- Withdrawal requests via `Collaborator.withdrawalHistory`
- Referral codes captured from `?ref=CODE` URL param, stored in Zustand

### Order Flow
1. Cart stored in Zustand (`cart-store.ts`)
2. Checkout captures customer info + referral code
3. Order creation assigns commission to collaborator (if applicable)
4. Admin can update order status (pending → completed/cancelled)
5. Commission only credited on `completed` status

### Permission System
Using Better Auth's `createAccessControl`:
- **admin**: Full access to all resources
- **staff**: Limited access (can list users, but no other admin privileges)
- **collaborator**: No admin access, only affiliate dashboard

Check permissions in server actions via `getSession()` and validate roles.

## Common Pitfalls

1. **Mongoose Serialization**: Always `JSON.parse(JSON.stringify(doc))` when returning from server actions (Mongoose docs aren't serializable)
2. **Auth Redirects**: Middleware handles redirects; don't duplicate in page components
3. **Revalidation**: Must call `revalidatePath()` after mutations or changes won't reflect in cached routes
4. **Environment Variables**: Never access `process.env` directly; import from `src/env.ts` for validation
5. **Server Actions**: Must have `'use server'` directive at top of file
6. **Session Access**: Use `getSession()` from `src/actions/auth.action.ts` in server actions, NOT `auth.api.getSession()`

## Testing & Debugging

### Database Seeding
Professional migration & seeding system in `scripts/`:

**Quick start new project:**
```bash
npm run setup-env          # Setup environment
npm run db:create-admin    # Create first admin (interactive)
npm run db:seed            # Seed all sample data
npm run dev                # Start development
```

**Script structure:**
- `scripts/migrations/` - Database migrations (e.g., create admin)
- `scripts/seeders/` - Data seeders (categories, products, collaborators, orders)
- `scripts/utils/` - Shared utilities (db-connection, logger, hash-password)

**Demo accounts after seeding:**
- Collaborators: `minhtuan@example.com`, `thuhuong@example.com`, etc. (password: `123456`)
- Admin: Created via interactive `db:create-admin` script

See `scripts/README.md` for detailed documentation.

### Common Commands
```bash
npm run dev          # Dev server on localhost:3000
npm run build        # Production build
npm run lint         # ESLint checks
npm run db:seed -- --clear --orders=100  # Clear & seed with 100 orders
```

### Error Patterns
- **Env validation errors**: Check `src/env.ts` output on startup
- **Auth redirects**: Verify role in middleware logs
- **Mongoose connection**: Check `connectDb()` is called before queries
- **Serialization errors**: Ensure server action returns JSON-safe data

## Related Documentation
- [Better Auth Docs](https://www.better-auth.com/)
- [Next.js 15 App Router](https://nextjs.org/docs)
- [TanStack Query](https://tanstack.com/query/latest)
- [Mongoose ODM](https://mongoosejs.com/)
