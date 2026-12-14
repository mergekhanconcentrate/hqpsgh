// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { AnchoringError } from './anchoring.error.js';

/** An anchor header has a missing or malformed field. */
export class InvalidAnchorHeaderError extends AnchoringError {
  readonly code = 'INVALID_ANCHOR_HEADER';
}
