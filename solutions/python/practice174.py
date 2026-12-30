# Problem: Decorators 2 - Name Directory
# Source: https://www.hackerrank.com/challenges/decorators-2-name-directory/problem
# Difficulty: Easy
# Note: Sorts people by age and formats their names with Mr. or Ms. using a decorator.
def person_lister(f):
    """Sort people by age and apply formatter f to each entry."""
    def inner(people):
        people.sort(key=lambda x: int(x[2]))
        return [f(p) for p in people]
    return inner
    
@person_lister
def name_format(person):
    """Return a person's name with the appropriate title."""
    return ("Mr. " if person[3] == "M" else "Ms. ") + person[0] + " " + person[1]

if __name__ == '__main__':
    people = [input().split() for i in range(int(input()))]
    print(*name_format(people), sep='\n')
