import { type RouteConfig, index } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("routes/about.tsx", {
        path: "about",
        element: <About />,
    }),
] satisfies RouteConfig;
