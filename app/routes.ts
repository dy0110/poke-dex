import { index, type RouteConfig, route } from "@react-router/dev/routes";

export default [
	index("routes/pokemon-list.tsx"),
	route("pokemon/:id", "routes/pokemon-detail.tsx"),
	route("types", "routes/type-compatibility.tsx"),
	route("demo", "routes/demo.tsx"),
] satisfies RouteConfig;
