
import { useQuery } from "@tanstack/react-query";
import { getAllUsers } from "../api/users";

// Fetch all users
export const useGetAllUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: getAllUsers,
    staleTime: 1000 * 60 * 5, // optional: 5 minutes
    keepPreviousData: true,
  });
};
