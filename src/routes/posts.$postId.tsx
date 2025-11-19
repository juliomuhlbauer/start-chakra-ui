import { Link, createFileRoute } from "@tanstack/react-router";
import { fetchPost } from "../utils/posts";
import { NotFound } from "~/components/NotFound";
import { PostErrorComponent } from "~/components/PostError";
import { Box, Stack, Heading, Text } from "@chakra-ui/react";

export const Route = createFileRoute("/posts/$postId")({
  loader: ({ params: { postId } }) => fetchPost({ data: postId }),
  errorComponent: PostErrorComponent,
  component: PostComponent,
  notFoundComponent: () => <NotFound>Post not found</NotFound>,
});

function PostComponent() {
  const post = Route.useLoaderData();

  return (
    <Stack gap="2">
      <Heading as="h4" size="lg" fontWeight="bold" textDecoration="underline">
        {post.title}
      </Heading>

      <Text fontSize="sm">{post.body}</Text>

      <Link
        to="/posts/$postId/deep"
        params={{ postId: String(post.id) }}
        // activeProps={{
        //   style: { color: 'black', fontWeight: 'bold' },
        // }}
        // display="inline-block"
        // py="1"
        // color="blue.800"
        // _hover={{ color: 'blue.600' }}
      >
        Deep View
      </Link>
    </Stack>
  );
}
