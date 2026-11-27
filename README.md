# Backend პროექტი (Express.js) - სანდრო ქათამაძე (დავალება 10)

ეს არის სრული RESTful CRUD API სერვერი შექმნილი Node.js-ისა და Express.js-ის გამოყენებით.  
პროექტში რეალიზებულია სრული CRUD (Create, Read, Update, Delete) ოპერაციები ყველა რესურსისთვის (`user`, `projects`, `skills`), დაცულია MVC არქიტექტურის პრინციპები (Routes, Controllers, Data), დამატებულია მონაცემების ვალიდაცია და შეცდომების დამუშავება შესაბამისი HTTP Status Code-ებით.

---

## 📁 პროექტის სტრუქტურა

```text
├── controllers/
│   ├── projectsController.js  # პროექტების CRUD ლოგიკა და ვალიდაცია
│   ├── skillsController.js    # უნარების CRUD ლოგიკა და ვალიდაცია
│   └── userController.js      # მომხმარებლის CRUD ლოგიკა და ვალიდაცია
├── data/
│   ├── projects.js            # პროექტების მონაცემთა საწყისი ბაზა
│   ├── skills.js              # უნარების მონაცემთა საწყისი ბაზა
│   └── user.js                # მომხმარებლის მონაცემთა საწყისი ბაზა
├── routes/
│   ├── projectsRoutes.js      # პროექტების მარშრუტები (Endpoints)
│   ├── skillsRoutes.js        # უნარების მარშრუტები (Endpoints)
│   └── userRoutes.js          # მომხმარებლის მარშრუტები (Endpoints)
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js                  # მთავარი სერვერის ფაილი
```

---

## 🚀 სერვერის გაშვება

1. დამოკიდებულებების ინსტალაცია (საჭიროების შემთხვევაში):
   ```bash
   npm install
   ```

2. სერვერის გაშვება:
   ```bash
   npm start
   ```

სერვერი გაეშვება მისამართზე: `http://localhost:3000`

---

## 📋 API Endpoints და HTTP მეთოდები

### 1. Root & სისტემური მისამართები
| მეთოდი | მისამართი | აღწერა | სტატუსი |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | API-ის მისალმება და რესურსების სია | `200 OK` |
| `*` | `/*` | არარსებული მისამართი (404) | `404 Not Found` |

---

### 2. Projects (პროექტები)
| მეთოდი | მისამართი | აღწერა | წარმატების სტატუსი |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/projects` | ყველა პროექტის სია | `200 OK` |
| `GET` | `/api/projects/:id` | კონკრეტული პროექტის მიღება ID-ით | `200 OK` |
| `POST` | `/api/projects` | ახალი პროექტის დამატება | `201 Created` |
| `PUT` | `/api/projects/:id` | პროექტის სრული განახლება | `200 OK` |
| `PATCH` | `/api/projects/:id` | პროექტის ნაწილობრივი განახლება | `200 OK` |
| `DELETE` | `/api/projects/:id` | პროექტის წაშლა | `200 OK` |

---

### 3. Skills (უნარები)
| მეთოდი | მისამართი | აღწერა | წარმატების სტატუსი |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/skills` | ყველა უნარის სია | `200 OK` |
| `GET` | `/api/skills/:id` | კონკრეტული უნარის მიღება ID-ით | `200 OK` |
| `POST` | `/api/skills` | ახალი უნარის დამატება | `201 Created` |
| `PUT` | `/api/skills/:id` | უნარის სრული განახლება | `200 OK` |
| `PATCH` | `/api/skills/:id` | უნარის ნაწილობრივი განახლება | `200 OK` |
| `DELETE` | `/api/skills/:id` | უნარის წაშლა | `200 OK` |

---

