from datetime import datetime, timedelta
from typing import Tuple


def schedule_review(
    quality: int,
    repetitions: int,
    ef: float,
    interval: int,
) -> Tuple[int, float, int, datetime]:
    if quality < 3:
        repetitions = 0
        interval = 1
    else:
        if repetitions == 0:
            interval = 1
        elif repetitions == 1:
            interval = 6
        else:
            interval = round(interval * ef)
        repetitions += 1

    ef = ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    ef = max(1.3, ef)

    next_review = datetime.utcnow() + timedelta(days=interval)
    return repetitions, ef, interval, next_review
