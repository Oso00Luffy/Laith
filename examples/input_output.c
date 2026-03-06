/*
===============================================
📘 شرح البرنامج - الإدخال والإخراج
===============================================

🔹 printf → الإخراج (طباعة على الشاشة)
   printf("Enter age: ");

🔹 scanf → الإدخال (قراءة من المستخدم)
   scanf("%d", &age);
   
   ⚠️ مهم: علامة & قبل اسم المتغير!
   scanf تحتاج عنوان المتغير لتخزين القيمة

🔹 رموز التنسيق:
   %d  → عدد صحيح
   %f  → عدد عشري
   %c  → حرف
   %s  → نص

🔹 ملاحظة مهمة:
   عند قراءة char، استخدم مسافة قبل %c
   scanf(" %c", &grade);
   لتجاهل Enter المتبقي من الإدخال السابق

===============================================
*/

#include <stdio.h>

int main() {
    int age;
    float salary;
    char grade;
    
    printf("=== Personal Information Form ===\n");
    
    printf("Enter your age: ");
    scanf("%d", &age);
    
    printf("Enter your salary: ");
    scanf("%f", &salary);
    
    printf("Enter your grade (A-F): ");
    scanf(" %c", &grade);
    
    printf("\n=== Your Information ===\n");
    printf("Age: %d years\n", age);
    printf("Salary: %.2f\n", salary);
    printf("Grade: %c\n", grade);
    
    return 0;
}
