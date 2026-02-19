import jwt from "jsonwebtoken";
export const generateAccessToken = (userId) => {
return jwt.sign({ id: userId }, process.env.ACCESS_JWT_SECRET, { expiresIn: "1m" });
};

export const generateRefreshToken = (userId) => {
return jwt.sign({ id: userId }, process.env.REFERESH_JWT_SECRET, { expiresIn: "7d" });
};