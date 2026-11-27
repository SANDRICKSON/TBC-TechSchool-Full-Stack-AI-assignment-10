const skills = require('../data/skills');

/**
 * 1. GET /api/skills - ყველა უნარის მიღება
 */
const getAllSkills = (req, res, next) => {
  try {
    res.status(200).json(skills);
  } catch (error) {
    next(error);
  }
};

/**
 * 2. GET /api/skills/:id - კონკრეტული უნარის მიღება ID-ით
 */
const getSkillById = (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id) || id <= 0) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი ID ფორმატი. ID უნდა იყოს დადებითი მთელი რიცხვი.'
      });
    }

    const skill = skills.find(s => s.id === id);

    if (!skill) {
      return res.status(404).json({
        status: 404,
        message: `უნარი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    res.status(200).json(skill);
  } catch (error) {
    next(error);
  }
};

/**
 * 3. POST /api/skills - ახალი უნარის დამატება
 */
const createSkill = (req, res, next) => {
  try {
    const { name, category } = req.body;

    // ვალიდაცია: name და category სავალდებულოა
    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        status: 400,
        message: 'უნარის დასახელება (name) სავალდებულოა და უნდა იყოს ტექსტური ტიპის.'
      });
    }

    if (!category || typeof category !== 'string' || !category.trim()) {
      return res.status(400).json({
        status: 400,
        message: 'უნარის კატეგორია (category) სავალდებულოა და უნდა იყოს ტექსტური ტიპის (მაგალითად: Frontend, Backend, Tools).'
      });
    }

    // ახალი ID-ის გენერირება
    const newId = skills.length > 0 ? Math.max(...skills.map(s => s.id)) + 1 : 1;

    const newSkill = {
      id: newId,
      name: name.trim(),
      category: category.trim()
    };

    skills.push(newSkill);

    res.status(201).json(newSkill);
  } catch (error) {
    next(error);
  }
};

/**
 * 4. PUT /api/skills/:id - არსებული უნარის სრული განახლება
 */
const updateSkill = (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id) || id <= 0) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი ID ფორმატი. ID უნდა იყოს დადებითი მთელი რიცხვი.'
      });
    }

    const index = skills.findIndex(s => s.id === id);

    if (index === -1) {
      return res.status(404).json({
        status: 404,
        message: `უნარი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    const { name, category } = req.body;

    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        status: 400,
        message: 'უნარის დასახელება (name) სავალდებულოა და უნდა იყოს ტექსტური ტიპის.'
      });
    }

    if (!category || typeof category !== 'string' || !category.trim()) {
      return res.status(400).json({
        status: 400,
        message: 'უნარის კატეგორია (category) სავალდებულოა და უნდა იყოს ტექსტური ტიპის.'
      });
    }

    skills[index] = {
      id: id,
      name: name.trim(),
      category: category.trim()
    };

    res.status(200).json(skills[index]);
  } catch (error) {
    next(error);
  }
};

/**
 * 5. PATCH /api/skills/:id - არსებული უნარის ნაწილობრივი განახლება
 */
const patchSkill = (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id) || id <= 0) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი ID ფორმატი. ID უნდა იყოს დადებითი მთელი რიცხვი.'
      });
    }

    const index = skills.findIndex(s => s.id === id);

    if (index === -1) {
      return res.status(404).json({
        status: 404,
        message: `უნარი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    const { name, category } = req.body;

    if (name === undefined && category === undefined) {
      return res.status(400).json({
        status: 400,
        message: 'განახლებისთვის გთხოვთ მიუთითოთ მინიმუმ ერთი ველი (name ან category).'
      });
    }

    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({
          status: 400,
          message: 'უნარის დასახელება (name) უნდა იყოს არაცარიელი ტექსტი.'
        });
      }
      skills[index].name = name.trim();
    }

    if (category !== undefined) {
      if (typeof category !== 'string' || !category.trim()) {
        return res.status(400).json({
          status: 400,
          message: 'უნარის კატეგორია (category) უნდა იყოს არაცარიელი ტექსტი.'
        });
      }
      skills[index].category = category.trim();
    }

    res.status(200).json(skills[index]);
  } catch (error) {
    next(error);
  }
};

/**
 * 6. DELETE /api/skills/:id - უნარის წაშლა
 */
const deleteSkill = (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id) || id <= 0) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი ID ფორმატი. ID უნდა იყოს დადებითი მთელი რიცხვი.'
      });
    }

    const index = skills.findIndex(s => s.id === id);

    if (index === -1) {
      return res.status(404).json({
        status: 404,
        message: `უნარი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    const deletedSkill = skills.splice(index, 1)[0];

    res.status(200).json({
      message: `უნარი ID-ით ${id} წარმატებით წაიშალა.`,
      deletedSkill: deletedSkill
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllSkills,
  getSkillById,
  createSkill,
  updateSkill,
  patchSkill,
  deleteSkill
};
