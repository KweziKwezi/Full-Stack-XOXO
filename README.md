XOXO Pro — Full-Stack Tic-Tac-Toe & Live Leaderboard

A full-stack Tic-Tac-Toe web application built with React, Tailwind CSS, FastAPI, and SQLModel. Players can register or resume existing profiles, compete on an interactive 3×3 grid with real-time win/draw detection, and persist match wins to a live leaderboard.
• Live App: vercel.app
• API Docs (Swagger UI): railway.app

Tech Stack

• Frontend: React (Vite), Tailwind CSS, Fetch API
• Backend: Python 3.11, FastAPI, Uvicorn, SQLModel
• Database: SQLite (local) / PostgreSQL-ready via DATABASE_URL
• Deployment: Docker, Railway (Backend), Vercel (Frontend)

Features

• Get-or-Create Player Profiles: Submitting a player name checks the database (POST /recordgame) so returning players keep their cumulative win totals without creating duplicate records.
• Interactive Game Board: Built with React useState and CSS Grid, featuring turn tracking, win/draw detection across all 8 winning lines, and instant board resets.
• Persistent Win Tracking & Leaderboard: Winning a match automatically triggers a PATCH /updatewin request to increment the player's score and refreshes the sorted leaderboard (GET /leaderboard) in real time.
• Containerized Backend: Includes a production Dockerfile for portable cloud deployment.

Project Structure

Show Code
Download diagram SVG

API Endpoints


Method	Endpoint	Description
GET
	/	Health check / welcome message
GET
	/leaderboard	Returns all players ordered by total wins (descending)
POST
	/recordgame	Finds an existing player by name or creates a new player record
PATCH
	/updatewin	Increments a player's win count by 1 after a victory


Running Locally


1. Start the Backend (FastAPI)

bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
Use code with caution.
The API will run at http://127.0.0.1:8000 (interactive docs at http://127.0.0).

2. Start the Frontend (React + Vite)

Open a second terminal window:
bash
cd frontend
npm install
Use code with caution.
Create a .env file inside frontend/ and add:
env
VITE_API_URL=http://127.0.0.1:8000
Use code with caution.
Then start the dev server:
bash
npm run dev
Use code with caution.
Open http://localhost:5173 in your browser to play locally.

Future Improvements

• Add two-player custom names (Player X vs. Player O) or an unbeatable Minimax AI opponent mode.
• Track total games played, draws, and win-rate percentages per player.