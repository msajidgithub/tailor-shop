import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const ladiesCategories: {
  name: string;
  slug: string;
  sizes: string[];
  ratePkr: number;
  fields: { key: string; label: string; values: Record<string, number> }[];
}[] = [
  {
    name: "Kameez",
    slug: "kameez",
    sizes: ["S", "M", "L", "XL"],
    ratePkr: 2500,
    fields: [
      { key: "length", label: "Length", values: { S: 36, M: 38, L: 40, XL: 42 } },
      { key: "shoulder", label: "Shoulder", values: { S: 14, M: 15, L: 16, XL: 17 } },
      { key: "bust", label: "Bust", values: { S: 34, M: 36, L: 38, XL: 40 } },
      { key: "waist", label: "Waist", values: { S: 30, M: 32, L: 34, XL: 36 } },
      { key: "hip", label: "Hip", values: { S: 36, M: 38, L: 40, XL: 42 } },
      { key: "sleeves", label: "Sleeves", values: { S: 20, M: 21, L: 22, XL: 23 } },
    ],
  },
  {
    name: "Shalwar",
    slug: "shalwar",
    sizes: ["S", "M", "L", "XL"],
    ratePkr: 1200,
    fields: [
      { key: "length", label: "Length", values: { S: 38, M: 40, L: 42, XL: 44 } },
      { key: "waist", label: "Waist", values: { S: 28, M: 30, L: 32, XL: 34 } },
      { key: "hip", label: "Hip", values: { S: 36, M: 38, L: 40, XL: 42 } },
      { key: "bottom", label: "Bottom", values: { S: 14, M: 15, L: 16, XL: 17 } },
    ],
  },
  {
    name: "Blouse",
    slug: "blouse",
    sizes: ["S", "M", "L", "XL"],
    ratePkr: 1800,
    fields: [
      { key: "length", label: "Length", values: { S: 14, M: 15, L: 16, XL: 17 } },
      { key: "bust", label: "Bust", values: { S: 34, M: 36, L: 38, XL: 40 } },
      { key: "waist", label: "Waist", values: { S: 28, M: 30, L: 32, XL: 34 } },
      { key: "shoulder", label: "Shoulder", values: { S: 13.5, M: 14.5, L: 15.5, XL: 16.5 } },
      { key: "sleeves", label: "Sleeves", values: { S: 6, M: 6.5, L: 7, XL: 7.5 } },
    ],
  },
  {
    name: "Trouser",
    slug: "trouser",
    sizes: ["S", "M", "L", "XL"],
    ratePkr: 1500,
    fields: [
      { key: "length", label: "Length", values: { S: 38, M: 39, L: 40, XL: 41 } },
      { key: "waist", label: "Waist", values: { S: 28, M: 30, L: 32, XL: 34 } },
      { key: "hip", label: "Hip", values: { S: 36, M: 38, L: 40, XL: 42 } },
      { key: "thigh", label: "Thigh", values: { S: 20, M: 21, L: 22, XL: 23 } },
      { key: "bottom", label: "Bottom", values: { S: 12, M: 13, L: 14, XL: 15 } },
    ],
  },
  {
    name: "Maxi / Gown",
    slug: "maxi-gown",
    sizes: ["S", "M", "L", "XL"],
    ratePkr: 4500,
    fields: [
      { key: "length", label: "Length", values: { S: 52, M: 54, L: 56, XL: 58 } },
      { key: "bust", label: "Bust", values: { S: 34, M: 36, L: 38, XL: 40 } },
      { key: "waist", label: "Waist", values: { S: 28, M: 30, L: 32, XL: 34 } },
      { key: "hip", label: "Hip", values: { S: 36, M: 38, L: 40, XL: 42 } },
      { key: "shoulder", label: "Shoulder", values: { S: 14, M: 15, L: 16, XL: 17 } },
    ],
  },
  {
    name: "Alteration",
    slug: "alteration",
    sizes: ["Custom"],
    ratePkr: 500,
    fields: [],
  },
];

