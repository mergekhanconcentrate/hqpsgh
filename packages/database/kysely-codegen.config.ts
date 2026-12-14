// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from 'kysely-codegen';

export default defineConfig({
  dialect: 'postgres',
  url: process.env.LEDGER_RUNTIME_DATABASE_URL ?? 'env(LEDGER_RUNTIME_DATABASE_URL)',
  outFile: './src/generated/db.ts',
  typeMapping: { numeric: 'MoneyColumn' },
  customImports: { MoneyColumn: '../money-column.js#MoneyColumn' },
});
