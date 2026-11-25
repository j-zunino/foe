import { Button } from "@/components/ui/button";
import { projectMutations } from "@/features/projects/mutation.ts";
import { projectQueries } from "@/features/projects/query.ts";
import { IconFolder, IconPlus, IconX } from "@tabler/icons-react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

export function MainSidebar() {
    const { data: projects } = useSuspenseQuery(projectQueries.list());
    const addProject = projectMutations.useAdd();
    const removeProject = projectMutations.useRemove();
    const [path, setPath] = useState("");

    return (
        <aside className="flex min-h-svh min-w-[16rem] flex-col gap-2 overflow-y-auto bg-sidebar p-2">
            {/* NOTE: Remove after adding the projects dialog */}
            <form
                className="flex"
                onSubmit={(event) => {
                    event.preventDefault();
                    addProject.mutate({ path });
                }}
            >
                <input
                    className="min-w-0 flex-1 border px-2"
                    value={path}
                    onChange={(event) => setPath(event.target.value)}
                    placeholder="/absolute/path"
                />
                <button type="submit" className="bg-secondary px-2">
                    +
                </button>
            </form>

            <div className="flex flex-col gap-2">
                <div className="flex flex-col">
                    {/* NOTE: Open new route to start a new chat, there we select the provider and model */}
                    <Link
                        to="/new"
                        className="flex w-full items-center gap-1 hover:underline [&>svg]:size-4"
                    >
                        <IconPlus />
                        New
                    </Link>

                    {/* NOTE: Open new route to manage projects, create, edit, etc */}
                    <span className="flex w-full items-center gap-1">
                        <Link
                            to="/"
                            className="flex w-full items-center gap-1 hover:underline [&>svg]:size-4"
                        >
                            <IconFolder />
                            Projects
                        </Link>
                        {/* NOTE: Open modal to add projects */}
                        <Button variant="ghost" size="icon">
                            <IconPlus />
                        </Button>
                    </span>
                </div>

                <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground">Chats</span>
                </div>

                <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground">
                        Projects
                    </span>
                    {projects.length === 0 ? (
                        <p>No projects yet.</p>
                    ) : (
                        <ul className="flex flex-col">
                            {projects.map((project) => (
                                <li
                                    key={project.id}
                                    className="flex items-center"
                                >
                                    <span className="w-full">
                                        {project.name}
                                    </span>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() =>
                                            removeProject.mutate(project.id)
                                        }
                                    >
                                        <IconX />
                                    </Button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </aside>
    );
}
