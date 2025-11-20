"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { checkoutTable } from "./action";
import { PaymentMode } from "@prisma/client"; // Ensure you import the Enum or define type manually

export default function TableCheckoutForm({
    orderId,
    userRole,
}: {
    orderId: string;
    userRole: string;
}) {
    const [mode, setMode] = useState<PaymentMode>("CASH");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    // Disable if user is a Member (Waiters can view, but not checkout)
    const isMember = userRole === "MEMBER";

    const handlePay = async () => {
        if (!confirm(`Confirm payment of this order via ${mode}?`)) return;

        setLoading(true);
        const res = await checkoutTable(orderId, mode);

        if (res.error) {
            alert(res.error);
            setLoading(false);
        } else {
            router.push("/dashboard");
            router.refresh();
        }
    };

    return (
        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-4">Payment Method</h3>

            <div className="grid grid-cols-3 gap-3 mb-6">
                {["CASH", "UPI", "CARD"].map((m) => (
                    <button
                        key={m}
                        onClick={() => setMode(m as PaymentMode)}
                        disabled={isMember}
                        className={`py-2 px-4 rounded-lg text-sm font-semibold border transition-all ${
                            mode === m
                                ? "bg-indigo-600 text-white border-indigo-600 shadow-md"
                                : "bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
                        }`}
                    >
                        {m}
                    </button>
                ))}
            </div>

            <button
                onClick={handlePay}
                disabled={loading || isMember}
                className={`w-full py-4 rounded-lg font-bold text-lg shadow-lg transition-all ${
                    isMember
                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                        : "bg-green-600 text-white hover:bg-green-700 hover:scale-[1.02]"
                }`}
            >
                {loading
                    ? "Processing..."
                    : isMember
                    ? "Payment Disabled (Member)"
                    : `Collect Payment (${mode})`}
            </button>

            {isMember && (
                <p className="text-xs text-center text-red-500 mt-3">
                    Members cannot collect payment. Please call a Manager.
                </p>
            )}
        </div>
    );
}
