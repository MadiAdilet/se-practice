# Smart Campus Room Availability Checker

Use Python 3.8 or newer. No dependencies to install. Run these commands from the repository root.

```sh
cd week-13/app
python3 -m unittest -v
python3 checker.py 11:30 121
```

The checker uses fictional room A-101, current time 09:00 and bookings 10:00–11:00
and 14:00–15:00. Pass `--blocked` to simulate a blocked room. Each request prints
a reason code and a message.
