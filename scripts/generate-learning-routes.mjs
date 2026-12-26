import { readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = 'src/app/learn';
const routes = [];
function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory() && !entry.name.startsWith('[') && !entry.name.startsWith('_')) walk(file);
    else if (entry.isFile() && entry.name === 'page.tsx') {
      const relative = path.relative(root, dir).split(path.sep).join('/');
      routes.push('/learn' + (relative ? '/' + relative : ''));
    }
  }
}
walk(root);
writeFileSync('src/lib/learning-routes.json', JSON.stringify(routes.sort(), null, 2) + '\n');
