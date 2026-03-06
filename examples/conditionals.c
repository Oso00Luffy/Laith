/*
===============================================
📘 شرح البرنامج - الشروط (if/else)
===============================================

🔹 التركيب:
   if (شرط) {
       // الكود إذا الشرط صحيح
   } else if (شرط آخر) {
       // الكود إذا الشرط الثاني صحيح
   } else {
       // الكود إذا كل الشروط خطأ
   }

🔹 رموز المقارنة:
   ==  يساوي
   !=  لا يساوي
   >   أكبر من
   <   أصغر من
   >=  أكبر من أو يساوي
   <=  أصغر من أو يساوي

🔹 كيف يعمل:
   البرنامج يفحص الشروط بالترتيب
   عند إيجاد شرط صحيح، ينفذه ويتوقف
   لا يفحص الشروط التالية

===============================================
*/

#include <stdio.h>

int main() {
    int score;
    
    printf("=== Grade Calculator ===\n");
    printf("Enter your score (0-100): ");
    scanf("%d", &score);
    
    if (score >= 90) {
        printf("Grade: A (Excellent!)\n");
    } else if (score >= 80) {
        printf("Grade: B (Good!)\n");
    } else if (score >= 70) {
        printf("Grade: C (Average)\n");
    } else if (score >= 60) {
        printf("Grade: D (Needs Improvement)\n");
    } else {
        printf("Grade: F (Failed)\n");
    }
    
    if (score >= 60) {
        printf("Status: PASS\n");
    } else {
        printf("Status: FAIL\n");
    }
    
    return 0;
}
