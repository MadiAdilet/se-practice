import unittest

from checker import BOOKINGS, check


class AvailabilityTest(unittest.TestCase):
    def test_C1_zero_duration(self):
        self.assertEqual(check("11:30", 0).code, "invalid_time")

    def test_C2_maximum_duration_is_available(self):
        self.assertEqual(check("11:30", 120).code, "available")

    def test_C3_121_minutes_explains_limit_and_correction(self):
        result = check("11:30", 121)
        self.assertEqual(result.code, "too_long")
        self.assertEqual(
            result.message,
            "You entered 121 minutes. Choose a duration of 120 minutes or less.",
        )

    def test_C4_overlap(self):
        self.assertEqual(check("10:30", 60).code, "overlap")

    def test_C5_blocked_room(self):
        self.assertEqual(check("11:30", 60, blocked=True).code, "room_blocked")

    def test_C6_adjacent_interval(self):
        self.assertEqual(check("13:00", 60).code, "available")

    def test_C7_bookings_remain_unchanged(self):
        bookings = list(BOOKINGS)
        original = [(600, 660), (840, 900)]
        for start, duration, blocked in (
            ("11:30", 0, False),
            ("11:30", 120, False),
            ("11:30", 121, False),
            ("10:30", 60, False),
            ("11:30", 60, True),
            ("13:00", 60, False),
        ):
            check(start, duration, blocked=blocked, bookings=bookings)
        self.assertEqual(bookings, original)

    def test_start_must_be_in_the_future(self):
        self.assertEqual(check("09:00", 60).code, "past_time")
