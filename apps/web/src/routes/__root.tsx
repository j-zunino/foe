import { MainSidebar } from "@/components/MainSidebar.tsx";
import { projectQueries } from "@/features/projects/query.ts";
import type { QueryClient } from "@tanstack/react-query";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { ReactQueryDevtoolsPanel } from "@tanstack/react-query-devtools";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";

export interface RouterContext {
    queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterContext>()({
    loader: async ({ context }) => {
        await context.queryClient.query({
            ...projectQueries.list(),
            staleTime: "static",
        });
    },
    component: RootComponent,
});

function RootComponent() {
    return (
        <>
            <div className="flex">
                <MainSidebar />
                <Outlet />
            </div>
            <TanStackDevtools
                plugins={[
                    {
                        name: "TanStack Query",
                        render: <ReactQueryDevtoolsPanel />,
                    },
                    {
                        name: "TanStack Router",
                        render: <TanStackRouterDevtoolsPanel />,
                    },
                ]}
            />
        </>
    );
}
