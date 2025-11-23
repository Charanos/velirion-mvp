import { NextResponse } from "next/server";
import connectDB from "@/lib/db/mongodb";
import User from "@/lib/db/models/User";

function isValidEmail(email: string) {
    return /.+@.+\..+/.test(email);
}

export async function POST(req: Request) {
    try {
        const { email, walletAddress } = await req.json();

        if (!email || typeof email !== "string" || !isValidEmail(email)) {
            return NextResponse.json({ error: "Valid email required" }, { status: 400 });
        }

        await connectDB();

        await User.findOneAndUpdate(
            { email: email.toLowerCase().trim() },
            {
                $setOnInsert: {
                    email: email.toLowerCase().trim(),
                    walletAddress: walletAddress || null,
                    createdAt: new Date(),
                },
            },
            { upsert: true, new: true }
        );

        const res = NextResponse.json({ ok: true });
        res.cookies.set("velirion_access", "1", {
            httpOnly: true,
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 365, // 1 year
        });
        return res;
    } catch (e: any) {
        return NextResponse.json({ error: e.message ?? "Server error" }, { status: 500 });
    }
}
