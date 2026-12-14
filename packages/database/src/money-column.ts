// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import type { ColumnType } from 'kysely';

export type MoneyColumn = ColumnType<string, string | bigint, string | bigint>;
