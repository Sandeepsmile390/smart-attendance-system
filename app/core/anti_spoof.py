import numpy as np

def is_live(frames):
    if len(frames) < 3:
        return False

    diffs = []
    for i in range(1, len(frames)):
        diffs.append(np.mean(np.abs(frames[i] - frames[i - 1])))

    return sum(diffs) / len(diffs) > 2