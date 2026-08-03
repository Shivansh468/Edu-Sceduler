const authService = require('../services/auth.service');

class AuthController {
  async login(req, res) {
    try {
      const { email, password, role } = req.body;
      const result = await authService.login(email, password, role);
      res.json(result);
    } catch (error) {
      res.status(401).json({ message: error.message });
    }
  }

  async register(req, res) {
    try {
      const user = await authService.register(req.body);
      res.status(201).json({ message: 'User registered successfully', user });
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
}

module.exports = new AuthController();
