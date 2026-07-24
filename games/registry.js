// The rack for this standalone build: one game.
//
// This mirrors the multi-game registry in the Late Shift Arcade repository so
// the shell runs here byte-for-byte as it does there. The manifest is imported
// statically because the card needs it immediately; the game itself is fetched
// only when a player launches.

import { defineCatalogEntry, lazyModule, validateCatalog } from '../shell/cartridge.js';
import { manifest as pinballAfterDark } from './pinball-after-dark/manifest.js';

export const cartridges = validateCatalog([
  defineCatalogEntry(
    pinballAfterDark,
    lazyModule('./pinball-after-dark/pinball-after-dark.js', import.meta.url),
  ),
]);
