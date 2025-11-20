import { auth } from "@/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import TableCheckoutForm from "@/component/Check-Out-Form/CheckoutForm";
import Link from "next/link";
import CancelButton from "@/component/Cancel-Button/cancel-button";

interface PageProps {
    params: {
        orderId: string;
    };
}

export default async function CheckoutPage({ params }: PageProps) {
    const session = await auth();
    if (!session) redirect("/login");
    const { orderId } = await params;

    // 1. Fetch the Order Details
    const order = await db.order.findUnique({
        where: { id: orderId },
        include: {
            items: { include: { menuItem: true } },
            restaurant: true,
            user: true,
        },
    });

    if (!order) return redirect("/dashboard");

    // 2. Security Check: If Manager, ensure it's THEIR country
    if (
        session.user.role === "MANAGER" &&
        session.user.country !== order.restaurant.country
    ) {
        return (
            <div className="p-10 text-red-600 font-bold">
                ⛔ You cannot manage tables in other countries.
            </div>
        );
    }

    // 3. Calculate Totals
    const subtotal = order.items.reduce(
        (acc, item) => acc + item.menuItem.price * item.quantity,
        0
    );
    const tax = subtotal * 0.05;
    const total = subtotal + tax;

    return (
        <div className="min-h-screen bg-gray-100 py-10 px-4">
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 bg-white rounded-xl shadow-sm overflow-hidden">
                    <div className="bg-indigo-600 p-6 text-white flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-bold">
                                Table {order.tableNo}
                            </h1>
                            <p className="text-indigo-100 text-sm">
                                Handled by: {order.user.name}
                            </p>
                        </div>
                        <div className="text-right">
                            <div className="text-xs uppercase opacity-75">
                                Order ID
                            </div>
                            <div className="font-mono font-bold">
                                #{order.id.slice(-6)}
                            </div>
                        </div>
                    </div>

                    <div className="p-6">
                        <table className="w-full text-left text-sm">
                            <thead className="text-gray-500 border-b">
                                <tr>
                                    <th className="pb-3 font-medium">Item</th>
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
                                    <tr key={item.id} className="group">
                                        <td className="py-4 font-medium text-gray-900">
                                            {item.menuItem.name}
                                        </td>
                                        <td className="py-4 text-center text-gray-500">
                                            x{item.quantity}
                                        </td>
                                        <td className="py-4 text-right text-gray-500">
                                            ${item.menuItem.price.toFixed(2)}
                                        </td>
                                        <td className="py-4 text-right font-bold text-gray-900">
                                            $
                                            {(
                                                item.menuItem.price *
                                                item.quantity
                                            ).toFixed(2)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {order.items.length === 0 && (
                            <p className="text-center py-10 text-gray-400 italic">
                                No items in this order.
                            </p>
                        )}
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Summary Card */}
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h2 className="text-lg font-bold text-gray-800 mb-4">
                            Order Summary
                        </h2>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax (5%)</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>
                            <div className="border-t pt-3 mt-3 flex justify-between text-xl font-bold text-gray-900">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Payment Form Component */}
                    <TableCheckoutForm
                        orderId={order.id}
                        userRole={session.user.role}
                    />
                    <CancelButton
                        orderId={orderId}
                        userRole={session.user.role}
                    />

                    <Link
                        href="/dashboard"
                        className="block text-center text-sm text-gray-500 hover:text-gray-900"
                    >
                        ← Back to Dashboard
                    </Link>
                </div>
            </div>
        </div>
    );
}
