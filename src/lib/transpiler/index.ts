import { toArray, toString } from "$lib/transpiler/parser";
import transpiler from "$lib/transpiler/transpiler";
import validator from "$lib/transpiler/validator";

const pastPaperPseudocode = `// 2020 Sample assessment materials J277/02

// Question 2(a)
num1 = int(input("enter first number"))
num2 = int(input("enter second number"))
if num1 > num2 then
  print(num1)
else
  print(num2)
endif

// Question 2(b)
do
  number = int(input())
  print(number * 2)
until number < 0

// Question 7
radius = 0
area = 0.0
radius = float(input("Enter radius"))
if radius < 1 OR radius > 30 then
  print("Sorry, that radius is invalid")
else
  area = 3.142 * (radius ^ 2)
  print (area)
endif

// Question 8(b)(i)
mins = int(input("Enter minutes played: "))
if mins < 0 or mins > 300 then
  print ("Invalid input")
endif

// Question 8(e)
x = 15
y = 0
while x > 0
  y = y + 1
  x = x - y
endwhile
print(y)

// Question 8(f)
valid = false
while(valid == false)
  gameName = input("Enter the game name")
  if (gameName.length > 0) AND (gameName.length < 20)
    gamesPlayed = gameName.upper
    valid = true
    print("Valid game name")
  else
    print("Game name is not valid")
  endif
endwhile

// Question 8(g)(ii)
function totalMins(hours, minutes)
  total = (hours * 60) + mins
  return total
endfunction
hours = int(input("Please enter number of hours played"))
minutes = int(input("Please enter number of minutes played"))
finalTotal = totalMins(hours, minutes)
print (finalTotal)

// Question 8(g)(iii)
minutes = int(input("Enter minutes played"))
if minutes > 120
  print "You played games for too long!"
else
  print "You are under your time limit!"
endif`;

type Result<T> = { success: true; data: T } | { success: false; error: Error };

function pseudocode2python(pseudocode: string): Result<string> {
    const PSEUDOARRAY = toArray(pseudocode);
    const ERROR = validator(PSEUDOARRAY);

    if (ERROR === "") {
        const PYTHONARRAY = transpiler(PSEUDOARRAY);
        return { success: true, data: toString(PYTHONARRAY) };
    } else {
        const error = new Error(ERROR);
        return { success: false, error: error };
    }
}

export default {
    pseudocode2python,
    pastPaperPseudocode
};
