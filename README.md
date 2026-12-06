
# Smart Calculator

#### Screenshot

![Smart Calculator application interface](screenshot.png)

#### Description:

Smart Calculator is a web-based calculator application developed using Python, Flask, JavaScript, HTML, CSS, and SQLite. It allows users to perform basic mathematical calculations through an interactive interface while automatically maintaining a history of successful calculations.

The purpose of this project was to build more than a basic calculator. I wanted to develop an application that demonstrates how different parts of a full-stack web application communicate with one another. The frontend handles user interaction, the Flask backend processes calculation requests, and the SQLite database stores calculation history.

The application supports addition, subtraction, multiplication, and division. It also provides features such as decimal input, percentage calculations, sign conversion, backspace, keyboard support, and calculation history management.

One of the main objectives of this project was to understand how frontend and backend technologies work together. Rather than performing all calculations directly in the browser, I implemented a Python-based calculation engine that receives requests from the frontend through a Flask REST API. Successful calculations are then stored in an SQLite database, allowing users to retrieve and manage their previous calculations.

---

## Features

### 1. Mathematical Operations

Smart Calculator supports four fundamental mathematical operations:

- Addition (+)
- Subtraction (-)
- Multiplication (*)
- Division (/)

The mathematical operations are processed by the Python backend rather than being calculated entirely in JavaScript.

The application uses Python's `Decimal` module to improve decimal precision and reduce common floating-point inaccuracies.

### 2. Interactive Calculator Interface

The application provides an interactive calculator interface designed to make mathematical operations simple and accessible.

The interface includes:

- Numeric keypad (0–9).
- Addition, subtraction, multiplication, and division buttons.
- Decimal number input.
- Clear functionality (AC).
- Backspace functionality.
- Positive and negative number conversion.
- Percentage functionality.
- Calculation display.
- Keyboard input support.

JavaScript manages the calculator's interactive behaviour and updates the display without requiring a full page refresh.

### 3. Calculation History

Smart Calculator integrates an SQLite database to maintain a persistent record of successful calculations.

Each calculation record includes:

- Unique calculation ID.
- First numerical operand.
- Second numerical operand.
- Mathematical operator.
- Calculation result.
- Date and time of calculation.

Users can view their previous calculations, delete individual records, or clear their entire calculation history.

The history is retrieved from the backend through a REST API and dynamically displayed in the frontend.

### 4. Backend Calculation Engine

The application uses Flask to handle communication between the frontend and backend.

When a user performs a calculation, JavaScript sends a JSON request to the Flask application. The backend validates the request and passes the numerical values to the calculation function.

The result is returned to the frontend as a JSON response.

This separation allows the mathematical logic to operate independently from the user interface.

### 5. Input Validation and Error Handling

The backend validates incoming requests before processing calculations.

The application handles:

- Missing calculation fields.
- Invalid numerical input.
- Unsupported mathematical operators.
- Division by zero.
- Malformed JSON requests.
- Invalid calculation requests.

Appropriate HTTP status codes and JSON error messages are returned when a request cannot be processed.

### 6. Responsive Design

The frontend uses CSS3 to create a modern calculator interface.

CSS media queries allow the layout to adapt to different screen sizes, including desktop and mobile devices.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming and mathematical calculations |
| Flask | Web application framework and REST API |
| JavaScript | Frontend logic and API communication |
| HTML5 | Structure of the web application |
| CSS3 | Styling and responsive design |
| SQLite | Persistent calculation history |
| Git | Version control |

---

## Project Structure

The application is organised into separate files to keep the frontend, backend, calculation logic, and database operations independent.

```text
Calculator-python/
│
├── .gitignore
├── app.py
├── calculator.py
├── database.py
├── requirements.txt
├── README.md
├── screenshot.png
│
├── database/
├── templates/
│   └── index.html
│
└── static/
    ├── css/
    │   └── style.css
    └── js/
        └── calculator.js
```

### File Descriptions

**app.py**

