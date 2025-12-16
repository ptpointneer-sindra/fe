import { type RouteConfig, index, layout, prefix, route } from "@react-router/dev/routes";

export default [
  route("/", "routes/layout.tsx", [
    index("routes/index.tsx"),
    route("knowledge-base", "routes/knowledge-base/index.tsx"),
    route("knowledge-base/:id", "routes/knowledge-base/[id].tsx"),
    route("privacy-policy", "routes/privacy-policy.tsx"),
    route("faq", "routes/faq.tsx"),
    route("our-story", "routes/our-story.tsx"),
    route("our-team", "routes/our-team.tsx"),
    route("profile", "routes/dashboard/profile.tsx"),

    ...prefix("/my-ticket", [
      index("routes/my-ticket/index.tsx"),
      route(":id", "routes/my-ticket/[id].tsx"),
      route(":id/chat", "routes/my-ticket/[id]/chat.tsx"),
      route(":id/rate", "routes/my-ticket/[id]/rate.tsx"),
      route(":id/reopen", "routes/my-ticket/[id]/reopen.tsx"),
    ]),
    ...prefix("/help-desk", [
      route("create-ticket", "routes/help-desk/create-ticket.tsx"),
      route("guidebook", "routes/help-desk/guidebook.tsx"),
    ]),
  ]),
  ...prefix("/auth", [
    route("login", "routes/auth/login.tsx"),
    route("register", "routes/auth/register.tsx"),
    route("reset-password", "routes/auth/reset-password.tsx"),
    route("verify-email", "routes/auth/verify-email.tsx"),
  ]),
  route("/dashboard", "routes/dashboard/layout.tsx", [
    index("routes/dashboard/index.tsx"),
  ]),
  route("/dashboard/kepala", "routes/dashboard/kepala/layout.tsx", [
    index("routes/dashboard/kepala/index.tsx"),
    ...prefix("/dashboard/kepala/ticket-management", [
      index("routes/dashboard/kepala/ticket-management/index.tsx"),
      route(":id", "routes/dashboard/kepala/ticket-management/[id].tsx"),
    ]),
    ...prefix("/dashboard/kepala/approval", [
      index("routes/dashboard/kepala/approval/index.tsx"),
      route(":id", "routes/dashboard/kepala/approval/[id].tsx"),
    ]),
    ...prefix("/dashboard/kepala/sla-monitoring", [
      index("routes/dashboard/kepala/sla-monitoring/index.tsx"),
    ]),
    ...prefix("/dashboard/kepala/calendar", [
      index("routes/dashboard/kepala/calendar/index.tsx"),
    ]),
    ...prefix("/dashboard/kepala/knowledge-base", [
      index("routes/dashboard/kepala/knowledge-base/index.tsx"),
    ]),
  ]),
  route("/dashboard/admin-opd", "routes/dashboard/admin-opd/layout.tsx", [
    index("routes/dashboard/admin-opd/index.tsx"),
    route("reports", "routes/dashboard/admin-opd/reports.tsx"),
    route("technicians", "routes/dashboard/admin-opd/technicians.tsx"),
    route("reopen/:id", "routes/dashboard/admin-opd/reopen/[id].tsx"),
    ...prefix("/dashboard/admin-opd/ticket-management", [
      index("routes/dashboard/admin-opd/ticket-management/index.tsx"),
      route(":id", "routes/dashboard/admin-opd/ticket-management/[id].tsx"),
    ]),
    ...prefix("/dashboard/admin-opd/sla-monitoring", [
      index("routes/dashboard/admin-opd/sla-monitoring/index.tsx"),
    ]),
    ...prefix("/dashboard/admin-opd/rfc", [
      index("routes/dashboard/admin-opd/rfc/index.tsx"),
      route(":id", "routes/dashboard/admin-opd/rfc/[id].tsx"),
    ]),
    ...prefix("/dashboard/admin-opd/calendar", [
      index("routes/dashboard/admin-opd/calendar/index.tsx"),
    ]),
    ...prefix("/dashboard/admin-opd/knowledge-base", [
      index("routes/dashboard/admin-opd/knowledge-base/index.tsx"),
    ]),
    ...prefix("/dashboard/admin-opd/faq", [
      index("routes/dashboard/admin-opd/faq/index.tsx"),
    ]),
  ]),
  route("/dashboard/teknisi", "routes/dashboard/teknisi/layout.tsx", [
    index("routes/dashboard/teknisi/index.tsx"),
    route("calendar", "routes/dashboard/teknisi/calendar.tsx"),
    route(
      "sla-monitoring",
      "routes/dashboard/teknisi/sla-monitoring/index.tsx"
    ),
    route("reopen/:id", "routes/dashboard/teknisi/reopen/[id].tsx"),
    ...prefix("/dashboard/teknisi/ticket", [
      index("routes/dashboard/teknisi/ticket/index.tsx"),
      route(":id", "routes/dashboard/teknisi/ticket/[id].tsx"),
      route(":id/rfc", "routes/dashboard/teknisi/ticket/[id]/rfc.tsx"),
    ]),
    // ...prefix('/dashboard/teknisi/sla-monitoring', [
    //     index('routes/dashboard/teknisi/sla-monitoring/index.tsx'),
    // ]),
    // ...prefix('/dashboard/teknisi/rfc', [
    //     index('routes/dashboard/teknisi/rfc/index.tsx'),
    // ]),
    // ...prefix('/dashboard/teknisi/calendar', [
    //     index('routes/dashboard/teknisi/calendar/index.tsx'),
    // ]),
    // ...prefix('/dashboard/teknisi/knowledge-base', [
    //     index('routes/dashboard/teknisi/knowledge-base/index.tsx'),
    // ]),
    // ...prefix('/dashboard/teknisi/faq', [
    //     index('routes/dashboard/teknisi/faq/index.tsx'),
    // ])
  ]),
  route("/dashboard/admin-kota", "routes/dashboard/admin-kota/layout.tsx", [
    index("routes/dashboard/admin-kota/index.tsx"),
    route("opd-management", "routes/dashboard/admin-kota/opd.tsx"),
    route("calendar", "routes/dashboard/admin-kota/calendar.tsx"),
    route("report", "routes/dashboard/admin-kota/report/index.tsx"),
    ...prefix("/dashboard/admin-kota/ticket-management", [
      index("routes/dashboard/admin-kota/ticket-management/index.tsx"),
      route(":id", "routes/dashboard/admin-kota/ticket-management/[id].tsx"),
    ]),
    ...prefix("/dashboard/admin-kota/approval", [
      index("routes/dashboard/admin-kota/approval/index.tsx"),
      route(":id", "routes/dashboard/admin-kota/approval/[id].tsx"),
    ]),
    ...prefix("/dashboard/admin-kota/sla-monitoring", [
      index("routes/dashboard/admin-kota/sla-monitoring/index.tsx"),
    ]),
    // ...prefix('/dashboard/teknisi/rfc', [
    //     index('routes/dashboard/teknisi/rfc/index.tsx'),
    // ]),
    // ...prefix('/dashboard/teknisi/calendar', [
    //     index('routes/dashboard/teknisi/calendar/index.tsx'),
    // ]),
    ...prefix('/dashboard/admin-kota/knowledge', [
      index('routes/dashboard/admin-kota/knowledge/index.tsx'),
      route(":id", "routes/dashboard/admin-kota/knowledge/[id].tsx"),
    ]),
    // ...prefix('/dashboard/teknisi/faq', [
    //     index('routes/dashboard/teknisi/faq/index.tsx'),
    // ])
  ]),
  route("/sso/callback", "routes/callback.tsx"),
] satisfies RouteConfig;
