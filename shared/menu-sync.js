// Shared menu fetcher & listener for Project Outreach.
// Filters to is_available === true when customerMode is true.
export async function loadMenuItems({ customerMode = false } = {}) {
  const cfg = window.OUTREACH_CONFIG || {};
  const table = (cfg.tables && cfg.tables.menuItems) || "menu_items";

  // Placeholder until Supabase/Firebase SDK wiring is added.
  if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) {
    return [];
  }

  const params = new URLSearchParams({ select: "*", order: "name.asc" });
  if (customerMode) {
    params.set("is_available", "eq.true");
  }

  const res = await fetch(`${cfg.supabaseUrl}/rest/v1/${table}?${params}`, {
    headers: {
      apikey: cfg.supabaseAnonKey,
      Authorization: `Bearer ${cfg.supabaseAnonKey}`,
    },
  });

  if (!res.ok) {
    throw new Error(`Failed to load ${table}: ${res.status}`);
  }

  return res.json();
}

export async function setMenuItemAvailability(id, isAvailable) {
  const cfg = window.OUTREACH_CONFIG || {};
  const table = (cfg.tables && cfg.tables.menuItems) || "menu_items";

  if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) {
    throw new Error("Missing Supabase configuration.");
  }

  const res = await fetch(
    `${cfg.supabaseUrl}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      headers: {
        apikey: cfg.supabaseAnonKey,
        Authorization: `Bearer ${cfg.supabaseAnonKey}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify({ is_available: Boolean(isAvailable) }),
    }
  );

  if (!res.ok) {
    throw new Error(`Failed to update ${table}: ${res.status}`);
  }

  return res.json();
}
