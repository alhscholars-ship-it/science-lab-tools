import 'dotenv/config';
import postgres, { type PostgresClient } from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };

export const contract = contractFromJson<Contract>(contractJson);

type AppDb = PostgresClient<Contract>;

const FALLBACK_URL = 'postgresql://neondb_owner:placeholder@localhost:5432/neondb?sslmode=require';
let _db: AppDb | undefined;

function getDb(): AppDb {
  if (_db) return _db;
  const raw = process.env['DATABASE_URL']?.trim();
  const url = raw && /^(postgres|postgresql):\/\//i.test(raw) ? raw : FALLBACK_URL;
  _db = postgres({ contract, url }) as AppDb;
  return _db;
}

export const db: AppDb = new Proxy({} as AppDb, {
  get(_target, prop) {
    const client = getDb();
    const value = Reflect.get(client, prop, client);
    return typeof value === 'function' ? value.bind(client) : value;
  },
});
