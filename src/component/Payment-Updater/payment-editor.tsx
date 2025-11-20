"use client";

import { updatePaymentMode } from "./action";
import { useState } from "react";
import { useRouter } from "next/navigation";

// Match your Prisma Enum
type PaymentMode = "CASH" | "UPI" | "CARD";

interface Props {
    orderId: string;
    currentMode: PaymentMode | null;
}

export default function PaymentEditor({ orderId, currentMode }: Props) {
    const [isEditing, setIsEditing] = useState(false);
    const [mode, setMode] = useState<PaymentMode>(currentMode || "CASH");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleSave = async () => {
        if (mode === currentMode) {
            setIsEditing(false);
            return;
        }
        console.log(currentMode);

        if (!confirm("Are you sure you want to modify this payment record?"))
            return;

        setIsLoading(true);
        const res = await updatePaymentMode(orderId, mode);
        setIsLoading(false);

        if (res.error) {
            alert(res.error);
        } else {
            setIsEditing(false);
            router.refresh();
        }
    };

    if (isEditing) {
        return (
            <div className="flex items-center gap-1">
                <select
                    value={mode}
                    onChange={(e) => setMode(e.target.value as PaymentMode)}
                    className="text-xs border rounded p-1"
                    disabled={isLoading}
                >
                    <option value="CASH">CASH</option>
                    <option value="UPI">UPI</option>
                    <option value="CARD">CARD</option>
                </select>
                <button
                    onClick={handleSave}
                    disabled={isLoading}
                    className="text-xs bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
                >
                    ✓
                </button>
                <button
                    onClick={() => setIsEditing(false)}
                    className="text-xs bg-gray-300 text-black px-2 py-1 rounded hover:bg-gray-400"
                >
                    ✕
                </button>
            </div>
        );
    }

    return (
        <div className="flex items-center gap-2 group">
            <span className="font-medium text-center text-gray-700">
                {currentMode || "-"}
            </span>
            {currentMode !== null ? (
                <button
                    onClick={() => setIsEditing(true)}
                    className="opacity-0 group-hover:opacity-100 text-indigo-600 text-xs hover:underline"
                >
                    Edit
                </button>
            ) : null}
        </div>
    );
}
