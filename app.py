import os

from flask import Flask, jsonify, render_template, request

from calculator import calculate, format_result
from database import (
    initialize_database,
    save_calculation,
    get_calculation_history,
    delete_calculation,
    clear_calculation_history,
)

app = Flask(__name__)
app.config["SECRET_KEY"] = os.environ.get("SECRET_KEY", "dev-only-change-in-production")
app.config["TEMPLATES_AUTO_RELOAD"] = True
app.config["SEND_FILE_MAX_AGE_DEFAULT"] = 0
initialize_database()


def _is_missing(value) -> bool:
    return value is None or (isinstance(value, str) and value.strip() == "")


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/calculate", methods=["POST"])
def perform_calculation():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "A valid JSON request is required."}), 400

    first_number = data.get("first_number")
    second_number = data.get("second_number")
    operator = data.get("operator")

    if _is_missing(first_number) or _is_missing(second_number) or _is_missing(operator):
        return jsonify({"error": "All calculation fields are required."}), 400

    try:
        if isinstance(first_number, bool) or isinstance(second_number, bool):
            raise ValueError("Boolean values are not valid numbers.")

        result = calculate(first_number, second_number, operator)
        result_string = format_result(result)

        save_calculation(
            first_number,
            second_number,
            operator,
            result_string,
        )

        return jsonify({
            "success": True,
            "first_number": str(first_number),
            "second_number": str(second_number),
            "operator": operator,
            "result": result_string
        }), 200

    except (ValueError, ZeroDivisionError) as error:
        return jsonify({
            "success": False,
            "error": str(error)
        }), 400


@app.route("/api/history", methods=["GET"])
def calculation_history():
    history = get_calculation_history()
    return jsonify({
        "success": True,
        "history": history
    }), 200


@app.route("/api/history/<int:calculation_id>", methods=["DELETE"])
def remove_calculation(calculation_id):
    deleted = delete_calculation(calculation_id)
    if not deleted:
        return jsonify({
            "success": False,
            "error": "Calculation not found."
        }), 404
    return jsonify({
        "success": True,
        "message": "Calculation deleted."
    }), 200


@app.route("/api/history", methods=["DELETE"])
def remove_all_calculations():
    clear_calculation_history()
    return jsonify({
        "success": True,
        "message": "Calculation history cleared."
    }), 200


if __name__ == "__main__":
    app.run(debug=False)
