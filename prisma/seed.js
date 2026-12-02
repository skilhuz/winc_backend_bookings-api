// HEY STEPH - this is your personal reminder to clean up your chaos-goblin coding after each file.
// Much appreciated from future Steph.

import { PrismaClient } from "@prisma/client";
import { readFileSync } from "fs";

//'import ... assert { type: "json" }' brought errors when used newer versions of Node
// import ... with fared better but still had issues so,
// using fs + JSON.parse

const readJson = (name) =>
  JSON.parse(
    readFileSync(new URL(`../src/data/${name}.json`, import.meta.url)),
  );

const prisma = new PrismaClient({ log: ["query", "info", "warn", "error"] });

async function main() {
  const { users } = readJson("users");
  const { hosts } = readJson("hosts");
  const { amenities } = readJson("amenities");
  const { properties } = readJson("properties");
  const { bookings } = readJson("bookings");
  const { reviews } = readJson("reviews");

  for (const user of users) {
    await prisma.user.upsert({
      where: { id: user.id },
      update: {},
      create: user,
    });
  }

  for (const host of hosts) {
    await prisma.host.upsert({
      where: { id: host.id },
      update: {},
      create: host,
    });
  }

  for (const amenity of amenities) {
    await prisma.amenity.upsert({
      where: { id: amenity.id },
      update: {},
      create: amenity,
    });
  }

  for (const property of properties) {
    const { hostId, ...rest } = property;
    await prisma.property.upsert({
      where: { id: property.id },
      update: {},
      create: { ...rest, host: { connect: { id: hostId } } },
    });
  }

  for (const booking of bookings) {
    const { userId, propertyId, ...rest } = booking;
    await prisma.booking.upsert({
      where: { id: booking.id },
      update: {},
      create: {
        ...rest,
        user: { connect: { id: userId } },
        property: { connect: { id: propertyId } },
      },
    });
  }

  for (const review of reviews) {
    const { userId, propertyId, ...rest } = review;
    await prisma.review.upsert({
      where: { id: review.id },
      update: {},
      create: {
        ...rest,
        user: { connect: { id: userId } },
        property: { connect: { id: propertyId } },
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
