import {
  ErrorComponent,
  Link,
  rootRouteId,
  useMatch,
  useRouter,
} from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { Flex, Box, Button } from "@chakra-ui/react";

export function DefaultCatchBoundary({ error }: ErrorComponentProps) {
  const router = useRouter();
  const isRoot = useMatch({
    strict: false,
    select: (state) => state.id === rootRouteId,
  });

  console.error("DefaultCatchBoundary Error:", error);

  return (
    <Flex
      minW="0"
      flex="1"
      p="4"
      direction="column"
      align="center"
      justify="center"
      gap="6"
    >
      <ErrorComponent error={error} />

      <Flex gap="2" align="center" wrap="wrap">
        <Button
          onClick={() => router.invalidate()}
          px="2"
          py="1"
          bg="gray.600"
          _dark={{ bg: "gray.700" }}
          borderRadius="sm"
          color="white"
          textTransform="uppercase"
          fontWeight="extrabold"
          height="auto"
          minH="unset"
        >
          Try Again
        </Button>

        {isRoot ? (
          <Link
            to="/"
            // className="px-2 py-1 bg-gray-600 dark:bg-gray-700 rounded-sm text-white uppercase font-extrabold"
          >
            Home
          </Link>
        ) : (
          <Link
            to="/"
            // className="px-2 py-1 bg-gray-600 dark:bg-gray-700 rounded-sm text-white uppercase font-extrabold"
            onClick={(e) => {
              e.preventDefault();
              window.history.back();
            }}
          >
            Go Back
          </Link>
        )}
      </Flex>
    </Flex>
  );
}
