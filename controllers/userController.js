const users = require('../data/user');

/**
 * 1. GET /api/user (ან /api/users) - ყველა მომხმარებლის მიღება
 */
const getAllUsers = (req, res, next) => {
  try {
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

/**
 * 2. GET /api/user/:id - კონკრეტული მომხმარებლის მიღება ID-ით
 */
const getUserById = (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id) || id <= 0) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი ID ფორმატი. ID უნდა იყოს დადებითი მთელი რიცხვი.'
      });
    }

    const user = users.find(u => u.id === id);

    if (!user) {
      return res.status(404).json({
        status: 404,
        message: `მომხმარებელი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
};

/**
 * 3. POST /api/user - ახალი მომხმარებლის დამატება
 */
const createUser = (req, res, next) => {
  try {
    const { name, title, bio, location, skills, experience } = req.body;

    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        status: 400,
        message: 'მომხმარებლის სახელი (name) სავალდებულოა და უნდა იყოს ტექსტური ტიპის.'
      });
    }

    if (!title || typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({
        status: 400,
        message: 'მომხმარებლის პროფესია/სათაური (title) სავალდებულოა და უნდა იყოს ტექსტური ტიპის.'
      });
    }

    let skillsArray = [];
    if (skills !== undefined) {
      if (Array.isArray(skills)) {
        skillsArray = skills.map(s => String(s).trim()).filter(Boolean);
      } else if (typeof skills === 'string' && skills.trim()) {
        skillsArray = [skills.trim()];
      } else {
        return res.status(400).json({
          status: 400,
          message: 'უნარები (skills) უნდა იყოს მასივი (Array) ან ტექსტი.'
        });
      }
    }

    let experienceArray = [];
    if (experience !== undefined) {
      if (Array.isArray(experience)) {
        experienceArray = experience;
      } else {
        return res.status(400).json({
          status: 400,
          message: 'გამოცდილება (experience) უნდა იყოს მასივი (Array).'
        });
      }
    }

    const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;

    const newUser = {
      id: newId,
      name: name.trim(),
      title: title.trim(),
      bio: bio !== undefined ? String(bio).trim() : '',
      location: location !== undefined ? String(location).trim() : '',
      skills: skillsArray,
      experience: experienceArray
    };

    users.push(newUser);

    res.status(201).json(newUser);
  } catch (error) {
    next(error);
  }
};

/**
 * 4. PUT /api/user/:id (ან /api/user) - მომხმარებლის სრული განახლება
 */
const updateUser = (req, res, next) => {
  try {
    let id = req.params.id ? parseInt(req.params.id, 10) : (users.length === 1 ? users[0].id : NaN);

    if (isNaN(id) || id <= 0) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი ID ფორმატი. გთხოვთ მიუთითოთ ვალიდური ID მისამართში.'
      });
    }

    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
      return res.status(404).json({
        status: 404,
        message: `მომხმარებელი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    const { name, title, bio, location, skills, experience } = req.body;

    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        status: 400,
        message: 'მომხმარებლის სახელი (name) სავალდებულოა და უნდა იყოს ტექსტური ტიპის.'
      });
    }

    if (!title || typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({
        status: 400,
        message: 'მომხმარებლის პროფესია/სათაური (title) სავალდებულოა და უნდა იყოს ტექსტური ტიპის.'
      });
    }

    let skillsArray = [];
    if (skills !== undefined) {
      if (Array.isArray(skills)) {
        skillsArray = skills.map(s => String(s).trim()).filter(Boolean);
      } else if (typeof skills === 'string' && skills.trim()) {
        skillsArray = [skills.trim()];
      } else {
        return res.status(400).json({
          status: 400,
          message: 'უნარები (skills) უნდა იყოს მასივი (Array) ან ტექსტი.'
        });
      }
    }

    let experienceArray = [];
    if (experience !== undefined) {
      if (Array.isArray(experience)) {
        experienceArray = experience;
      } else {
        return res.status(400).json({
          status: 400,
          message: 'გამოცდილება (experience) უნდა იყოს მასივი (Array).'
        });
      }
    }

    users[index] = {
      id: id,
      name: name.trim(),
      title: title.trim(),
      bio: bio !== undefined ? String(bio).trim() : '',
      location: location !== undefined ? String(location).trim() : '',
      skills: skillsArray,
      experience: experienceArray
    };

    res.status(200).json(users[index]);
  } catch (error) {
    next(error);
  }
};

/**
 * 5. PATCH /api/user/:id (ან /api/user) - მომხმარებლის ნაწილობრივი განახლება
 */
const patchUser = (req, res, next) => {
  try {
    let id = req.params.id ? parseInt(req.params.id, 10) : (users.length === 1 ? users[0].id : NaN);

    if (isNaN(id) || id <= 0) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი ID ფორმატი. გთხოვთ მიუთითოთ ვალიდური ID მისამართში.'
      });
    }

    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
      return res.status(404).json({
        status: 404,
        message: `მომხმარებელი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    const { name, title, bio, location, skills, experience } = req.body;

    if (
      name === undefined &&
      title === undefined &&
      bio === undefined &&
      location === undefined &&
      skills === undefined &&
      experience === undefined
    ) {
      return res.status(400).json({
        status: 400,
        message: 'განახლებისთვის გთხოვთ მიუთითოთ მინიმუმ ერთი ველი (name, title, bio, location, skills, experience).'
      });
    }

    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({
          status: 400,
          message: 'მომხმარებლის სახელი (name) უნდა იყოს არაცარიელი ტექსტი.'
        });
      }
      users[index].name = name.trim();
    }

    if (title !== undefined) {
      if (typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({
          status: 400,
          message: 'მომხმარებლის პროფესია/სათაური (title) უნდა იყოს არაცარიელი ტექსტი.'
        });
      }
      users[index].title = title.trim();
    }

    if (bio !== undefined) {
      users[index].bio = String(bio).trim();
    }

    if (location !== undefined) {
      users[index].location = String(location).trim();
    }

    if (skills !== undefined) {
      if (Array.isArray(skills)) {
        users[index].skills = skills.map(s => String(s).trim()).filter(Boolean);
      } else if (typeof skills === 'string' && skills.trim()) {
        users[index].skills = [skills.trim()];
      } else {
        return res.status(400).json({
          status: 400,
          message: 'უნარები (skills) უნდა იყოს მასივი (Array) ან ტექსტი.'
        });
      }
    }

    if (experience !== undefined) {
      if (Array.isArray(experience)) {
        users[index].experience = experience;
      } else {
        return res.status(400).json({
          status: 400,
          message: 'გამოცდილება (experience) უნდა იყოს მასივი (Array).'
        });
      }
    }

    res.status(200).json(users[index]);
  } catch (error) {
    next(error);
  }
};

/**
 * 6. DELETE /api/user/:id (ან /api/user) - მომხმარებლის წაშლა
 */
const deleteUser = (req, res, next) => {
  try {
    let id = req.params.id ? parseInt(req.params.id, 10) : (users.length === 1 ? users[0].id : NaN);

    if (isNaN(id) || id <= 0) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი ID ფორმატი. გთხოვთ მიუთითოთ ვალიდური ID მისამართში.'
      });
    }

    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
      return res.status(404).json({
        status: 404,
        message: `მომხმარებელი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    const deletedUser = users.splice(index, 1)[0];

    res.status(200).json({
      message: `მომხმარებელი ID-ით ${id} წარმატებით წაიშალა.`,
      deletedUser: deletedUser
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  patchUser,
  deleteUser
};
