import { createFileRoute } from "@tanstack/react-router";
import { Space } from "@/components/space";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <Space />;
}
