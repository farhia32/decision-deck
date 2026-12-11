# DecisionDeck

**A Collaborative Group Decision-Making Platform**

## 1. Project Overview

DecisionDeck is a web-based collaborative decision-making application that helps groups make decisions together in a simple, organized, and transparent way.

The platform allows users to create decision rooms, invite participants, suggest different options, vote on their preferred choices, and view the final results.

Whether a group is deciding where to travel, which restaurant to visit, or what activity to do, DecisionDeck provides a central place where everyone can participate and contribute to the decision-making process.

## 2. Problem Statement

Making decisions as a group can be challenging. Discussions often happen across different messaging platforms, suggestions become difficult to organize, and some participants may not get an opportunity to express their opinions.

DecisionDeck addresses these challenges by providing a dedicated platform where groups can organize suggestions, participate in voting, and reach decisions together.

## 3. Project Objectives

- Provide a platform for collaborative group decision-making.
- Allow users to create and manage decision rooms.
- Enable participants to join rooms using invitation codes.
- Allow users to submit and explore suggestions.
- Provide a voting system that supports fair participation.
- Display voting results transparently.
- Make group discussions and decision-making more organized.

## 4. Features

### User Authentication
- User registration and login.
- Firebase Authentication.
- Profile management.
- Account information updates.

### Decision Room Management
- Create decision rooms with a title and description.
- Add three initial suggestions to each room.
- Generate unique invitation codes.
- Edit and delete created rooms.
- Set decision deadlines.

### Room Participation
- Join rooms using invitation codes.
- Discover public decision rooms.
- View rooms created by the user.
- View rooms the user has joined.

### Suggestions and Voting
- Display suggestions with descriptions.
- Allow eligible participants to vote.
- Restrict participants to one vote per room.
- Allow room creators to close voting.

### Discussion
- Allow participants to share opinions and comments.
- Display discussions within decision rooms.

### Results
- Display voting results after a decision room is completed.
- Show the final decision and voting information.

## 5. Technologies Used

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| JavaScript | Application functionality |
| Tailwind CSS | Styling and responsive layouts |
| React Router | Application navigation |
| Firebase Authentication | User authentication |
| Cloud Firestore | Database and data storage |
| Lucide React | Icons |
| Vite | Development server and build tool |
| Cloudinary | Profile image hosting |

## 6. Application Pages

| Page | Description |
|---|---|
| Home | Introduces DecisionDeck and its purpose. |
| About | Provides information about the application. |
| Contact | Provides a way to get in touch. |
| Register | Allows new users to create accounts. |
| Login | Allows existing users to sign in. |
| Forgot Password | Supports password recovery. |
| Dashboard | Displays an overview of decision rooms and recent activity. |
| Create Room | Allows users to create decision rooms and add suggestions. |
| Join Room | Allows users to join rooms using invitation codes. |
| Discover Rooms | Displays public decision rooms. |
| My Rooms | Displays and manages rooms created by the user. |
| Joined Rooms | Displays rooms the user participates in. |
| Room Details | Displays room information, suggestions, voting, and discussions. |
| Results | Displays the final voting results. |
| Profile | Allows users to view and manage their account information. |

## 7. How DecisionDeck Works

1. A user creates an account or logs in.
2. The user creates a decision room by entering a title, description, and three suggestions.
3. DecisionDeck generates an invitation code for the room.
4. Other users join the room using its invitation code.
5. Participants review the suggestions and cast their votes.
6. Participants can share their opinions through the discussion section.
7. The room creator can close voting, or voting can be completed when the deadline is reached.
8. Participants can view the final decision results.

## 8. Database Structure

DecisionDeck uses Firebase Authentication and Cloud Firestore.

The main Firestore collections include:

| Collection | Description |
|---|---|
| `users` | Stores private user profile information. |
| `publicProfiles` | Stores publicly accessible profile information. |
| `rooms` | Stores decision room information. |
| `options` | Stores suggestions belonging to each room. |
| `votes` | Stores participant voting records. |
| `comments` | Stores discussion comments. |

Room-related information is organized using Firestore subcollections for options, votes, and comments.

Firebase Security Rules are used to control access to application data.

## 9. Installation and Setup

Follow these steps to run DecisionDeck locally.

### Prerequisites

- Node.js
- npm
- A Firebase account

### Step 1: Clone the Repository

```bash
git clone https://github.com/farhia32/decision-deck.git
```

### Step 2: Navigate to the Project Directory

```bash
cd decision-deck
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Firebase

Create a Firebase project and enable:

- Firebase Authentication with Email/Password.
- Cloud Firestore.

Configure your Firebase project credentials in the application's Firebase configuration file.

### Step 5: Start the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 10. Project Structure

```text
decision-deck/
├── public/
│   └── screenshots/
├── src/
│   ├── assets/
│   ├── components/
│   ├── layouts/
│   ├── pages/
│   ├── firebase/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

*This is a simplified overview of the project structure.*

## 11. Future Improvements

- Integrate an AI assistant to help generate decision suggestions.
- Add likes and replies to discussion comments.
- Introduce real-time notifications.
- Improve room customization.
- Add more advanced decision-making and participation features.


## 14. Screenshots

The following screenshots showcase the different pages and features of DecisionDeck.

Screenshots will be added to the `public/screenshots/` directory.

### Home Page
![Home Page](public/screenshots/homepage.png)

### About Page
![About Page](public/screenshots/about.png)

### Login Page
![Login Page](public/screenshots/login.png)

### Register Page
![Register Page](public/screenshots/register.png)

### Dashboard
![Dashboard](public/screenshots/dashboard.png)

### Create Room
![Create Room](public/screenshots/create-room.png)

### Join Room
![Join Room](public/screenshots/join-room.png)

### Discover Rooms
![Discover Rooms](public/screenshots/discover-rooms.png)

### My Rooms
![My Rooms](public/screenshots/my-rooms.png)

### Joined Rooms
![Joined Rooms](public/screenshots/joined-rooms.png)

### Room Details
![Room Details](public/screenshots/room-details.png)

### Results
![Results](public/screenshots/results.png)

### Profile
![Profile](public/screenshots/profile.png)


## 12. Author

**Farhia Adan**


## 13. License

This project was developed as an educational capstone project.