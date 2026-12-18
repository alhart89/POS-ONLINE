// Project Outreach public configuration (safe for browser/GitHub Pages).
// Replace with your cloud project details once provisioned; never store secret keys here.
window.OUTREACH_CONFIG = {
  provider: "supabase", // or "firebase"
  supabaseUrl: "",
  supabaseAnonKey: "",
  tables: {
    menuItems: "menu_items",
    orderRequests: "order_requests",
    orders: "orders"
  }
};
