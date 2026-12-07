import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin-auth";

export async function GET() {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;

  if (!url || !key) {
    return NextResponse.json(
      { error: "Supabase is not configured." },
      { status: 503 }
    );
  }

  const res = await fetch(
    `${url}/rest/v1/ita_site_config?id=eq.1&select=config`,
    {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      cache: "no-store",
    }
  );

  if (!res.ok) {
    return NextResponse.json({ error: "Could not load site configuration." }, { status: 500 });
  }

  const rows = await res.json();
  const config = rows?.[0]?.config ?? {};
  const defaultOffers = [{"name":"Free Trading Book","price":"$0","description":"A free practical guide to building a structured trading process, understanding risk and avoiding common execution mistakes.","features":["Free digital book download","Market structure foundations","Risk management principles","Trading psychology essentials"],"cta":"Download the Free Book","href":"#","featured":false},{"name":"TATIOR FX Video Academy","price":"$147","description":"One-time payment for lifetime access to the complete TATIOR FX video course library.","features":["Lifetime access to Academy courses","Market structure & liquidity","Entries and execution framework","Risk management system","Trading psychology and journaling"],"cta":"Get Lifetime Academy Access","href":"#","featured":true},{"name":"Annual Mentorship & Trading Room","price":"$497 / year","description":"A complete 12-month mentorship membership. The $147 Video Academy is included in this annual price.","features":["Everything in the $147 Video Academy","12 months of private Trading Room access","Mentorship and educational guidance","Market analysis and trade breakdowns","Live educational sessions","Community discussion and accountability"],"cta":"Join Annual Mentorship","href":"#","featured":false}];
  if (!Array.isArray(config.offers) || config.offers.length !== 3) config.offers = defaultOffers;
  else {
    config.offers = config.offers.map((offer: any, index: number) => ({
      ...offer,
      name: defaultOffers[index].name,
      description: defaultOffers[index].description,
      features: defaultOffers[index].features,
      cta: defaultOffers[index].cta,
      featured: defaultOffers[index].featured
    }));
  }

  // Present the current student-program structure in the admin editor
  // while preserving existing prices and checkout URLs.
  if (Array.isArray(config.offers) && config.offers.length >= 3) {
    config.offers = config.offers.map((offer: any, index: number) => {
      if (index === 1 && ["Base Coaching", "3-Month Mentorship"].includes(offer?.name)) {
        return {
          ...offer,
          name: "3-Month Student Program",
          description: "A structured 3-month student program for traders ready to build and develop a repeatable process.",
          features: [
            "Complete trading framework",
            "Market structure & liquidity",
            "Risk management system",
            "Trading psychology",
            "Private community",
            "3 months of student access",
          ],
          cta: "Join 3-Month Program",
          featured: false,
        };
      }

      if (index === 2 && ["Premium Coaching", "12-Month Mentorship"].includes(offer?.name)) {
        return {
          ...offer,
          name: "12-Month Student Program",
          description: "A long-term 12-month student program for traders who want extended guidance, accountability and development.",
          features: [
            "Everything in 3-Month Program",
            "Extended coaching access",
            "Trade reviews",
            "Execution feedback",
            "Advanced accountability",
          ],
          cta: "Join 12-Month Program",
          featured: false,
        };
      }

      return offer;
    });
  }

  return NextResponse.json({ config });
}

export async function PUT(req: Request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;

  if (!url || !key) {
    return NextResponse.json(
      { error: "Supabase is not configured." },
      { status: 503 }
    );
  }

  const body = await req.json();
  const config = body?.config;

  if (!config || typeof config !== "object") {
    return NextResponse.json({ error: "Invalid configuration." }, { status: 400 });
  }

  const res = await fetch(`${url}/rest/v1/ita_site_config?id=eq.1`, {
    method: "PATCH",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify({ config, updated_at: new Date().toISOString() }),
  });

  if (!res.ok) {
    const details = await res.text().catch(() => "");
    console.error("ITA site-config save failed", { status: res.status, details: details.slice(0, 2000) });
    return NextResponse.json({ error: `Supabase rejected the save (HTTP ${res.status}). Check server logs for details.` }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}