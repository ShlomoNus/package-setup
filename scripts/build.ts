import { build } from 'esbuild';
import { TsconfigPathsPlugin } from '@esbuild-plugins/tsconfig-paths';
import path from 'node:path';

const isProd = process.argv.includes('--prod');
const root = process.cwd();

async function main(): Promise<void> {
  const shared = {
    entryPoints: [path.resolve(root, 'src/index.ts')],
    bundle: false,
    platform: 'node' as const,
    target: 'node22',
    sourcemap: !isProd,
    minify: false,
    tsconfig: path.resolve(root, 'tsconfig.json'),
    logLevel: 'info' as const,
    plugins: [
      TsconfigPathsPlugin({
        tsconfig: path.resolve(root, 'tsconfig.json'),
      }),
    ],
  };

  await Promise.all([
    build({
      ...shared,
      outdir: path.resolve(root, 'dist/esm'),
      format: 'esm',
      outExtension: { '.js': '.js' },
    }),
    build({
      ...shared,
      outdir: path.resolve(root, 'dist/cjs'),
      format: 'cjs',
      outExtension: { '.js': '.cjs' },
    }),
  ]);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});