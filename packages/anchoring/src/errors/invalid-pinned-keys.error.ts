// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { AnchoringError } from './anchoring.error.js';

/** The pinned key file, or a public key in it, is not valid. */
export class InvalidPinnedKeysError extends AnchoringError {
  readonly code = 'INVALID_PINNED_KEYS';
}
