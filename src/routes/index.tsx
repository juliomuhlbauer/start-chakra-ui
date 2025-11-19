import { createFileRoute } from "@tanstack/react-router";
import { Box, Heading } from "@chakra-ui/react";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <Box p="2">
      <Heading as="h3" size="md">
        Welcome Home!!!
      </Heading>
    </Box>
  );
}
