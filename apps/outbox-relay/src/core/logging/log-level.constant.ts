// free signals: https://194-242-56-10.sslip.io/m/gh
/** Log levels accepted by `LOG_LEVEL`. Same names as pino. */
export const LOG_LEVELS = ['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent'] as const;

export type LogLevel = (typeof LOG_LEVELS)[number];
