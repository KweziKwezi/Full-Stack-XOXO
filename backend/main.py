from fastapi import FastAPI,HTTPException
from datetime import datetime
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlmodel import Field, SQLModel, create_engine,Session,select
import os


app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Player(SQLModel,table=True):
    id: int | None = Field(default=None,primary_key=True)
    name: str
    wins: int = Field(default = 0)

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///players.db")
engine = create_engine(DATABASE_URL)


def create_db_and_tables():
    SQLModel.metadata.create_all(engine)



create_db_and_tables()

@app.get("/leaderboard")
def get_leaderboard():
   with Session(engine) as session:
        statement = select(Player).order_by(Player.wins.desc())
        return session.exec(statement).all()
    
    

@app.post("/recordgame")
def startgame(player : Player):
    with Session(engine) as session:
        statement = select(Player).where(Player.name == player.name)
        one = session.exec(statement).first()
        if one:
            return one
        session.add(player)
        session.commit()
        session.refresh(player)
        return player

@app.put("/updatewin")
def updatewincount(player:Player):
    with Session(engine) as session:
        statement = select(Player).where(Player.name == player.name)
        one = session.exec(statement).first()
        if not one:
            raise HTTPException(status_code=404, detail="Player not found")
        one.wins +=1
        session.add(one)
        session.commit()
        session.refresh(one)
        return one

