const UserModel = {
  async findByEmail(email) {
    return null;
  },
  async create(userData) {
    return { id: 1, ...userData };
  }
};

module.exports = UserModel;
