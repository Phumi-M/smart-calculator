import os
import sqlite3
from datetime import datetime, timezone
from pathlib import Path

_DEFAULT_DATABASE = Path(__file__).parent / "database" / "calculator.db"
DATABASE_PATH = Path(os.environ.get("DATABASE_PATH", _DEFAULT_DATABASE))


def get_connection():
    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def initialize_database():
    DATABASE_PATH.parent.mkdir(parents=True, exist_ok=True)

    with get_connection() as connection:
        connection.execute("""
            CREATE TABLE IF NOT EXISTS calculation_history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                first_number TEXT NOT NULL,
                second_number TEXT NOT NULL,
                operator TEXT NOT NULL,
                result TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
        """)


def save_calculation(first_number, second_number, operator, result):
    timestamp = datetime.now(timezone.utc).isoformat()

    with get_connection() as connection:
        cursor = connection.execute("""
            INSERT INTO calculation_history (
                first_number,
                second_number,
                operator,
                result,
                created_at
            )
            VALUES (?, ?, ?, ?, ?)
        """, (
            str(first_number),
            str(second_number),
            operator,
            str(result),
            timestamp
        ))

        return cursor.lastrowid


def get_calculation_history():
    with get_connection() as connection:
        rows = connection.execute("""
            SELECT *
            FROM calculation_history
            ORDER BY id DESC
        """).fetchall()

        return [dict(row) for row in rows]


def delete_calculation(calculation_id):
    with get_connection() as connection:
        cursor = connection.execute("""
            DELETE FROM calculation_history
            WHERE id = ?
        """, (calculation_id,))

        return cursor.rowcount > 0


def clear_calculation_history():
    with get_connection() as connection:
        connection.execute("DELETE FROM calculation_history")
