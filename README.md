# Typescript_Nextjs (Branch: Typescript_5.4)

Complete, runnable Next.js Monolithic Application built strictly with **TypeScript 5.4.5** syntax and compiler rules, deeply integrated with 19 tool-trigger fixtures operating on the actual Next.js application code in `app/` and `src/`.

## Tech Stack & Compatibility
- **Target Branch**: `Typescript_5.4`
- **Language**: TypeScript `5.4.5` (pinned exact version)
- **Framework**: Next.js `14.2.24` (App Router)
- **React**: React `18.3.1`
- **Architecture**: Monolithic Next.js Application + 19 connected tools

## Connected Tool Architecture
Tools in `Tools/` directly analyze, test, scan, mutate, instrument, and parse the actual source code in `app/` & `src/`:
- **`fast-check`**: Property-based tests for [`src/utilities/order-calculation.ts`](src/utilities/order-calculation.ts)
- **`stryker-mutator`**: Mutation testing targeting [`src/utilities/order-calculation.ts`](src/utilities/order-calculation.ts)
- **`vitest`**: Unit test suite for [`src/utilities/validation.util.ts`](src/utilities/validation.util.ts)
- **`dependency-cruiser`**: Dependency graph analysis of Next.js App Router files in `app/**/*.{ts,tsx}` and `src/**/*.{ts,tsx}`
- **`ts-morph`**: AST parser opening root `tsconfig.json` and inspecting Next.js components/routes in `app/**/*.{ts,tsx}`
- **`sonarjs` & `lizard`**: Complexity analysis of [`src/utilities/order-calculation.ts`](src/utilities/order-calculation.ts)
- **`cdxgen`, `grype`, `osv-scanner`, `npm-check-updates`, `oss-review-toolkit`, `dependabot`**: Manifest scanners inspecting root `package.json` & `package-lock.json`
- **`pydriller`**: Mines the repository `.git` commit history

## Health Check & Application Execution
- **Health Endpoint**: `GET /api/health` -> `{ status: "ok", framework: "Next.js 14 App Router" }`

## Validation Commands
```bash
# Verify TypeScript 5.4.5 compiler
npx tsc --version

# Run full project typechecking
npm run typecheck

# Build Next.js application bundle
npm run build

# Run project unit tests
npm run test:project

# Run connected tool checks
npm run test:tools

# Run full unified validation workflow
npm run validate
```
