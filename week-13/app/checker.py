"""Check availability for the fictional Smart Campus room A-101."""

import argparse
import re
from typing import NamedTuple


class Result(NamedTuple):
    code: str
    message: str


def minutes(clock):
    if not re.fullmatch(r"(?:[01][0-9]|2[0-3]):[0-5][0-9]", clock):
        return None
    hours, minutes_part = map(int, clock.split(":"))
    return hours * 60 + minutes_part


BOOKINGS = ((minutes("10:00"), minutes("11:00")),
            (minutes("14:00"), minutes("15:00")))


def check(start_time, duration, *, now="09:00", blocked=False, bookings=BOOKINGS):
    start = minutes(start_time)
    current = minutes(now)
    if start is None or current is None or type(duration) is not int or duration <= 0:
        return Result("invalid_time", "Enter a valid start time and a positive duration.")
    end = start + duration
    if end > 24 * 60:
        return Result("invalid_time", "Choose a booking that ends on the same day.")
    if start <= current:
        return Result("past_time", "Choose a start time after the current time.")
    if duration > 120:
        return Result("too_long", f"You entered {duration} minutes. Choose a duration of 120 minutes or less.")
    if blocked:
        return Result("room_blocked", "Room A-101 is blocked.")
    if any(start < booked_end and end > booked_start for booked_start, booked_end in bookings):
        return Result("overlap", "Room A-101 already has a booking during that interval.")
    return Result("available", "Room A-101 is available.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("start", help="Request start, HH:MM")
    parser.add_argument("duration", type=int, help="Duration in minutes")
    parser.add_argument("--blocked", action="store_true")
    args = parser.parse_args()
    result = check(args.start, args.duration, blocked=args.blocked)
    print(f"{result.code}: {result.message}")


if __name__ == "__main__":
    main()
