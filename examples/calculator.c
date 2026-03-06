#include <stdio.h>

int main() {
    // ===== برنامج آلة حاسبة بسيطة =====
    // يجمع بين: الإدخال، الشروط، العمليات الحسابية
    
    // إنشاء ثلاث متغيرات:
    int num1;    // العدد الأول
    int num2;    // العدد الثاني
    int choice;  // اختيار المستخدم للعملية
    
    printf("=== Simple Calculator ===\n");
    
    // ===== الخطوة 1: قراءة العددين =====
    printf("Enter first number: ");
    scanf("%d", &num1);  // تخزين الإدخال في num1
    
    printf("Enter second number: ");
    scanf("%d", &num2);  // تخزين الإدخال في num2
    
    // ===== الخطوة 2: إظهار القائمة =====
    printf("\nChoose operation:\n");
    printf("1. Add\n");       // الجمع
    printf("2. Subtract\n");  // الطرح
    printf("3. Multiply\n");  // الضرب
    printf("4. Divide\n");    // القسمة
    printf("Enter your choice (1-4): ");
    scanf("%d", &choice);  // قراءة الاختيار
    
    // ===== الخطوة 3: تنفيذ العملية حسب الاختيار =====
    
    // إذا اختار 1 (جمع)
    if (choice == 1) {
        // حساب num1 + num2 وطباعة النتيجة
        printf("Result: %d + %d = %d\n", num1, num2, num1 + num2);
    } 
    // إذا اختار 2 (طرح)
    else if (choice == 2) {
        // حساب num1 - num2 وطباعة النتيجة
        printf("Result: %d - %d = %d\n", num1, num2, num1 - num2);
    } 
    // إذا اختار 3 (ضرب)
    else if (choice == 3) {
        // حساب num1 * num2 وطباعة النتيجة
        printf("Result: %d × %d = %d\n", num1, num2, num1 * num2);
    } 
    // إذا اختار 4 (قسمة)
    else if (choice == 4) {
        // مهم! يجب فحص القسمة على صفر أولاً
        // القسمة على صفر خطأ رياضي وتسبب crash للبرنامج
        if (num2 != 0) {
            // إذا num2 لا يساوي 0، نفذ القسمة
            printf("Result: %d ÷ %d = %d\n", num1, num2, num1 / num2);
        } else {
            // إذا num2 = 0، اطبع رسالة خطأ
            printf("Error: Cannot divide by zero!\n");
        }
    } 
    // إذا لم يختر 1 أو 2 أو 3 أو 4 (اختيار خاطئ)
    else {
        printf("Invalid choice!\n");
    }
    
    return 0;
}
