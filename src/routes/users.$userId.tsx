import { createFileRoute } from "@tanstack/react-router";
import { NotFound } from "src/components/NotFound";
import { UserErrorComponent } from "src/components/UserError";
import type { User } from "../utils/users";
import { Stack, Heading, Text, Link as CLink } from "@chakra-ui/react";

export const Route = createFileRoute("/users/$userId")({
  loader: async ({ params: { userId } }) => {
    try {
      const res = await fetch("/api/users/" + userId);
      if (!res.ok) {
        throw new Error("Unexpected status code");
      }

      const data = await res.json();
      return data as User;
    } catch {
      throw new Error("Failed to fetch user");
    }
  },
  errorComponent: UserErrorComponent,
  component: UserComponent,
  notFoundComponent: () => <NotFound>User not found</NotFound>,
});

function UserComponent() {
  const user = Route.useLoaderData();

  return (
    <Stack gap="2">
      <Heading as="h4" size="lg" fontWeight="bold" textDecoration="underline">
        {user.name}
      </Heading>

      <Text fontSize="sm">{user.email}</Text>

      <a
        href={`/api/users/${user.id}`}
        // color="blue.800"
        // textDecoration="underline"
        // _hover={{ color: 'blue.600' }}
      >
        View as JSON
      </a>
    </Stack>
  );
}
