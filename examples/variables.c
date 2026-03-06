/*
===============================================
📘 شرح البرنامج - المتغيرات وأنواع البيانات
===============================================

🔹 أنواع البيانات:
   int      → أعداد صحيحة (5, -10, 100)
   float    → أعداد عشرية دقة عادية (5.9, 3.14)
   double   → أعداد عشرية دقة عالية (65.5)
   char     → حرف واحد فقط ('A', 'B')

🔹 إنشاء متغير:
   نوع_البيانات اسم_المتغير = القيمة;
   مثال: int age = 15;

🔹 طباعة المتغيرات:
   %d  → عدد صحيح (int)
   %f  → عدد عشري (float/double)
   %.2f → عدد عشري بمنزلتين
   %c  → حرف (char)

===============================================
*/

#include <stdio.h>

int main() {
    int age = 15;
    float height = 5.9;
    double weight = 65.5;
    char grade = 'A';
    
    printf("=== Personal Information ===\n");
    printf("Age: %d years\n", age);
    printf("Height: %.2f feet\n", height);
    printf("Weight: %.1f lbs\n", weight);
    printf("Grade: %c\n", grade);
    
    return 0;
}
