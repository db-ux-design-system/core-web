export { dbUxFlatten } from './plugins/flatten/index.js';
export type { FlattenOptions } from './plugins/flatten/index.js';
export { dbUxNest } from './plugins/nest/index.js';
export type { NestOptions } from './plugins/nest/index.js';

// Default export for backward compatibility:
// import dbUxFlatten from '@db-ux/postcss-plugin';
export { dbUxFlatten as default } from './plugins/flatten/index.js';
