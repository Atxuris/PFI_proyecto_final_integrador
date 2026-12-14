import jwt from "jsonwebtoken";

export const loginUser = (email, password) => {
  const credentialsAreValid =
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD;

  if (!credentialsAreValid) {
    return null;
  }

  return jwt.sign({ email }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
};