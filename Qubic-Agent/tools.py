import os
import requests
from langchain.tools import BaseTool
from pydantic import BaseModel
from typing import Optional, Any, Dict, List

REALTIME = os.getenv("REALTIME_SERVER_URL", "http://localhost:3000")
EXPLORER_BASE = os.getenv("EXPLORER_BASE_URL", "https://explorer.qubic/tx/")

class AnalyticsRequest(BaseModel):
    project: str
    window_minutes: int = 60

class BlockchainReaderRequest(BaseModel):
    address: str
    start_block: int
    end_block: int
    event_type: Optional[str] = "Transfer"
    limit: int = 8

# Tool: analytics_tool
class AnalyticsTool(BaseTool):
    name = "analytics_tool"
    description = ("Call /analytics/query to get tvl_now, tvl_prev, pct_change, "
                   "top_transfers[], pool_address, est_slippage_for_X. Input: JSON with project and window_minutes.")

    def _run(self, query: str) -> str:
        # query expected as JSON string or 'project:window'
        try:
            import json
            data = json.loads(query)
        except Exception:
            # simple parse fallback: "TOKX:30"
            try:
                project, minutes = query.split(":")
                data = {"project": project.strip(), "window_minutes": int(minutes)}
            except Exception:
                return "ERROR: analytics_tool received unparseable input."

        resp = requests.post(f"{REALTIME}/analytics/query", json=data, timeout=10)
        if resp.status_code != 200:
            return f"ERROR: analytics call failed: {resp.status_code} {resp.text}"
        return resp.text

    async def _arun(self, query: str) -> str:
        return self._run(query)

# Tool: blockchain_reader
class BlockchainReaderTool(BaseTool):
    name = "blockchain_reader"
    description = ("Read summarized txs from the chain. Input as JSON: "
                   "{address, start_block, end_block, event_type, limit}")

    def _run(self, query: str) -> str:
        import json
        try:
            data = json.loads(query)
        except Exception:
            return "ERROR: blockchain_reader expects JSON input."

        resp = requests.post(f"{REALTIME}/blockchain_reader", json=data, timeout=15)
        if resp.status_code != 200:
            return f"ERROR: blockchain_reader failed: {resp.status_code} {resp.text}"
        return resp.text

    async def _arun(self, query: str) -> str:
        return self._run(query)

# Tool: notifier (no-code notifications)
class NotifierTool(BaseTool):
    name = "notifier"
    description = "Send a notification via configured webhook. Input: JSON {channel, message}."

    def _run(self, query: str) -> str:
        import json
        try:
            data = json.loads(query)
        except Exception:
            return "ERROR: notifier expects JSON input."

        webhook = os.getenv("NOTIFIER_WEBHOOK_URL")
        if not webhook:
            return "ERROR: Notifier not configured."

        resp = requests.post(webhook, json={"text": data.get("message", "")}, timeout=5)
        if resp.status_code in (200, 204):
            return "OK"
        return f"ERROR: notifier failed: {resp.status_code} {resp.text}"

    async def _arun(self, query: str) -> str:
        return self._run(query)

# Tool: prepare_multisig_tx
class TxPreparerTool(BaseTool):
    name = "prepare_multisig_tx"
    description = ("Prepare an unsigned multisig tx. Input JSON: {action: 'pause_lp'|'add_liquidity'|'other', params: {...}}. "
                   "Returns unsigned tx JSON and human steps. DOES NOT BROADCAST.")

    def _run(self, query: str) -> str:
        import json
        try:
            data = json.loads(query)
        except Exception:
            return "ERROR: prepare_multisig_tx expects JSON."

        action = data.get("action")
        params = data.get("params", {})
        # Hackathon: produce a simulated unsigned tx JSON
        unsigned_tx = {
            "to": params.get("target_contract", "0xPOOL..."),
            "data": f"0xSIMULATED_{action}",
            "value": params.get("value", 0)
        }
        steps = [
            "1) Review the unsigned TX JSON and confirm params.",
            "2) Upload unsigned tx to your multisig UI (e.g., Gnosis) for signatures.",
            "3) After quorum, broadcast the signed transaction from the multisig."
        ]
        out = {"unsigned_tx": unsigned_tx, "instructions": steps}
        return json.dumps(out)

    async def _arun(self, query: str) -> str:
        return self._run(query)
