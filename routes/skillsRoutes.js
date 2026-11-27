const express = require('express');
const router = express.Router();
const {
  getAllSkills,
  getSkillById,
  createSkill,
  updateSkill,
  patchSkill,
  deleteSkill
} = require('../controllers/skillsController');

// 1. GET /api/skills - ყველა უნარი | 2. POST /api/skills - ახალი უნარი
router.route('/')
  .get(getAllSkills)
  .post(createSkill);

// 3. GET /api/skills/:id | 4. PUT /api/skills/:id | 5. PATCH /api/skills/:id | 6. DELETE /api/skills/:id
router.route('/:id')
  .get(getSkillById)
  .put(updateSkill)
  .patch(patchSkill)
  .delete(deleteSkill);

module.exports = router;
