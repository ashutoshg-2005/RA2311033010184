# Stage 1

Priority notifications are ranked using notification type and recency. Placement notifications have the highest weight, followed by Result and then Event. When two notifications have the same type, the notification with the latest timestamp is ranked higher.

To maintain the top notifications efficiently as new notifications arrive, the implementation keeps a min-heap of size `n`. The lowest-priority item remains at the root. When a new notification arrives, it is inserted into the heap. If the heap grows beyond `n`, the lowest-priority notification is removed. This keeps the update cost at `O(log n)` instead of sorting the full notification list after every arrival.

# Stage 2

The frontend is implemented as a responsive React application inside `notification_app_fe`. It runs on `http://localhost:3000` and uses Material UI components for layout, controls, tables, cards, alerts, and interactive states.

The application has two pages:

- All Notifications: fetches notifications with `limit`, `page`, and `notification_type` query parameters. It displays paginated notifications and supports filtering by `All`, `Placement`, `Result`, and `Event`.
- Priority Inbox: fetches a larger notification window, applies the priority ranking algorithm, and displays the top `n` notifications where `n` can be 10, 15, or 20.

Viewed state is managed in browser local storage using notification IDs. Notifications not present in local storage are shown as new. Users can mark a single notification as viewed or mark all currently visible notifications as viewed.

The logging middleware is used across the API, page, hook, and state flow. API fetch attempts, successful responses, failures, page changes, refresh actions, and viewed-state updates are logged through the reusable `Log(stack, level, package, message)` function.

## Screenshots

### All Notifications

![All Notifications](home.png)

### All Notifications Mobile

![All Notifications Mobile](homemobile.png)

### Priority Inbox

![Priority Inbox](proirority%20index.png)

## Tech Stack

- React
- Vite
- Material UI
- JavaScript

## Project Structure

```txt
notification_app_fe/
  src/
    api/
    components/
    hooks/
    utils/
    App.jsx
    main.jsx

logging_middleware/
  logging.js

notification_system_design.md
```

## Setup

Install dependencies:

```bash
cd notification_app_fe
npm install
```

Start the frontend:

```bash
npm run dev
```

The application is configured to run on `http://localhost:3000`.

## Environment

Create `.env.local` in the repository root with:

```txt
VITE_NOTIFICATION_API_URL=http://20.207.122.201/evaluation-service/notifications
VITE_LOG_API_URL=http://20.207.122.201/evaluation-service/logs
VITE_ACCESS_TOKEN=your_access_token
```
