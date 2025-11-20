"use client";

import { addToCart } from "./action";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface Props {
    menuItemId: string;
    restaurantId: string;
    price: number;
}

export default function AddToCartBtn({
    menuItemId,
    restaurantId,
    price,
}: Props) {
    const [isPending, setIsPending] = useState(false);

    const [tableNo, setTableNo] = useState("1");
    const router = useRouter();

    const handleAdd = async () => {
        setIsPending(true);

        const res = await addToCart(menuItemId, restaurantId, tableNo);
        if (res?.error) alert(res.error);
        else router.refresh();
        setIsPending(false);
    };

    return (
        <div className="flex items-center gap-2 mt-2">
            <select
                value={tableNo}
                onChange={(e) => setTableNo(e.target.value)}
                className="text-xs border rounded p-1 bg-gray-50"
                onClick={(e) => e.stopPropagation()} // Prevent clicking the card
            >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <option key={n} value={String(n)}>
                        T-{n}
                    </option>
                ))}
            </select>

            <button
                onClick={handleAdd}
                disabled={isPending}
                className="text-xs bg-black text-white px-3 py-1 rounded hover:bg-gray-800"
            >
                {isPending ? "..." : "Add"}
            </button>
        </div>
    );
}
