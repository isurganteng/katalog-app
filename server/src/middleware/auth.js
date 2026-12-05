import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "pasarkita-dev-secret-change-me";
const EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

export function signToken(user) {
  return jwt.sign(
    {
      sub: user.id_user,
      role: user.role,
      id_pedagang: user.id_pedagang,
      username: user.username,
    },
    SECRET,
    { expiresIn: EXPIRES_IN },
  );
}

export function authRequired(req, res, next) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Token login tidak ditemukan" });
  }

  try {
    req.auth = jwt.verify(token, SECRET);
    return next();
  } catch {
    return res
      .status(401)
      .json({ message: "Sesi login tidak valid atau sudah kedaluwarsa" });
  }
}

export function roleRequired(...roles) {
  return (req, res, next) => {
    if (!req.auth || !roles.includes(req.auth.role)) {
      return res.status(403).json({ message: "Akses ditolak" });
    }
    return next();
  };
}
