import { Await, createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { Suspense, useState } from "react";
import { Box, Button, Heading, Text } from "@chakra-ui/react";

const personServerFn = createServerFn({ method: "GET" })
  .inputValidator((d: string) => d)
  .handler(({ data: name }) => {
    return { name, randomNumber: Math.floor(Math.random() * 100) };
  });

const slowServerFn = createServerFn({ method: "GET" })
  .inputValidator((d: string) => d)
  .handler(async ({ data: name }) => {
    await new Promise((r) => setTimeout(r, 1000));
    return { name, randomNumber: Math.floor(Math.random() * 100) };
  });

export const Route = createFileRoute("/deferred")({
  loader: async () => {
    return {
      deferredStuff: new Promise<string>((r) =>
        setTimeout(() => r("Hello deferred!"), 2000)
      ),
      deferredPerson: slowServerFn({ data: "Tanner Linsley" }),
      person: await personServerFn({ data: "John Doe" }),
    };
  },
  component: Deferred,
});

function Deferred() {
  const [count, setCount] = useState(0);
  const { deferredStuff, deferredPerson, person } = Route.useLoaderData();

  return (
    <Box p="2">
      <Box data-testid="regular-person">
        {person.name} - {person.randomNumber}
      </Box>

      <Suspense fallback={<Text>Loading person...</Text>}>
        <Await
          promise={deferredPerson}
          children={(data) => (
            <Box data-testid="deferred-person">
              {data.name} - {data.randomNumber}
            </Box>
          )}
        />
      </Suspense>

      <Suspense fallback={<Text>Loading stuff...</Text>}>
        <Await
          promise={deferredStuff}
          children={(data) => (
            <Heading as="h3" size="md" data-testid="deferred-stuff">
              {data}
            </Heading>
          )}
        />
      </Suspense>

      <Box>Count: {count}</Box>

      <Box>
        <Button onClick={() => setCount(count + 1)}>Increment</Button>
      </Box>
    </Box>
  );
}
