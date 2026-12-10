import fs from "node:fs";
import path from "node:path";
import { BACKEND_ROOT, getAdminClient } from "./env.mjs";

async function main() {
  const pb = await getAdminClient();
  const schemaPath = path.join(BACKEND_ROOT, "schema", "collections.json");
  const definitions = JSON.parse(fs.readFileSync(schemaPath, "utf8"));

  const existingList = await pb.collections.getFullList();
  const existingByName = new Map(existingList.map((c) => [c.name, c]));

  for (const def of definitions) {
    const existing = existingByName.get(def.name);
    if (!existing) {
      console.log(`[create] collection "${def.name}"`);
      await pb.collections.create(def);
    } else {
      console.log(`[update] collection "${def.name}" (id=${existing.id})`);
      // Merge existing system/field IDs where names match to preserve data
      const existingFieldsByName = new Map(
        (existing.fields || []).map((f) => [f.name, f])
      );
      const mergedFields = def.fields.map((f) => {
        const prev = existingFieldsByName.get(f.name);
        return prev ? { ...prev, ...f, id: prev.id } : f;
      });
      await pb.collections.update(existing.id, {
        ...def,
        fields: mergedFields,
      });
    }
  }

  console.log("Schema setup complete.");
}

main().catch((err) => {
  console.error("Schema setup failed:", err?.response || err);
  process.exit(1);
});

