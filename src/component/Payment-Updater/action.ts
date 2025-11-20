"use server";

import { auth } from "@/auth";
import { db } from "@/lib/db";
import { PaymentMode } from "@prisma/client";
import { revalidatePath } from "next/cache";

export async function updatePaymentMode(orderId: string, newMode: PaymentMode) {
    const session = await auth();

    // 1. STRICT SECURITY: Only Admins can touch history
    if (!session || session.user.role !== "ADMIN") {
        return {
            error: "Unauthorized: Only Admins can modify payment records.",
        };
    }

    try {
        await db.order.update({
            where: { id: orderId },
            data: { paymentMode: newMode },
        });

        revalidatePath("/admin/history");
        return { success: true };
    } catch (error) {
        return { error: "Failed to update payment mode" };
    }
}
