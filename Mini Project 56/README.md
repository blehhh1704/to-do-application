# To-Do Application

This is a simple To-Do application made with HTML, CSS and plain JavaScript.

It loads 10 tasks from the JSONPlaceholder API and lets the user add, complete and delete tasks.

API used: https://jsonplaceholder.typicode.com/todos?_limit=10

api.js talks to the API and gets the task data.

ui.js builds and updates the HTML and handles loading, error and empty messages.

main.js is the only file that connects api.js and ui.js and handles the user's actions.

Run the project with Live Server in VS Code because JavaScript modules do not work correctly when index.html is opened directly with file://.
