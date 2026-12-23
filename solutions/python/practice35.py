# Problem: Grading Students
# Source: https://www.hackerrank.com/challenges/grading/problem
# Difficulty: Easy
# Note: Rounds student grades up to the next multiple of 5 when the difference is less than 3, provided the grade is at least 38.

def gradingStudents(grades):
    """Rounds grades to the nearest higher multiple of 5 if the
    difference is less than 3. Grades of 40 or below remain unchanged.
"""
    arr = []
    for grade in grades:
        if grade <= 40:
            arr.append(grade)
            continue
        rounded = False
        for i in range(grade, grade+3):
            if i % 5 == 0:
                if i - grade <= 3:
                    arr.append(i)
                    rounded = True
                    break
        if not rounded:
            arr.append(grade)
    return arr

print(gradingStudents([73, 67, 38, 33]))
