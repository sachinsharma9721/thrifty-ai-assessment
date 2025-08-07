User Activity Tracking API
This is a simple REST API built with Node.js and Express to track user activities within an application. It provides endpoints to log new activities, retrieve a user's recent activity, and get a summary of their actions.

This project uses an in-memory array for data storage, which means all logged activities will be cleared when the server is restarted.

🛠️ Setup and Installation
Prerequisites
Node.js (version 14.x or newer)

npm (Node Package Manager)

Instructions
Clone the Repository

git clone <your-repository-url>
cd thrifty-activity-tracker

Install Dependencies
Install the required npm packages:

npm install

Start the Server
Launch the server using nodemon:

npm start

The server will start on http://localhost:5000.

🧪 How to Test the API
You can test the endpoints using a tool like Postman or with curl commands directly in your terminal.

1. Log a New Activity
Send a POST request to /activity.

curl Example:

# Log a "login" action for user "user123"
curl -X POST http://localhost:5000/activity \
-H "Content-Type: application/json" \
-d '{"userId": "user123", "action": "login"}'

# Log a "click" action for the same user
curl -X POST http://localhost:5000/activity \
-H "Content-Type: application/json" \
-d '{"userId": "user123", "action": "click"}'

# Log a "login" action for a different user "user456"
curl -X POST http://localhost:5000/activity \
-H "Content-Type: application/json" \
-d '{"userId": "user456", "action": "login"}'

2. Get a User's Last 10 Activities
Send a GET request to /activity/:userId.

curl Example:

# Get recent activities for user "user123"
curl http://localhost:5000/activity/user123

Example Response:

[
  {
    "action": "click",
    "timestamp": "2023-10-27T10:01:05.123Z"
  },
  {
    "action": "login",
    "timestamp": "2023-10-27T10:00:00.000Z"
  }
]

3. Get a User's Activity Summary
Send a GET request to /activity/:userId/summary.

curl Example:

# Get the activity summary for user "user123"
curl http://localhost:5000/activity/user123/summary

Example Response:
(Assuming you logged one login and one click for this user)

{
  "login": 1,
  "click": 1
}
