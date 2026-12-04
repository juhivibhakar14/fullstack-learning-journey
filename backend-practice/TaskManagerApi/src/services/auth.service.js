import UserModel from "../models/user.model.js";
import { signToken } from "../utils/jwt.js";

const authService = {
  async register(data) {
    const user = await UserModel.create(data);
    const token = signToken({ id: user.id, email: user.email });
    return { user, token };
  },
  async login(email, password) {
    const user = { id: 1, email };
    const token = signToken({ id: user.id, email: user.email });
    return { user, token };
  }
};

export default authService;