This is the main Flask application. It defines the application routes, handles HTTP requests, validates incoming data, communicates with the calculation engine, and returns JSON responses.

It also connects the calculation functionality with the database operations.

**calculator.py**

This file contains the core mathematical logic.

It defines the `calculate()` function, which accepts two numerical values and a mathematical operator.

The function uses Python's `Decimal` module to perform arithmetic operations and handles invalid numerical values, unsupported operators, and division by zero.

Keeping the calculation logic separate from the Flask application makes the code easier to maintain and test.

**database.py**

This file manages the SQLite database.

It contains functions responsible for:

- Creating and initialising the database.
- Saving successful calculations.
- Retrieving calculation history.
- Deleting individual calculations.
- Clearing all calculation records.

The database connection is managed using Python's built-in `sqlite3` module.

**templates/index.html**

This file contains the HTML structure of the application.

It defines the calculator display, numeric keypad, calculator controls, history panel, and other interface elements.

**static/css/style.css**

This file controls the visual appearance of the application.

It defines the layout, colours, typography, calculator buttons, display, history panel, and responsive styling.

**static/js/calculator.js**

This file handles the frontend functionality.

It manages calculator input, button interactions, keyboard events, display updates, and communication with the Flask backend using JavaScript's Fetch API.

It also retrieves, displays, and manages calculation history.

**requirements.txt**

This file contains the Python dependencies required to install and run the application.

---

## API Endpoints

The Flask backend exposes the following REST API endpoints:

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Displays the calculator interface |
| POST | `/api/calculate` | Performs a mathematical calculation |
| GET | `/api/history` | Retrieves calculation history |
| DELETE | `/api/history/<id>` | Deletes an individual calculation |
| DELETE | `/api/history` | Clears all calculation history |

### Example Calculation Request

The calculation endpoint accepts a JSON request containing the first number, second number, and mathematical operator.

**POST** `/api/calculate`

Request:

```json
{
    "first_number": 20,
    "second_number": 10,
    "operator": "+"
}
```

Response:

```json
{
    "success": true,
    "first_number": "20",
    "second_number": "10",
    "operator": "+",
    "result": "30"
}
```

The backend returns the calculated result and a success status when the operation is valid.

---

## Database Design

Smart Calculator uses SQLite for persistent data storage.

The database contains a table called `calculation_history`.

The table has the following fields:

| Column | Data Type | Description |
|---|---|---|
| id | INTEGER | Primary key and unique calculation identifier |
| first_number | TEXT | First numerical operand |
| second_number | TEXT | Second numerical operand |
| operator | TEXT | Mathematical operator |
| result | TEXT | Calculation result |
| created_at | TEXT | Date and time of calculation |

The numerical values are stored as text to preserve their decimal representation.

The database is initialised automatically when the Flask application starts, and the calculation history remains available after the browser is refreshed.

---

## Design and Implementation Decisions

One of the important decisions I made during development was separating the mathematical calculation logic from the Flask application.

The `calculator.py` module is responsible for performing calculations, while `app.py` handles HTTP requests and application routes. This separation makes the application easier to maintain, understand, and extend.

I also chose Python's `Decimal` module instead of relying on ordinary floating-point arithmetic. This helps reduce precision problems when performing decimal calculations.

SQLite was selected because it provides lightweight persistent storage without requiring a separate database server. It is suitable for the requirements of this project and simplifies local development.

For the frontend, I used JavaScript's Fetch API to communicate with the Flask backend. This allows calculation requests and history updates to take place without reloading the entire page.

Another implementation decision was to validate calculation requests on the backend. Although the frontend manages user interactions, the backend remains responsible for checking incoming data before performing calculations.

---

## Installation and Setup

To run Smart Calculator locally, you need:

- Python 3.
- pip.
- Git (optional, for cloning the repository).

### 1. Clone the Repository

```bash
git clone https://github.com/Phumi-M/Calculator-python.git
```

### 2. Navigate to the Project Directory

