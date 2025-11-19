import { Link, Outlet, createFileRoute } from "@tanstack/react-router";
import { fetchPosts } from "../utils/posts";
import {
  Box,
  Flex,
  ListItem,
  Link as CLink,
  Separator,
  List,
} from "@chakra-ui/react";

export const Route = createFileRoute("/posts")({
  loader: async () => fetchPosts(),
  component: PostsComponent,
});

function PostsComponent() {
  const posts = Route.useLoaderData();

  return (
    <Flex p="2" gap="2">
      <List.Root pl="4">
        {[...posts, { id: "i-do-not-exist", title: "Non-existent Post" }].map(
          (post) => (
            <List.Item key={post.id} whiteSpace="nowrap">
              <Link
                to="/posts/$postId"
                params={{ postId: String(post.id) }}
                // display="block"
                // py="1"
                // color="blue.800"
                // _hover={{ color: 'blue.600' }}
                // activeProps={{
                //   style: { color: 'black', fontWeight: 'bold' },
                // }}
              >
                <Box>{post.title.substring(0, 20)}</Box>
              </Link>
            </List.Item>
          )
        )}
      </List.Root>

      <Separator orientation="vertical" />

      <Outlet />
    </Flex>
  );
}
