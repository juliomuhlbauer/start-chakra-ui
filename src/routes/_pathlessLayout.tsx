import { Outlet, createFileRoute } from "@tanstack/react-router";
import { Box, Separator } from "@chakra-ui/react";

export const Route = createFileRoute("/_pathlessLayout")({
  component: LayoutComponent,
});

function LayoutComponent() {
  return (
    <Box p="2">
      <Separator mb="2" />
      <Box>
        <Outlet />
      </Box>
    </Box>
  );
}
