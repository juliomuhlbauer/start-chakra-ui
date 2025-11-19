import { Link, createFileRoute } from "@tanstack/react-router";
import { fetchPost } from "../utils/posts";
import { PostErrorComponent } from "~/components/PostError";
import { Box, Stack, Heading, Text } from "@chakra-ui/react";

export const Route = createFileRoute("/posts_/$postId/deep")({
  loader: async ({ params: { postId } }) =>
    fetchPost({
      data: postId,
    }),
  errorComponent: PostErrorComponent,
  component: PostDeepComponent,
});

function PostDeepComponent() {
  const post = Route.useLoaderData();

  return (
    <Box p="2">
      <Stack gap="2">
        <Link
          to="/posts"
          // display="block"
          // py="1"
          // color="blue.800"
          // _hover={{ color: "blue.600" }}
        >
          ← All Posts
        </Link>

        <Heading as="h4" size="lg" fontWeight="bold" textDecoration="underline">
          {post.title}
        </Heading>

        <Text fontSize="sm">{post.body}</Text>
      </Stack>
    </Box>
  );
}
