def calculate_priority(data):
    score = 0

    if data.pregnant > 0:
        score += 5
    if data.elderly > 0:
        score += 3
    if data.children > 0:
        score += 2
    if data.total_people >= 5:
        score += 2

    water_levels = {
        "ankle": 1,
        "knee": 2,
        "waist": 4,
        "chest": 6
    }

    score += water_levels.get(data.water_level.lower(), 0)

    if score >= 13:
        severity = "RED"
    elif score >= 9:
        severity = "ORANGE"
    elif score >= 5:
        severity = "YELLOW"
    else:
        severity = "GREEN"

    return score, severity

