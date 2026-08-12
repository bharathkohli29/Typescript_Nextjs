const { execSync } = require('child_process');

console.log('[fast-check] Executing property test via Vitest...');
execSync('npx vitest run Tools/fast-check/order-calculation.property.spec.ts', { stdio: 'inherit' });
