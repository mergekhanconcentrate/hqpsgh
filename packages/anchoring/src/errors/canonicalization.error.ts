// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { AnchoringError } from './anchoring.error.js';

/** A value has no canonical form. The message never contains the value itself. */
export class CanonicalizationError extends AnchoringError {
  readonly code = 'CANONICALIZATION_FAILED';
}
