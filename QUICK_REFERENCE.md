# C Programming Quick Reference Guide

A quick reference for the most important C programming syntax and concepts.

## Basic Structure

```c
#include <stdio.h>

int main() {
    // Your code here
    return 0;
}
```

## Data Types

| Type | Size | Example |
|------|------|---------|
| `int` | Integer | `int age = 15;` |
| `float` | Decimal | `float height = 5.8;` |
| `double` | More precise decimal | `double price = 19.99;` |
| `char` | Single character | `char grade = 'A';` |

## Variables

```c
int age = 15;           // Declare and initialize
int count;              // Declare only
count = 10;             // Initialize later
```

## Input/Output

```c
#include <stdio.h>

printf("Hello\n");              // Print text
printf("Age: %d\n", age);       // Print variable
scanf("%d", &age);              // Get user input (remember & !)
scanf("%s", name);              // Get string (NO & for strings!)
```

## Format Specifiers

| Specifier | Meaning |
|-----------|---------|
| `%d` | Integer |
| `%f` | Float |
| `%.2f` | Float with 2 decimals |
| `%c` | Character |
| `%s` | String |

## Operators

### Arithmetic
```c
a + b       // Addition
a - b       // Subtraction
a * b       // Multiplication
a / b       // Division
a % b       // Modulo (remainder)
```

### Comparison
```c
a == b      // Equal to
a != b      // Not equal to
a < b       // Less than
a > b       // Greater than
a <= b      // Less than or equal
a >= b      // Greater than or equal
```

### Logical
```c
(a > 5) && (b < 10)     // AND
(a > 5) || (b < 10)     // OR
!(a > 5)                // NOT
```

## Control Structures

### if Statement
```c
if (age >= 18) {
    printf("You are an adult\n");
}
```

### if...else Statement
```c
if (score >= 90) {
    printf("Grade: A\n");
} else {
    printf("Not an A\n");
}
```

### if...else if...else
```c
if (score >= 90) {
    printf("Grade: A\n");
} else if (score >= 80) {
    printf("Grade: B\n");
} else if (score >= 70) {
    printf("Grade: C\n");
} else {
    printf("Grade: F\n");
}
```

## Loops

### while Loop
```c
int i = 1;
while (i <= 10) {
    printf("%d\n", i);
    i++;
}
```

### for Loop
```c
for (int i = 1; i <= 10; i++) {
    printf("%d\n", i);
}
```

### do...while Loop
```c
int i = 1;
do {
    printf("%d\n", i);
    i++;
} while (i <= 10);
```

### Loop Control
```c
break;      // Exit the loop
continue;   // Skip to next iteration
```

## Functions

### Function Definition
```c
int add(int a, int b) {
    int result = a + b;
    return result;
}
```

### Calling Functions
```c
int sum = add(5, 3);    // sum is now 8
```

### Function Without Return Value
```c
void greet(char name[]) {
    printf("Hello, %s!\n", name);
}

// Call it:
greet("Laith");
```

## Arrays

### Declaring an Array
```c
int numbers[5];                     // Array of 5 integers
int scores[5] = {10, 20, 30, 40, 50}; // With values
```

### Accessing Array Elements
```c
numbers[0] = 100;       // Set first element
printf("%d\n", numbers[0]); // Print first element
```

### Looping Through Arrays
```c
for (int i = 0; i < 5; i++) {
    printf("%d\n", numbers[i]);
}
```

## Strings

### Declaring a String
```c
char name[50];          // Empty string
char greeting[20] = "Hello"; // With value
```

### Getting String Input
```c
scanf("%s", name);      // Note: NO & for strings!
```

### Printing Strings
```c
printf("Name: %s\n", name);
```

### String Functions (need #include <string.h>)
```c
strlen(name);           // Length of string
strcpy(dest, source);   // Copy string
strcat(str1, str2);     // Combine strings
strcmp(str1, str2);     // Compare strings
```

## Common Mistakes & How to Fix Them

### ❌ Forgetting { }
```c
// Wrong:
if (age > 18)
    printf("Adult\n");
    printf("Another line\n");  // This runs always!

// Right:
if (age > 18) {
    printf("Adult\n");
}
```

### ❌ Using = instead of ==
```c
// Wrong:
if (age = 18) { }   // This sets age to 18!

// Right:
if (age == 18) { }  // This compares age with 18
```

### ❌ Forgetting & in scanf()
```c
// Wrong:
scanf("%d", age);   // Missing &

// Right:
scanf("%d", &age);  // With &
```

### ❌ Using & in scanf() for strings
```c
// Wrong:
scanf("%s", &name); // Extra &

// Right:
scanf("%s", name);  // No & for strings
```

### ❌ Infinite Loop
```c
// Wrong:
while (i <= 10) {
    printf("%d\n", i);
    // i never increases!
}

// Right:
while (i <= 10) {
    printf("%d\n", i);
    i++;  // Increment i
}
```

## Comments

```c
// Single line comment

/* Multi-line
   comment
   example */
```

## Escape Sequences

| Sequence | Meaning |
|----------|---------|
| `\n` | New line |
| `\t` | Tab |
| `\\` | Backslash |
| `\"` | Double quote |
| `\'` | Single quote |

## Practice Tips

1. **Memorize the basics**: Variable declaration, if/else, loops, functions
2. **Practice typing**: Type code by hand, don't copy-paste
3. **Test your code**: Compilation and run errors teach you!
4. **Modify examples**: Change values and see what happens
5. **Write small programs**: Combine what you've learned
6. **Debug**: Use printf() to print variable values

---

Keep this guide handy while coding! 📝