### 4. User (მომხმარებელი / პროფილი)
| მეთოდი | მისამართი | აღწერა | წარმატების სტატუსი |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/user` | მომხმარებლების სია | `200 OK` |
| `GET` | `/api/user/:id` | კონკრეტული მომხმარებლის მიღება ID-ით | `200 OK` |
| `POST` | `/api/user` | ახალი მომხმარებლის დამატება | `201 Created` |
| `PUT` | `/api/user/:id` | მომხმარებლის მონაცემების სრული განახლება | `200 OK` |
| `PATCH` | `/api/user/:id` | მომხმარებლის ნაწილობრივი განახლება | `200 OK` |
| `DELETE` | `/api/user/:id` | მომხმარებლის წაშლა | `200 OK` |

*(შენიშვნა: მხარდაჭერილია როგორც `/api/user`, ისე `/api/users`)*

---

## 🛡️ ვალიდაცია და შეცდომების მართვა (Status Codes)

- **`200 OK`**: მოთხოვნა წარმატებით შესრულდა (GET, PUT, PATCH, DELETE).
- **`201 Created`**: ახალი რესურსი წარმატებით შეიქმნა (POST).
- **`400 Bad Request`**: არასწორი მონაცემები, სავალდებულო ველების ნაკლებობა ან არასწორი ID ფორმატი.
- **`404 Not Found`**: რესურსი მითითებული ID-ით ან მისამართი არ არსებობს.
- **`500 Internal Server Error`**: სერვერის შიდა გაუთვალისწინებელი შეცდომა (გლობალური error handling middleware).

---

## ⚡ Thunder Client-ში დატესტვის ინსტრუქცია

### 1. Projects (პროექტების დატესტვა)

#### A. GET - ყველა პროექტის წაკითხვა
- **Method:** `GET`
- **URL:** `http://localhost:3000/api/projects`
- **Expected Status:** `200 OK`

#### B. GET - კონკრეტული პროექტის წაკითხვა ID-ით
- **Method:** `GET`
- **URL:** `http://localhost:3000/api/projects/1`
- **Expected Status:** `200 OK`

#### C. POST - ახალი პროექტის დამატება
- **Method:** `POST`
- **URL:** `http://localhost:3000/api/projects`
- **Headers:** `Content-Type: application/json`
- **Body (JSON):**
```json
{
  "name": "E-Commerce მაღაზია",
  "description": "ონლაინ კომერციის პლატფორმა შექმნილი React-ისა და Node.js-ის ბაზაზე.",
  "technologies": ["React", "Node.js", "Express", "PostgreSQL"],
  "github": "https://github.com/sandrok/ecommerce",
  "demo": "https://ecommerce-demo.ge"
}
```
- **Expected Status:** `201 Created`

#### D. PUT - არსებული პროექტის სრული განახლება
- **Method:** `PUT`
- **URL:** `http://localhost:3000/api/projects/1`
- **Headers:** `Content-Type: application/json`
- **Body (JSON):**
```json
{
  "name": "React Portfolio Website (v2)",
  "description": "განახლებული პერსონალური პორტფოლიო თანამედროვე ანიმაციებითა და მუქი თემით.",
  "technologies": ["React", "TypeScript", "Tailwind CSS"],
  "github": "https://github.com/sandrok/portfolio-v2",
  "demo": "https://sandro-portfolio.ge"
}
```
- **Expected Status:** `200 OK`

#### E. PATCH - პროექტის ნაწილობრივი განახლება
- **Method:** `PATCH`
- **URL:** `http://localhost:3000/api/projects/1`
- **Headers:** `Content-Type: application/json`
- **Body (JSON):**
```json
{
  "name": "React Portfolio Ultra"
}
```
- **Expected Status:** `200 OK`

#### F. DELETE - პროექტის წაშლა
- **Method:** `DELETE`
- **URL:** `http://localhost:3000/api/projects/2`
- **Expected Status:** `200 OK`

---

### 2. Skills (უნარების დატესტვა)

#### A. GET - ყველა უნარის მიღება
- **Method:** `GET`
- **URL:** `http://localhost:3000/api/skills`
- **Expected Status:** `200 OK`

#### B. GET - კონკრეტული უნარის მიღება ID-ით
- **Method:** `GET`
- **URL:** `http://localhost:3000/api/skills/1`
- **Expected Status:** `200 OK`

#### C. POST - ახალი უნარის დამატება
- **Method:** `POST`
- **URL:** `http://localhost:3000/api/skills`
- **Headers:** `Content-Type: application/json`
- **Body (JSON):**
```json
{
  "name": "TypeScript",
  "category": "Languages"
}
```
- **Expected Status:** `201 Created`

