import { Project } from 'ts-morph';

const project = new Project({
  tsConfigFilePath: 'tsconfig.json'
});

const sourceFiles = project.getSourceFiles('app/**/*.{ts,tsx}');
console.log(`[ts-morph] Analyzed ${sourceFiles.length} Next.js App Router source files in app/`);

sourceFiles.forEach((sf) => {
  const functions = sf.getFunctions();
  if (functions.length > 0) {
    functions.forEach((f) => {
      console.log(`  - Function '${f.getName() || 'default'}' in ${sf.getBaseName()}`);
    });
  }
});
