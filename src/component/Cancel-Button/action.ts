"use server";
import { auth } from "@/auth";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function cancelOrder(orderId: string) {
    const session = await auth();
    if (!session) return { error: "Unauthorized" };

    // 1. RBAC CHECK: Strict Requirement
    // "cancel order": Admin(Yes), Manager(Yes), Member(NO)
    if (session.user.role === "MEMBER") {
        return { error: "Permission Denied: Members cannot cancel orders." };
    }

    try {
        // 2. Perform the Cancellation

        await db.order.update({
            where: {
                id: orderId,
            },
            data: {
                status: "CANCELLED",
            },
        });

        // 3. Refresh UI
        revalidatePath("/dashboard");
        return { success: true, message: "Order cancelled successfully." };
    } catch (error) {
        return { error: "Failed to cancel order." };
    }
}
