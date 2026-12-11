RATES = {"studio": 1200}


class RateUnavailable(Exception):
    """The selected room has no active price."""


def quote(room, hours):
    rate = RATES.get(room)
    if rate is None:
        raise RateUnavailable
    return hours * rate
