import { randomBytes, createHash } from "crypto";

export const hashRefreshToken = (token: string) => {
    return createHash("sha256")
    .update(token)
    .digest("hex")
}

export const generateRefreshToken = () => {
    // Creates a cryptographically secure random token.
  const token = randomBytes(64).toString("hex");

//   Converts the original token into a SHA-256 hash.
  const tokenHash = createHash("sha256")
    .update(token)
    .digest("hex");

  return {
    token,
    tokenHash,
  };
};