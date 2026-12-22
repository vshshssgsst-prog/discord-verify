import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");

  if (!code) {
    return NextResponse.json({ error: "No code provided" }, { status: 400 });
  }

  // 1. Exchange code for access token
  const tokenRes = await fetch("https://discord.com", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.DISCORD_CLIENT_ID!,
      client_secret: process.env.DISCORD_CLIENT_SECRET!,
      grant_type: "authorization_code",
      code,
      redirect_uri: process.env.NEXT_PUBLIC_REDIRECT_URI!,
    }),
  });

  const tokenData = await tokenRes.json();
  if (!tokenData.access_token) {
    return NextResponse.json({ error: "Token exchange failed" }, { status: 400 });
  }

  // 2. Get the user's Discord ID
  const userRes = await fetch("https://discord.com", {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
  });
  const user = await userRes.json();

  // 3. Give the user the Verified role using your bot
  const roleRes = await fetch(
    `https://discord.com{process.env.DISCORD_GUILD_ID}/members/${user.id}/roles/${process.env.DISCORD_VERIFIED_ROLE_ID}`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bot ${process.env.DISCORD_BOT_TOKEN}`,
        "Content-Type": "application/json",
      },
    }
  );

  if (!roleRes.ok) {
    return NextResponse.json(
      { error: "Failed to assign role. Make sure your bot role is above the Verified role." },
      { status: 500 }
    );
  }

  return NextResponse.redirect(new URL("/verified", req.url));
}
