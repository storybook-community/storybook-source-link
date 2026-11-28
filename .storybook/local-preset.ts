import { fileURLToPath } from 'node:url';

// The addon's preview annotations are empty, so nothing is loaded from dist/
// into the preview. This lets the Vitest story tests run without a build.
export function previewAnnotations(entry = []) {
  return entry;
}

export function managerEntries(entry = []) {
  return [...entry, fileURLToPath(import.meta.resolve('../dist/manager.js'))];
}
