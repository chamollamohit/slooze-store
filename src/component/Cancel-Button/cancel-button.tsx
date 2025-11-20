"use client";

import { cancelOrder } from "./action";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface Props {
    orderId: string;
    userRole: string;
}

export default function CancelButton({ orderId, userRole }: Props) {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const isMember = userRole === "MEMBER";

    const handleCancel = async () => {
        if (!confirm("Are you sure you want to cancel this order?")) return;

        setLoading(true);
        const res = await cancelOrder(orderId);

        if (res.error) {
            alert(res.error);
        } else {
            router.push("/dashboard");
        }
        setLoading(false);
    };

    return (
        <button
            onClick={handleCancel}
            disabled={loading || isMember}
            className={`w-full px-4 py-2 rounded text-sm font-medium border transition-colors ${
                isMember
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200"
                    : "bg-white text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300"
            }`}
        >
            {loading ? "Cancelling..." : "Cancel Order"}
        </button>
    );
}
