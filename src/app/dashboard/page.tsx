import { auth } from "@/auth";
import { db } from "@/lib/db";
import Link from "next/link";
import { Country, Prisma } from "@prisma/client";
import RemoveButton from "@/component/Remove-Cart-Item/remove-button";

export default async function DashboardPage() {
    const session = await auth();
    if (!session) return <div>Login required</div>;

    // 1. ADMIN LOGIC: See All tables from BOTH countries
    // 2. MANAGER LOGIC: See tables only in their country
    const whereClause =
        session.user.role === "ADMIN"
            ? { status: "PENDING" }
            : {
                  status: "PENDING",
                  restaurant: { country: session.user.country as Country },
              };

    const activeTables = await db.order.findMany({
        where: whereClause as Prisma.OrderWhereInput,
        include: {
            items: { include: { menuItem: true } },
            restaurant: true,
            user: true,
        },
    });

    return (
        <div className="p-8 bg-gray-100 min-h-screen">
            <h1 className="text-3xl font-bold mb-6 text-gray-800">
                {session.user.role === "ADMIN"
                    ? "Global Operations"
                    : "Floor Dashboard"}
            </h1>
            <Link href={"/"}>← Back to Menu</Link>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {activeTables.map((order) => {
                    const total = order.items.reduce(
                        (acc, item) =>
                            acc + item.menuItem.price * item.quantity,
                        0
                    );

                    return (
                        <div
                            key={order.id}
                            className="bg-white rounded-xl shadow-md overflow-hidden border-t-4 border-indigo-500"
                        >
                            <div className="p-4">
                                <div className="flex justify-between items-start">
                                    <h2 className="text-2xl font-bold text-gray-900">
                                        Table {order.tableNo}
                                    </h2>
                                    <span className="text-xs font-semibold bg-gray-100 px-2 py-1 rounded text-gray-600">
                                        {order.restaurant.name} (
                                        {order.restaurant.country})
                                    </span>
                                </div>

                                <div className="mt-4 space-y-1 text-sm text-gray-600">
                                    <p>
                                        Handler:{" "}
                                        <span className="font-medium">
                                            {order.user.name}
                                        </span>
                                    </p>
                                    <table className="w-full text-left text-sm">
                                        <thead className="text-gray-500 border-b">
                                            <tr>
                                                <th className="pb-3 font-medium">
                                                    Item
                                                </th>
                                                <th className="pb-3 font-medium text-center">
                                                    Qty
                                                </th>
                                                <th className="pb-3 font-medium text-right">
                                                    Price
                                                </th>
                                                <th className="pb-3 font-medium text-right">
                                                    Total
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y">
                                            {order.items.map((item) => (
                                                <tr
                                                    key={item.id}
                                                    className="group"
                                                >
                                                    <td className="py-4 font-medium text-gray-900">
                                                        {item.menuItem.name}
                                                    </td>
                                                    <td className="py-4 text-center text-gray-500">
                                                        x{item.quantity}
                                                    </td>
                                                    <td className="py-4 text-right text-gray-500">
                                                        $
                                                        {item.menuItem.price.toFixed(
                                                            2
                                                        )}
                                                    </td>

                                                    <td className="py-4 text-right font-bold text-gray-900">
                                                        $
                                                        {(
                                                            item.menuItem
                                                                .price *
                                                            item.quantity
                                                        ).toFixed(2)}
                                                    </td>
                                                    <td className="py-4 text-center">
                                                        <RemoveButton
                                                            orderId={order.id}
                                                            itemId={
                                                                item.menuItem.id
                                                            }
                                                        />
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    <p className="text-lg font-bold text-green-600 mt-2">
                                        ${total.toFixed(2)}
                                    </p>
                                </div>
                                {total !== 0 && (
                                    <Link
                                        href={`/checkout/${order.id}`}
                                        className="block w-full mt-4 bg-indigo-600 text-white text-center py-2 rounded hover:bg-indigo-700 font-medium"
                                    >
                                        Manage & Pay
                                    </Link>
                                )}
                            </div>
                        </div>
                    );
                })}

                {activeTables.length === 0 && (
                    <div className="col-span-full text-center py-20 text-gray-400">
                        No active tables. Waiters are waiting for customers!
                    </div>
                )}
            </div>
        </div>
    );
}
