import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/loadData.tsx"),
  route("add", "routes/addWorker.tsx"),
  route("edit/:id", "routes/editWorker.tsx"),
] satisfies RouteConfig;
