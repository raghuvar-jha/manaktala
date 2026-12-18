/*
 * Loads src/data/*.json into MongoDB. Safe to run again and again.
 *
 *   npm run seed              adds what's missing, leaves existing documents alone
 *   npm run seed -- --force   also overwrites existing documents with the JSON
 *
 * It never deletes anything.
 */
import { existsSync } from "node:fs";
import mongoose, { type Model, type Types } from "mongoose";
import { seedData } from "@/data";
import { connectDb } from "@/lib/db";
import * as models from "@/models";

const force = process.argv.includes("--force");

type Id = Types.ObjectId;
type Doc = Record<string, unknown>;

/** Adds or updates one document, found by its `keys` fields. */
async function put(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- any content model
  model: Model<any>,
  keys: string[],
  doc: Doc,
): Promise<{ id: Id; outcome: "added" | "updated" | "kept" }> {
  const filter = Object.fromEntries(keys.map((key) => [key, doc[key]]));
  const existing = await model
    .findOne(filter)
    .select("_id")
    .lean<{ _id: Id }>();
  if (!existing) {
    const created = await model.create(doc);
    return { id: created._id, outcome: "added" };
  }
  if (!force) return { id: existing._id, outcome: "kept" };
  await model.updateOne(filter, { $set: doc }, { runValidators: true });
  return { id: existing._id, outcome: "updated" };
}

async function putAll(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- any content model
  model: Model<any>,
  keys: string[],
  docs: Doc[],
) {
  const counts = { added: 0, updated: 0, kept: 0 };
  const ids: Id[] = [];
  for (const doc of docs) {
    const { id, outcome } = await put(model, keys, doc);
    ids.push(id);
    counts[outcome]++;
  }
  console.log(
    `${model.modelName.padEnd(13)} ${counts.added} added, ${counts.updated} updated, ${counts.kept} kept`,
  );
  return ids;
}

async function main() {
  if (existsSync(".env.local")) process.loadEnvFile(".env.local");
  await connectDb();
  const { host, name } = mongoose.connection;
  console.log(`Seeding "${name}" on ${host}${force ? " (--force)" : ""}`);

  // Unique indexes first, so a duplicate can't slip in.
  await Promise.all(Object.values(models).map((model) => model.init()));

  const { doctors, awards, departments } = seedData;

  const doctorIds = await putAll(models.DoctorModel, ["slug"], doctors);
  const idBySlug = new Map(doctors.map(({ slug }, i) => [slug, doctorIds[i]]));
  const doctorId = (slug: string) => {
    const id = idBySlug.get(slug);
    if (!id) throw new Error(`No doctor "${slug}" in doctors.json`);
    return id;
  };

  const awardIds = await putAll(
    models.AwardModel,
    ["slug"],
    awards.map((award) => ({
      ...award,
      recipient: doctorId(award.recipient),
    })),
  );
  for (const [i, { recipient }] of awards.entries()) {
    await models.DoctorModel.updateOne(
      { _id: doctorId(recipient), awards: { $ne: awardIds[i] } },
      { $push: { awards: awardIds[i] } },
    );
  }

  await putAll(
    models.DepartmentModel,
    ["key"],
    departments.map((department) => ({
      ...department,
      leadDoctor: department.leadDoctor && doctorId(department.leadDoctor),
    })),
  );
  await putAll(models.ServiceModel, ["department", "slug"], seedData.services);

  // Photos first: facilities and equipment refer to them.
  const { photos } = seedData;
  const photoIds = await putAll(models.PhotoModel, ["file"], photos);
  const idByFile = new Map(photos.map(({ file }, i) => [file, photoIds[i]]));
  const withPhotoId = <T extends { photo: string | null }>(item: T) => {
    const id = item.photo ? idByFile.get(item.photo) : null;
    if (id === undefined) throw new Error(`No "${item.photo}" in photos.json`);
    return { ...item, photo: id };
  };
  await putAll(
    models.FacilityModel,
    ["slug"],
    seedData.facilities.map(withPhotoId),
  );
  await putAll(
    models.EquipmentModel,
    ["slug"],
    seedData.equipment.map(withPhotoId),
  );

  await putAll(
    models.TestimonialModel,
    ["name", "quote"],
    seedData.testimonials,
  );
  await putAll(models.FaqModel, ["question"], seedData.faqs);
  await putAll(
    models.SiteSettingsModel,
    ["key"],
    [{ key: "site", ...seedData.settings }],
  );
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
