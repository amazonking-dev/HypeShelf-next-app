import { auth, currentUser } from "@clerk/nextjs/server";

/**
 * Get the current user's role from Clerk metadata
 * @returns 'admin' | 'user' | null
 */
export async function getUserRole(): Promise<"admin" | "user" | null> {
  const { userId } = await auth();
  
  if (!userId) {
    return null;
  }

  const user = await currentUser();
  
  if (!user) {
    return null;
  }

  // Get role from public metadata (set in Clerk dashboard)
  const role = user.publicMetadata?.role as string | undefined;
  
  if (role === "admin") {
    return "admin";
  }
  
  // Default to 'user' if no role is set
  return "user";
}

/**
 * Check if the current user is an admin
 */
export async function isAdmin(): Promise<boolean> {
  const role = await getUserRole();
  return role === "admin";
}

/**
 * Get the current user's ID
 */
export async function getCurrentUserId(): Promise<string | null> {
  const { userId } = await auth();
  return userId;
}
