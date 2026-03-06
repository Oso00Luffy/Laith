#include <stdio.h>
#include <string.h>  // مكتبة للتعامل مع النصوص (strings)

int main() {
    // ===== النصوص (Strings) في C =====
    // النص في C هو مصفوفة من الأحرف (char array)
    // ينتهي دائماً بحرف خاص '\0' (null terminator)
    
    // إنشاء متغيرات نصية (مصفوفات من الأحرف)
    char name[50];  // يمكن تخزين اسم حتى 49 حرف (+1 لـ \0)
    char city[50];  // يمكن تخزين مدينة حتى 49 حرف
    int age;        // العمر (عدد صحيح)
    
    printf("=== Personal Profile ===\n");
    
    // ===== قراءة نص من المستخدم =====
    printf("Enter your name: ");
    // %s: لقراءة نص (string)
    // ملاحظة: لا نضع & قبل اسم المصفوفة!
    // لأن اسم المصفوفة نفسه هو العنوان
    scanf("%s", name);
    // تحذير: scanf("%s") تقرأ حتى أول مسافة فقط!
    // إذا كتبت "Ali Ahmed"، ستقرأ "Ali" فقط
    
    printf("Enter your city: ");
    scanf("%s", city);
    
    printf("Enter your age: ");
    scanf("%d", &age);  // هنا نضع & لأنه int وليس مصفوفة
    
    // ===== طباعة المعلومات =====
    printf("\n=== Profile Summary ===\n");
    printf("Name: %s\n", name);  // %s لطباعة نص
    printf("City: %s\n", city);
    printf("Age: %d\n", age);
    
    // ===== استخدام دالة strlen =====
    // strlen: دالة من مكتبة string.h
    // ترجع طول النص (عدد الأحرف)
    // %lu: لطباعة unsigned long (نوع البيانات الذي ترجعه strlen)
    printf("Name Length: %lu characters\n", strlen(name));
    
    // ===== طباعة رسالة كاملة =====
    printf("\nFull Message:\n");
    // يمكن استخدام عدة متغيرات في printf واحدة
    // %s, %d, %s يتم استبدالها بالترتيب: name, age, city
    printf("My name is %s and I am %d years old from %s.\n", name, age, city);
    
    return 0;
}
