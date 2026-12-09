"""Typer CLI for GraphForge KG enforcing [INV-STDOUT-JSON]."""

from __future__ import annotations

import json

import typer

from graphforge_kg.api.app import STANDARD_PRICE_USD, STANDARD_PRICE_ZAR_CENTS
from graphforge_kg.domain.engine import evaluate_payload

app = typer.Typer(help="GraphForge KG sovereign CLI")


@app.command()
def doctor() -> None:
    """Emit deterministic JSON health receipt."""
    typer.echo(json.dumps({"service": "graphforge_kg", "status": "ok", "license": "MIT"}))


@app.command()
def pricing() -> None:
    """Emit integer ZAR-cent pricing corridor."""
    typer.echo(
        json.dumps(
            {
                "service": "graphforge_kg",
                "standard_monthly_zar_cents": STANDARD_PRICE_ZAR_CENTS,
                "standard_monthly_usd": STANDARD_PRICE_USD,
            }
        )
    )


@app.command()
def evaluate(payload_json: str = "{}") -> None:
    """Evaluate a JSON payload through the domain engine."""
    data = json.loads(payload_json)
    typer.echo(json.dumps(evaluate_payload(data)))
