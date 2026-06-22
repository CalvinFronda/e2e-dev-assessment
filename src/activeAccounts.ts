import { readFile } from "fs/promises";
import type { Account } from "./types";

export async function getActiveAccounts() {
  const accountsJSON = await readFile("src/data/accounts.json", "utf-8");

  const accounts = JSON.parse(accountsJSON) as Account[];

  return accounts.reduce((acc, curr) => {
    if (!curr.active) return acc;

    acc.push(`${curr.name}_${curr.id}`);

    return acc;
  }, [] as string[]); // fixes TS error
}
