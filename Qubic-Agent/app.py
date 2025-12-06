import os
import json
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from langchain import OpenAI
from langchain.agents import initialize_agent, AgentType
from tools import AnalyticsTool, BlockchainReaderTool, NotifierTool, TxPreparerTool
from prompts import SYSTEM_PROMPT

app = FastAPI()

# Load LLM (OpenAI)
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
if not OPENAI_API_KEY:
    raise RuntimeError("Set OPENAI_API_KEY in env")

llm = OpenAI(temperature=0, openai_api_key=OPENAI_API_KEY)

# Instantiate tools
tools = [
    AnalyticsTool(),
    BlockchainReaderTool(),
    NotifierTool(),
    TxPreparerTool()
]

# Initialize a sane agent (zero-shot react-style)
agent = initialize_agent(tools, llm, agent=AgentType.CHAT_ZERO_SHOT_REACT_DESCRIPTION, verbose=False)

class Query(BaseModel):
    user: str
    project: str
    message: str

@app.post("/agent/query")
def agent_query(q: Query):
    """
    Accepts a user query and returns a concise answer.
    Internally the agent decides which tools to call.
    """
    # Build the system prompt + user prompt
    system = SYSTEM_PROMPT
    user_prompt = f"Project: {q.project}\nUser question: {q.message}\n\nPlease answer with 3 bullets + 1 next step. Always include txHash/blockNumber where relevant."

    full_prompt = system + "\n\n" + user_prompt

    # Run the agent
    try:
        result = agent.run(full_prompt)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

    # Return agent result as plain text (quick)
    return {"answer": result}

@app.post("/internal/test_tools")
def test_tools():
    # quick health-check to ensure tools can call the realtime server
    try:
        a = AnalyticsTool()._run(json.dumps({"project":"TOKX","window_minutes":60}))
        b = BlockchainReaderTool()._run(json.dumps({"address":"0xPOOL...","start_block":1234500,"end_block":1234600,"limit":3}))
        return {"analytics_sample": json.loads(a), "reader_sample": json.loads(b)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
