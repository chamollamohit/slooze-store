import { auth } from "@/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import PaymentEditor from "../../component/Payment-Updater/payment-editor";
import Link from "next/link";
export default async function HistoryPage() {
    const session = await auth();
    // STRICTLY ADMIN ONLY
    if (session?.user.role !== "ADMIN") redirect("/");

    const history = await db.order.findMany({
        where: { status: { in: ["COMPLETED", "CANCELLED"] } }, // Only finished orders
        include: { restaurant: true, user: true },
        orderBy: { createdAt: "desc" },
    });

    return (
        <div className="p-8 bg-white min-h-screen">
            <h1 className="text-2xl font-bold mb-6">Global Order History</h1>
            <Link href={"/"}>← Back to Menu</Link>

            <div className="overflow-x-auto">
                <table className="min-w-full border text-sm text-center">
                    <thead className="bg-gray-50 text-gray-700">
                        <tr>
                            <th className="p-3 border">ID</th>
                            <th className="p-3 border">Date</th>
                            <th className="p-3 border">Restaurant</th>
                            <th className="p-3 border">Table</th>
                            <th className="p-3 border">Waiter</th>
                            <th className="p-3 border">Amount</th>
                            <th className="p-3 border">Method</th>
                            <th className="p-3 border">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {history.map((order) => (
                            <tr
                                key={order.id}
                                className="border-b hover:bg-gray-50"
                            >
                                <td className="p-3 font-mono text-xs">
                                    {order.id.slice(-6)}
                                </td>
                                <td className="p-3">
                                    {order.createdAt.toLocaleDateString()}
                                </td>
                                <td className="p-3">
                                    {order.restaurant.name}
                                    <span className="text-xs ml-1 mr-0 text-gray-400">
                                        ({order.restaurant.country})
                                    </span>
                                </td>
                                <td className="p-3">T-{order.tableNo}</td>
                                <td className="p-3">{order.user.name}</td>
                                <td className="p-3 font-bold">
                                    ${order.totalAmount.toFixed(2)}
                                </td>
                                <td className="p-3">
                                    <PaymentEditor
                                        orderId={order.id}
                                        currentMode={order.paymentMode}
                                    />
                                </td>
                                <td
                                    className={`p-3 font-bold ${
                                        order.status === "CANCELLED"
                                            ? "text-red-600"
                                            : "text-green-600"
                                    }`}
                                >
                                    {order.status}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
