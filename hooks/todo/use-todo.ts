import { useQuery } from "@tanstack/react-query";
import { getTodos } from "../../api/todo";

export function useTodo() {
  return useQuery({
    queryKey: ["todo"],
    queryFn: () => getTodos(),
  });
}