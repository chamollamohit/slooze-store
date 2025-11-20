"use server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { PaymentMode } from "@prisma/client";
import { revalidatePath } from "next/cache";

export async function checkoutTable(orderId: string, mode: PaymentMode) {
    const session = await auth();
    if (!session) return { error: "Unauthorized" };

    // 1. STRICT RBAC: Only Managers/Admins can collect payment
    if (session.user.role === "MEMBER") {
        return { error: "Permission Denied: Members cannot collect payment." };
    }

    try {
        // 2. Find the order to ensure it exists and is PENDING
        const order = await db.order.findUnique({
            where: { id: orderId },
            include: { items: { include: { menuItem: true } } },
        });

        if (!order) return { error: "Order not found" };
        if (order.status !== "PENDING")
            return { error: "Order is already completed or cancelled" };

        // 3. Calculate Final Total
        const totalAmount = order.items.reduce((sum, item) => {
            return sum + item.menuItem.price * item.quantity;
        }, 0);

        // 4. Finalize
        await db.order.update({
            where: { id: orderId },
            data: {
                status: "COMPLETED",
                totalAmount,
                paymentMode: mode,
            },
        });

        revalidatePath("/dashboard");
        return { success: true };
    } catch (error) {
        return { error: "Payment failed" };
    }
}
