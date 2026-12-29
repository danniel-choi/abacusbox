import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";
import path from "node:path";

test("IndexNow has one public root key whose file and contents match", async () => {
  const publicDir = path.join(process.cwd(), "public");
  const keyFiles = (await readdir(publicDir)).filter((name) => /^[A-Za-z0-9-]{8,128}\.txt$/.test(name));
  assert.equal(keyFiles.length, 1);

  const key = keyFiles[0].slice(0, -4);
  const contents = (await readFile(path.join(publicDir, keyFiles[0]), "utf8")).trim();
  assert.match(key, /^[A-Za-z0-9-]{8,128}$/);
  assert.equal(contents, key);
});
