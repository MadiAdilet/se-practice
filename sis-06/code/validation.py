from urllib.parse import parse_qs


def parse_quote(query):
    """Return the room and duration, or raise ValueError for invalid input."""
    fields = parse_qs(query, keep_blank_values=True, max_num_fields=2)
    if fields.keys() != {"room", "hours"} or any(len(values) != 1 for values in fields.values()):
        raise ValueError("Expected one room and one hours value")

    room = fields["room"][0]
    hours = fields["hours"][0]
    if room not in {"studio", "hall"} or not (hours.isascii() and hours.isdecimal()):
        raise ValueError("Invalid room or hours")
    duration = int(hours)
    if not 1 <= duration <= 10 or hours != str(duration):
        raise ValueError("Expected canonical hours 1 through 10")
    return room, duration
