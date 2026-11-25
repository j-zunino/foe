import { agentQueries } from "@/features/agents/query.ts";
import { useQuery } from "@tanstack/react-query";

export function App() {
    const agentsQuery = useQuery(agentQueries.list());

    return (
        <div className="flex max-w-md min-w-0 flex-col gap-6 text-sm leading-loose">
            <section className="flex flex-col gap-3">
                <h1 className="text-base font-medium">Projects</h1>
            </section>

            <section className="flex flex-col gap-3">
                <h2 className="text-base font-medium">Agents</h2>

                {agentsQuery.isPending ? <p>Loading...</p> : null}

                <ul className="flex flex-col gap-1">
                    {agentsQuery.data?.map((agent) => (
                        <li key={agent.id}>{agent.name}</li>
                    ))}
                </ul>
            </section>
        </div>
    );
}

export default App;
