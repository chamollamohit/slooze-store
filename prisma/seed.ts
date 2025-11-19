import { PrismaClient, Role, Country } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
    console.log("🌱 Starting database seed...");

    // 1. Cleanup: Delete existing data in correct order (child -> parent)
    // This prevents "Foreign Key Constraint" errors when re-seeding
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.menuItem.deleteMany();
    await prisma.restaurant.deleteMany();
    await prisma.paymentMethod.deleteMany();
    await prisma.user.deleteMany();

    console.log("🧹 Cleaned up previous data.");

    // 2. Hash the password (all users get 'password123' for simplicity)
    const password = await hash("password123", 12);

    // 3. Create Users (Admins, Managers, Members)

    // --- ADMIN ---
    const nick = await prisma.user.create({
        data: {
            email: "nick@slooze.xyz",
            name: "Nick Fury",
            role: Role.ADMIN,
            country: Country.USA, // Admin effectively operates globally, but needs a base
            password,
        },
    });

    // --- MANAGERS ---
    const captainMarvel = await prisma.user.create({
        data: {
            email: "marvel@slooze.xyz",
            name: "Captain Marvel",
            role: Role.MANAGER,
            country: Country.INDIA,
            password,
        },
    });

    const captainAmerica = await prisma.user.create({
        data: {
            email: "cap@slooze.xyz",
            name: "Captain America",
            role: Role.MANAGER,
            country: Country.USA,
            password,
        },
    });

    // --- MEMBERS ---
    const thanos = await prisma.user.create({
        data: {
            email: "thanos@slooze.xyz",
            name: "Thanos",
            role: Role.MEMBER,
            country: Country.INDIA,
            password,
        },
    });

    const thor = await prisma.user.create({
        data: {
            email: "thor@slooze.xyz",
            name: "Thor",
            role: Role.MEMBER,
            country: Country.INDIA,
            password,
        },
    });

    const travis = await prisma.user.create({
        data: {
            email: "travis@slooze.xyz",
            name: "Travis",
            role: Role.MEMBER,
            country: Country.USA,
            password,
        },
    });

    console.log(
        "👥 Created Users: Nick Fury, Cap Marvel, Cap America, Thanos, Thor, Travis."
    );

    // 4. Create Restaurants (Linked to Managers & Countries)

    // --- INDIA RESTAURANT ---
    // Only visible to Users with country: INDIA
    await prisma.restaurant.create({
        data: {
            name: "Spicy Curry House",
            country: Country.INDIA,
            managerId: captainMarvel.id, // Managed by Indian Manager
            menuItems: {
                create: [
                    { name: "Butter Chicken", price: 12.99 },
                    { name: "Garlic Naan", price: 3.5 },
                    { name: "Paneer Tikka", price: 10.0 },
                    { name: "Mango Lassi", price: 4.0 },
                ],
            },
        },
    });

    // --- USA RESTAURANT ---
    // Only visible to Users with country: USA
    await prisma.restaurant.create({
        data: {
            name: "Freedom Burgers",
            country: Country.USA,
            managerId: captainAmerica.id, // Managed by USA Manager
            menuItems: {
                create: [
                    { name: "Classic Cheeseburger", price: 14.0 },
                    { name: "Large Fries", price: 5.5 },
                    { name: "Milkshake", price: 6.0 },
                    { name: "Onion Rings", price: 5.0 },
                ],
            },
        },
    });

    console.log(
        "🍔 Created Restaurants: Spicy Curry House (IND) & Freedom Burgers (USA)."
    );
    console.log("✅ Seeding finished.");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
