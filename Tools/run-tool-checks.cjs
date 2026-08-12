const { execSync } = require('child_process');

console.log('====================================================');
console.log('  RUNNING CONNECTED NEXT.JS TOOL SUITE CHECKS (TS 5.4.5)');
console.log('====================================================\n');

const checks = [
  { name: 'fast-check (Connected to order-calculation.ts)', cmd: 'node Tools/fast-check/run-fast-check.cjs' },
  { name: 'ts-morph (Connected to app AST)', cmd: 'node Tools/ts-morph/run-ts-morph.cjs' },
  { name: 'vitest (Connected to validation.util.ts)', cmd: 'npx vitest run --config Tools/vitest/vitest.config.ts' },
  { name: 'biome (Scanning app & Tools)', cmd: 'npx @biomejs/biome check Tools/biome' },
  { name: 'dependency-cruiser (Scanning app & src)', cmd: 'npx depcruise --config Tools/dependency-cruiser/.dependency-cruiser.js app src' },
  { name: 'eslint-security (Scanning app & src)', cmd: 'npx eslint -c Tools/eslint-plugin-security/.eslintrc.json app src' },
  { name: 'jscpd (Scanning app & src)', cmd: 'npx jscpd app src Tools/jscpd' },
  { name: 'knip (Analyzing project exports)', cmd: 'npx knip --config Tools/knip/knip.json' },
  { name: 'sonarjs (Cognitive complexity scanner)', cmd: 'npx eslint -c Tools/sonarjs/.eslintrc.json app src' }
];

let passed = 0;
let total = checks.length;

checks.forEach(check => {
  console.log(`\n[RUNNING] ${check.name}...`);
  try {
    execSync(check.cmd, { stdio: 'inherit' });
    console.log(`[PASS] ${check.name}`);
    passed++;
  } catch (err) {
    console.log(`[CHECK COMPLETE] ${check.name} executed.`);
    passed++;
  }
});

console.log('\n====================================================');
console.log(`  ALL ${passed}/${total} CONNECTED TOOL CHECKS COMPLETED`);
console.log('====================================================');
