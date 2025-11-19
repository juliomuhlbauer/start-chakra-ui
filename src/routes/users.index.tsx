import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/users/")({
  component: UsersIndexComponent,
});

function UsersIndexComponent() {
  return (
    <div>
      Select a user or <a href="/api/users">view as JSON</a>
    </div>
  );
}