async function main() {
  const passwordHash = await bcrypt.hash("Demo123@", 10);

  await prisma.user.upsert({
    where: { username: "admin" },
    update: { passwordHash, role: Role.ADMINISTRATOR, status: "ACTIVE" },
    create: {
      name: "Shop Admin",
      username: "admin",
      email: "admin@asiftailor.local",
      passwordHash,
      role: Role.ADMINISTRATOR,
    },
  });

  const shops = [
    {
      slug: "lyari",
      labelEn: "Shop 1 — Old City Areas",
      labelUr: "دکان ۱ — اولڈ سٹی ایریاز",
      addressLine1: "Shop no 6, Al-Hayat Market",
      addressLine2: "Suleman Azad Rd, Agra Taj Colony New Karli",
      city: "Karachi 75660, Pakistan",
      phoneDisplay: "0321 2360150",
      phoneTel: "+923212360150",
      whatsappDigits: "923212360150",
      mapLink: "https://share.google/Y1TJwUyhf2ABess30",
    },
    {
      slug: "pechs",
      labelEn: "Shop 2 — PECHS",
      labelUr: "دکان ۲ — پی ای سی ایچ ایس",
      addressLine1: "Mezzanine floor, Plot no 903-904-C",
      addressLine2: "Near FH Autos, Block-2 PECHS",
      city: "Karachi, Pakistan",
      phoneDisplay: "0348 0276736",
      phoneTel: "+923480276736",
      whatsappDigits: "923480276736",
      mapLink:
        "https://www.google.com/maps/search/?api=1&query=903-904-C+Block-2+PECHS+Karachi+Near+FH+Autos",
    },
  ];

  for (const shop of shops) {
    await prisma.shop.upsert({
      where: { slug: shop.slug },
      update: shop,
      create: shop,
    });
  }

  let sort = 0;
  for (const cat of ladiesCategories) {
    sort += 1;
    const category = await prisma.garmentCategory.upsert({
      where: { slug: cat.slug },
      update: { name: cat.name, sortOrder: sort, active: true },
      create: {
        name: cat.name,
        slug: cat.slug,
        sortOrder: sort,
      },
    });

    await prisma.stitchingRate.upsert({
      where: { categoryId: category.id },
      update: { ratePkr: cat.ratePkr },
      create: { categoryId: category.id, ratePkr: cat.ratePkr },
    });

    for (let i = 0; i < cat.sizes.length; i++) {
      const label = cat.sizes[i];
      await prisma.categorySize.upsert({
        where: {
          categoryId_label: { categoryId: category.id, label },
        },
        update: { sortOrder: i },
        create: { categoryId: category.id, label, sortOrder: i },
      });
    }

    let fieldSort = 0;
    for (const field of cat.fields) {
      fieldSort += 1;
      for (const sizeLabel of cat.sizes) {
        const value = field.values[sizeLabel];
        if (value == null) continue;
        await prisma.measurementDefault.upsert({
          where: {
            categoryId_sizeLabel_fieldKey: {
              categoryId: category.id,
              sizeLabel,
              fieldKey: field.key,
            },
          },
          update: {
            fieldLabel: field.label,
            value,
            sortOrder: fieldSort,
          },
          create: {
            categoryId: category.id,
            sizeLabel,
            fieldKey: field.key,
            fieldLabel: field.label,
            value,
            sortOrder: fieldSort,
          },
        });
      }
    }
  }

  const extraCharges = [
    { title: "Embroidery (simple)", charges: 1500 },
    { title: "Embroidery (heavy)", charges: 4000 },
    { title: "Designing cut", charges: 500 },
    { title: "Lining", charges: 800 },
    { title: "Zipper", charges: 300 },
    { title: "Buttons (set)", charges: 250 },
  ];

  for (const charge of extraCharges) {
    const existing = await prisma.additionalCharge.findFirst({
      where: { title: charge.title },
    });
    if (existing) {
      await prisma.additionalCharge.update({
        where: { id: existing.id },
        data: { charges: charge.charges, active: true },
      });
    } else {
      await prisma.additionalCharge.create({ data: charge });
    }
  }

  console.log("Seed complete.");
  console.log("Admin login → username: admin  password: Demo123@");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
