
from decimal import Decimal, InvalidOperation


def calculate(first_number, second_number, operator):
    """
    Perform a mathematical calculation.

    Args:
        first_number: First number.
        second_number: Second number.
        operator: Mathematical operator.

    Returns:
        The calculated result.
    """

    try:
        first = Decimal(str(first_number))
        second = Decimal(str(second_number))

        if not first.is_finite() or not second.is_finite():
            raise ValueError("Numbers must be finite.")

        if operator == "+":
            result = first + second

        elif operator == "-":
            result = first - second

        elif operator == "*":
            result = first * second

        elif operator == "/":
            if second == 0:
                raise ZeroDivisionError("Cannot divide by zero.")

            result = first / second

        else:
            raise ValueError("Unsupported mathematical operator.")

        return result

    except InvalidOperation:
        raise ValueError("Invalid number provided.")


def format_result(result):
    """Format a Decimal result for display and storage."""
    result_string = format(result, "f")
    if "." in result_string:
        result_string = result_string.rstrip("0").rstrip(".")
    return result_string
