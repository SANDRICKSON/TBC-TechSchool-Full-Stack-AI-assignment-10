const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  patchUser,
  deleteUser
} = require('../controllers/userController');

// 1. GET /api/user - ყველა მომხმარებელი | 2. POST /api/user - ახალი მომხმარებელი
// ასევე PUT, PATCH, DELETE უშუალოდ /api/user-ზე (როდესაც ერთადერთი პროფილია)
router.route('/')
  .get(getAllUsers)
  .post(createUser)
  .put(updateUser)
  .patch(patchUser)
  .delete(deleteUser);

// 3. GET /api/user/:id | 4. PUT /api/user/:id | 5. PATCH /api/user/:id | 6. DELETE /api/user/:id
router.route('/:id')
  .get(getUserById)
  .put(updateUser)
  .patch(patchUser)
  .delete(deleteUser);

module.exports = router;