```bash
cd Calculator-python
```

### 3. Create a Virtual Environment

```bash
python -m venv .venv
```

### 4. Activate the Virtual Environment

**Windows PowerShell:**

```powershell
.venv\Scripts\Activate.ps1
```

**macOS / Linux:**

```bash
source .venv/bin/activate
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Run the Application

```bash
python app.py
```

### 7. Open the Application

Open a web browser and navigate to:

```text
http://127.0.0.1:5000/
```

The Smart Calculator application should now be available locally.

The SQLite database and its required table are created automatically when the application starts.

---

## Railway Deployment

Smart Calculator can be deployed on [Railway](https://railway.app/) using Gunicorn as the production WSGI server.

### Start command

Configure Railway to use:

```bash
gunicorn app:app --bind 0.0.0.0:$PORT
```

This runs the Flask application (`app` object in `app.py`) and listens on the port Railway assigns through the `PORT` environment variable.

### Persistent calculation history (SQLite)

By default, SQLite stores data in `database/calculator.db` inside the application container. On Railway, that file can be **lost when the service redeploys** unless you attach persistent storage.

**Recommended approach:**

1. In Railway, add a **Volume** to your service (for example, mount path `/data`).
2. Set an environment variable on the service:

```text
DATABASE_PATH=/data/calculator.db
```

3. Redeploy the application.

`database.py` reads `DATABASE_PATH` when set; otherwise it uses the local `database/calculator.db` path for development.

Until a volume is configured, the app will still work, but saved history may not survive redeployments.

### Production checklist

- Use the Gunicorn start command above (not `python app.py`).
- Set `SECRET_KEY` in Railway environment variables.
- Mount a volume and set `DATABASE_PATH` if you need persistent history.
- Install dependencies from `requirements.txt` (includes `gunicorn`).

---

## Testing

The application can be tested using different mathematical operations and input scenarios.

### Mathematical Operation Tests

| Test | Input | Expected Result |
|---|---|---|
| Addition | 25 + 15 | 40 |
| Subtraction | 50 - 20 | 30 |
| Multiplication | 5 × 6 | 30 |
| Division | 100 ÷ 4 | 25 |
| Decimal precision | 0.1 + 0.2 | 0.3 |
| Division by zero | 20 ÷ 0 | Error message |

### Database Tests

The calculation history functionality should also be tested to verify that:

- Successful calculations are saved.
- Previous calculations can be retrieved.
- History remains available after refreshing the browser.
- Individual calculations can be deleted.
- All calculation records can be cleared.

### Input Validation Tests

Additional tests should verify that the backend rejects:

- Missing request fields.
- Invalid numerical values.
- Unsupported operators.
- Division by zero.
- Invalid JSON requests.

---

## Challenges and Learning Experience

During development, one of the main areas I focused on understanding was how the frontend communicates with a Python backend.

I learned how to create Flask routes, receive JSON requests, validate incoming data, and return structured JSON responses.

Another important learning experience was integrating SQLite into the application. This helped me understand how data can be stored and retrieved instead of existing only temporarily in the browser.

I also gained practical experience separating application responsibilities into different modules. Keeping the calculation logic, database operations, backend routes, and frontend functionality organised independently made the project easier to develop and understand.

This project strengthened my understanding of Python programming, REST APIs, database integration, JavaScript, and full-stack application development.

---

## Future Improvements

Some features that could be introduced in future versions include:

- Scientific calculator operations.
- User authentication and personalised calculation histories.
- Calculation history search and filtering.
- Additional automated tests.
- Improved accessibility.
- Advanced analytics for calculation usage.

---

## Author

**Phumzile Precious Mkhabela**

Software Developer | Python & Backend Engineering

GitHub: [Phumi-M](https://github.com/Phumi-M)

---

## Acknowledgements

This project was developed as part of my practical software development learning journey and internship experience.

The project reflects my continued learning in programming, problem-solving, backend development, database management, and full-stack application development.
