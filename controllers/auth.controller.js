import { loginUser } from "../services/auth.service.js";

export const login = (req, res) => {
  const { email, password } = req.body ?? {};

  if (
    typeof email !== "string" ||
    !email.trim() ||
    typeof password !== "string" ||
    !password
  ) {
    return res.status(400).json({
      message: "Se requieren email y password",
    });
  }

  const token = loginUser(email.trim(), password);

  if (!token) {
    return res.status(401).json({
      message: "Credenciales inválidas",
    });
  }

  res.json({
    tokenType: "Bearer",
    token,
    expiresIn: "1h",
  });
};