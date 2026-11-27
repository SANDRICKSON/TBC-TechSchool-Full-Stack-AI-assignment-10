const projects = require('../data/projects');

/**
 * 1. GET /api/projects - ყველა პროექტის მიღება
 */
const getAllProjects = (req, res, next) => {
  try {
    res.status(200).json(projects);
  } catch (error) {
    next(error);
  }
};

/**
 * 2. GET /api/projects/:id - კონკრეტული პროექტის მიღება ID-ით
 */
const getProjectById = (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id) || id <= 0) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი ID ფორმატი. ID უნდა იყოს დადებითი მთელი რიცხვი.'
      });
    }

    const project = projects.find(p => p.id === id);

    if (!project) {
      return res.status(404).json({
        status: 404,
        message: `პროექტი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    res.status(200).json(project);
  } catch (error) {
    next(error);
  }
};

/**
 * 3. POST /api/projects - ახალი პროექტის დამატება
 */
const createProject = (req, res, next) => {
  try {
    const { name, description, technologies, github, demo } = req.body;

    // ვალიდაცია: name და description სავალდებულოა
    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        status: 400,
        message: 'პროექტის დასახელება (name) სავალდებულოა და უნდა იყოს ტექსტური ტიპის.'
      });
    }

    if (!description || typeof description !== 'string' || !description.trim()) {
      return res.status(400).json({
        status: 400,
        message: 'პროექტის აღწერა (description) სავალდებულოა და უნდა იყოს ტექსტური ტიპის.'
      });
    }

    // technologies ვალიდაცია (თუ გადმოცემულია, უნდა იყოს მასივი ან სტრინგი)
    let techArray = [];
    if (technologies !== undefined) {
      if (Array.isArray(technologies)) {
        techArray = technologies.map(t => String(t).trim()).filter(Boolean);
      } else if (typeof technologies === 'string' && technologies.trim()) {
        techArray = [technologies.trim()];
      } else {
        return res.status(400).json({
          status: 400,
          message: 'ტექნოლოგიები (technologies) უნდა იყოს მასივი (Array) ან ტექსტი.'
        });
      }
    }

    // ახალი ID-ის გენერირება
    const newId = projects.length > 0 ? Math.max(...projects.map(p => p.id)) + 1 : 1;

    const newProject = {
      id: newId,
      name: name.trim(),
      description: description.trim(),
      technologies: techArray,
      github: github ? String(github).trim() : null,
      demo: demo ? String(demo).trim() : null
    };

    projects.push(newProject);

    res.status(201).json(newProject);
  } catch (error) {
    next(error);
  }
};

/**
 * 4. PUT /api/projects/:id - არსებული პროექტის სრული განახლება
 */
const updateProject = (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id) || id <= 0) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი ID ფორმატი. ID უნდა იყოს დადებითი მთელი რიცხვი.'
      });
    }

    const index = projects.findIndex(p => p.id === id);

    if (index === -1) {
      return res.status(404).json({
        status: 404,
        message: `პროექტი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    const { name, description, technologies, github, demo } = req.body;

    // PUT მეთოდისთვის სავალდებულოა ძირითადი ველები
    if (!name || typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        status: 400,
        message: 'პროექტის დასახელება (name) სავალდებულოა და უნდა იყოს ტექსტური ტიპის.'
      });
    }

    if (!description || typeof description !== 'string' || !description.trim()) {
      return res.status(400).json({
        status: 400,
        message: 'პროექტის აღწერა (description) სავალდებულოა და უნდა იყოს ტექსტური ტიპის.'
      });
    }

    let techArray = [];
    if (technologies !== undefined) {
      if (Array.isArray(technologies)) {
        techArray = technologies.map(t => String(t).trim()).filter(Boolean);
      } else if (typeof technologies === 'string' && technologies.trim()) {
        techArray = [technologies.trim()];
      } else {
        return res.status(400).json({
          status: 400,
          message: 'ტექნოლოგიები (technologies) უნდა იყოს მასივი (Array) ან ტექსტი.'
        });
      }
    }

    projects[index] = {
      id: id,
      name: name.trim(),
      description: description.trim(),
      technologies: techArray,
      github: github ? String(github).trim() : null,
      demo: demo ? String(demo).trim() : null
    };

    res.status(200).json(projects[index]);
  } catch (error) {
    next(error);
  }
};

/**
 * 5. PATCH /api/projects/:id - არსებული პროექტის ნაწილობრივი განახლება
 */
const patchProject = (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id) || id <= 0) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი ID ფორმატი. ID უნდა იყოს დადებითი მთელი რიცხვი.'
      });
    }

    const index = projects.findIndex(p => p.id === id);

    if (index === -1) {
      return res.status(404).json({
        status: 404,
        message: `პროექტი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    const { name, description, technologies, github, demo } = req.body;

    if (
      name === undefined &&
      description === undefined &&
      technologies === undefined &&
      github === undefined &&
      demo === undefined
    ) {
      return res.status(400).json({
        status: 400,
        message: 'განახლებისთვის გთხოვთ მიუთითოთ მინიმუმ ერთი ველი (name, description, technologies, github, demo).'
      });
    }

    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({
          status: 400,
          message: 'პროექტის დასახელება (name) უნდა იყოს არაცარიელი ტექსტი.'
        });
      }
      projects[index].name = name.trim();
    }

    if (description !== undefined) {
      if (typeof description !== 'string' || !description.trim()) {
        return res.status(400).json({
          status: 400,
          message: 'პროექტის აღწერა (description) უნდა იყოს არაცარიელი ტექსტი.'
        });
      }
      projects[index].description = description.trim();
    }

    if (technologies !== undefined) {
      if (Array.isArray(technologies)) {
        projects[index].technologies = technologies.map(t => String(t).trim()).filter(Boolean);
      } else if (typeof technologies === 'string' && technologies.trim()) {
        projects[index].technologies = [technologies.trim()];
      } else {
        return res.status(400).json({
          status: 400,
          message: 'ტექნოლოგიები (technologies) უნდა იყოს მასივი (Array) ან ტექსტი.'
        });
      }
    }

    if (github !== undefined) {
      projects[index].github = github ? String(github).trim() : null;
    }

    if (demo !== undefined) {
      projects[index].demo = demo ? String(demo).trim() : null;
    }

    res.status(200).json(projects[index]);
  } catch (error) {
    next(error);
  }
};

/**
 * 6. DELETE /api/projects/:id - პროექტის წაშლა
 */
const deleteProject = (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (isNaN(id) || id <= 0) {
      return res.status(400).json({
        status: 400,
        message: 'არასწორი ID ფორმატი. ID უნდა იყოს დადებითი მთელი რიცხვი.'
      });
    }

    const index = projects.findIndex(p => p.id === id);

    if (index === -1) {
      return res.status(404).json({
        status: 404,
        message: `პროექტი ID-ით ${id} ვერ მოიძებნა.`
      });
    }

    const deletedProject = projects.splice(index, 1)[0];

    res.status(200).json({
      message: `პროექტი ID-ით ${id} წარმატებით წაიშალა.`,
      deletedProject: deletedProject
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProjects,
  getProjectById,
  createProject,
  updateProject,
  patchProject,
  deleteProject
};
