// free signals: https://194-242-56-10.sslip.io/m/gh
import { AnchoringError } from './anchoring.error.js';

/** The signer cannot make signatures that its pinned public key accepts. */
export class SignerSelfTestError extends AnchoringError {
  readonly code = 'SIGNER_SELF_TEST_FAILED';
}
