/**
 * User role type
 */
export type UserRole = "admin" | "user";

/**
 * User type from Clerk
 */
export type User = {
  id: string;
  firstName?: string | null;
  lastName?: string | null;
  imageUrl?: string | null;
  emailAddresses: Array<{
    emailAddress: string;
  }>;
  publicMetadata?: {
    role?: UserRole;
  };
};
