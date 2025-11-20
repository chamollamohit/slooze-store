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
                    <svg
                        width="20px"
                        height="20px"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <g>
                            <path fill="none" d="M0 0h24v24H0z" />
                            <path d="M15.728 9.686l-1.414-1.414L5 17.586V19h1.414l9.314-9.314zm1.414-1.414l1.414-1.414-1.414-1.414-1.414 1.414 1.414 1.414zM7.242 21H3v-4.243L16.435 3.322a1 1 0 0 1 1.414 0l2.829 2.829a1 1 0 0 1 0 1.414L7.243 21z" />
                        </g>
                    </svg>
                </button>
            ) : null}
        </div>
    );
}
