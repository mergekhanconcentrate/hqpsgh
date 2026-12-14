// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { AnchoringError } from './anchoring.error.js';

/** The private key cannot be used. The message never contains key material. */
export class InvalidSigningKeyError extends AnchoringError {
  readonly code = 'INVALID_SIGNING_KEY';
}
