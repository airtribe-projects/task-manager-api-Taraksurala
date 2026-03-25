# Task Manager API

A simple REST API for managing tasks built with Express.js. This project provides endpoints to create, read, update, and delete tasks with persistent storage in a JSON file.

## Overview

This Task Manager API allows you to:

- Create new tasks with title, description, and priority
- Retrieve all tasks or filter by completion status/priority
- Update existing tasks
- Delete tasks
- Persistent storage using JSON file

Each task contains:

- `id`: Unique identifier (auto-generated)
- `title`: Task title
- `description`: Task description
- `completed`: Boolean status (default: false)
- `createdAt`: ISO timestamp when task was created
- `priority`: Priority level (default: "low")

## Setup Instructions

### Prerequisites

- Node.js version 18.0.0 or higher
- npm (comes with Node.js)

### Installation

1. Clone or download the project files
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

- **Development mode** (with auto-restart):
  ```bash
  npm run dev
  ```
- **Production mode**:
  ```bash
  node app.js
  ```

The server will start on `http://localhost:3000` by default.

### Testing

Run the test suite:

```bash
npm test
```

## API Endpoints

### Base URL

```
http://localhost:3000
```

### 1. Get All Tasks

**GET** `/tasks`

Returns all tasks sorted by creation date (newest first).

**Response:**

```json
{
  "result": [
    {
      "id": 1,
      "title": "Set up environment",
      "description": "Install Node.js, npm, and git",
      "completed": true,
      "createdAt": "2026-03-24T10:00:00Z",
      "priority": "low"
    }
  ]
}
```

### 2. Get Tasks by Priority

**GET** `/tasks/priority/:level`

Returns tasks filtered by priority level.

**Parameters:**

- `level`: Priority level (e.g., "low", "medium", "high")

**Example:** `GET /tasks/priority/low`

### 3. Get Task by ID

**GET** `/tasks/:id`

Returns a specific task by its ID.

**Parameters:**

- `id`: Task ID (number)

**Response:**

```json
{
  "result": {
    "id": 1,
    "title": "Set up environment",
    "description": "Install Node.js, npm, and git",
    "completed": true,
    "createdAt": "2026-03-24T10:00:00Z",
    "priority": "low"
  }
}
```

**Error Response (404):**

```json
{
  "message": "Task not found"
}
```

### 4. Create New Task

**POST** `/tasks`

Creates a new task. Automatically assigns ID, sets `completed` to false, and adds `createdAt` timestamp.

**Request Body:**

```json
{
  "title": "New Task Title",
  "description": "Task description",
  "priority": "medium"
}
```

**Required fields:** `title`, `description`
**Optional fields:** `priority` (defaults to "low")

**Success Response (201):**

```json
{
  "message": "Task added successfully",
  "result": [
    {
      "id": 17,
      "title": "New Task Title",
      "description": "Task description",
      "completed": false,
      "createdAt": "2026-03-25T11:00:00.000Z",
      "priority": "medium"
    }
  ]
}
```

**Error Response (400):**

```json
{
  "message": "Invalid task data"
}
```

### 5. Update Task

**PUT** `/tasks/:id`

Updates an existing task. Only provided fields will be updated.

**Parameters:**

- `id`: Task ID to update

**Request Body:**

```json
{
  "title": "Updated Title",
  "completed": true,
  "priority": "high"
}
```

**Success Response:**

```json
{
  "message": "Task updated successfully",
  "result": {
    "id": 1,
    "title": "Updated Title",
    "description": "Install Node.js, npm, and git",
    "completed": true,
    "createdAt": "2026-03-24T10:00:00Z",
    "priority": "high"
  }
}
```

**Error Response (404):**

```json
{
  "message": "Task not found"
}
```

### 6. Delete Task

**DELETE** `/tasks/:id`

Deletes a task by ID.

**Parameters:**

- `id`: Task ID to delete

**Success Response:**

```json
{
  "message": "Task deleted successfully"
}
```

**Error Response (404):**

```json
{
  "message": "Task not found"
}
```

## Testing the API

You can test the API using various tools:

### Using curl

**Get all tasks:**

```bash
curl http://localhost:3000/tasks
```

**Create a new task:**

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Test Task", "description": "Testing the API"}'
```

**Get a specific task:**

```bash
curl http://localhost:3000/tasks/1
```

**Update a task:**

```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Delete a task:**

```bash
curl -X DELETE http://localhost:3000/tasks/1
```

### Using Postman/Insomnia

1. Set the base URL to `http://localhost:3000`
2. Use the endpoints as documented above
3. Set Content-Type to `application/json` for POST/PUT requests

### Using Browser

For GET requests, you can simply navigate to the URLs in your browser:

- `http://localhost:3000/tasks`
- `http://localhost:3000/tasks/1`

## Data Persistence

All tasks are stored in `task.json` file in the project root. Changes are automatically saved to this file when tasks are created, updated, or deleted. The data persists between server restarts.

## Project Structure

```
task-manager-api/
├── app.js          # Main application file
├── task.json       # Task data storage
├── package.json    # Dependencies and scripts
├── test/           # Test files
│   └── server.test.js
└── README.md       # This file
```

## Technologies Used

- **Express.js**: Web framework for Node.js
- **Node.js**: JavaScript runtime
- **File System**: For data persistence
- **TAP**: Testing framework
