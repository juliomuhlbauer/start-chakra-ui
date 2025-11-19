import { Link } from "@tanstack/react-router";
import { Box, Text, Flex, Button } from "@chakra-ui/react";

export function NotFound({ children }: { children?: any }) {
  return (
    <Box p="2" display="grid" gap="2">
      <Text color="gray.600" _dark={{ color: "gray.400" }}>
        {children || <p>The page you are looking for does not exist.</p>}
      </Text>

      <Flex align="center" gap="2" wrap="wrap">
        <Button
          onClick={() => window.history.back()}
          bg="emerald.500"
          color="white"
          px="2"
          py="1"
          borderRadius="sm"
          textTransform="uppercase"
          fontWeight="black"
          fontSize="sm"
          height="auto"
          minH="unset"
          _hover={{ bg: "emerald.600" }}
        >
          Go back
        </Button>

        <Link
          to="/"
          // className="bg-cyan-600 text-white px-2 py-1 rounded-sm uppercase font-black text-sm"
        >
          Start Over
        </Link>
      </Flex>
    </Box>
  );
}