#### D. PUT - უნარის სრული განახლება
- **Method:** `PUT`
- **URL:** `http://localhost:3000/api/skills/1`
- **Headers:** `Content-Type: application/json`
- **Body (JSON):**
```json
{
  "name": "HTML5 & Semantic Web",
  "category": "Frontend Architecture"
}
```
- **Expected Status:** `200 OK`

#### E. PATCH - უნარის ნაწილობრივი განახლება
- **Method:** `PATCH`
- **URL:** `http://localhost:3000/api/skills/1`
- **Headers:** `Content-Type: application/json`
- **Body (JSON):**
```json
{
  "category": "Frontend Core"
}
```
- **Expected Status:** `200 OK`

#### F. DELETE - უნარის წაშლა
- **Method:** `DELETE`
- **URL:** `http://localhost:3000/api/skills/3`
- **Expected Status:** `200 OK`

---

### 3. User (მომხმარებლის დატესტვა)

#### A. GET - ყველა მომხმარებლის მიღება
- **Method:** `GET`
- **URL:** `http://localhost:3000/api/user`
- **Expected Status:** `200 OK`

#### B. GET - კონკრეტული მომხმარებლის მიღება ID-ით
- **Method:** `GET`
- **URL:** `http://localhost:3000/api/user/1`
- **Expected Status:** `200 OK`

#### C. POST - ახალი მომხმარებლის დამატება
- **Method:** `POST`
- **URL:** `http://localhost:3000/api/user`
- **Headers:** `Content-Type: application/json`
- **Body (JSON):**
```json
{
  "name": "გიორგი ბერიძე",
  "title": "Backend დეველოპერი",
  "bio": "Node.js და Microservices არქიტექტურის სპეციალისტი.",
  "location": "ბათუმი, საქართველო",
  "skills": ["Node.js", "Express", "Docker", "PostgreSQL"],
  "experience": []
}
```
- **Expected Status:** `201 Created`

#### D. PUT - მომხმარებლის სრული განახლება
- **Method:** `PUT`
- **URL:** `http://localhost:3000/api/user/1`
- **Headers:** `Content-Type: application/json`
- **Body (JSON):**
```json
{
  "name": "სანდრო ქათამაძე",
  "title": "Senior Full Stack Engineer",
  "bio": "ვქმნი მაღალმწარმოებლურ ვებ-აპლიკაციებს თანამედროვე სტეკით.",
  "location": "თბილისი, საქართველო",
  "skills": ["React", "Next.js", "Node.js", "Express", "PostgreSQL", "Docker"],
  "experience": []
}
```
- **Expected Status:** `200 OK`

#### E. PATCH - მომხმარებლის ნაწილობრივი განახლება
- **Method:** `PATCH`
- **URL:** `http://localhost:3000/api/user/1`
- **Headers:** `Content-Type: application/json`
- **Body (JSON):**
```json
{
  "title": "Lead Software Developer"
}
```
- **Expected Status:** `200 OK`

#### F. DELETE - მომხმარებლის წაშლა
- **Method:** `DELETE`
- **URL:** `http://localhost:3000/api/user/1`
- **Expected Status:** `200 OK`

---

### 4. ვალიდაციისა და შეცდომების დატესტვა (Error Handling Tests)

1. **არასწორი ID (400 Bad Request):**
   - `GET http://localhost:3000/api/projects/abc` -> აბრუნებს `400 Bad Request`.
2. **არარსებული რესურსი (404 Not Found):**
   - `GET http://localhost:3000/api/projects/9999` -> აბრუნებს `404 Not Found`.
3. **სავალდებულო ველების გამოტოვება (400 Bad Request):**
   - `POST http://localhost:3000/api/projects` ცარიელი Body-ით `{}` -> აბრუნებს `400 Bad Request` შესაბამისი განმარტებით.
4. **არარსებული მისამართი (404 Not Found):**
   - `GET http://localhost:3000/api/unknown-endpoint` -> აბრუნებს `404 Not Found`.
