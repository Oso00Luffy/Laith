#include <stdio.h>

int main() {
    // إنشاء متغيرين للعمليات الحسابية
    // a = 20 و b = 7
    int a = 20, b = 7;
    
    printf("=== Mathematical Operations ===\n");
    printf("Number A: %d\n", a);
    printf("Number B: %d\n\n", b);
    
    // ===== العمليات الحسابية (Arithmetic) =====
    printf("--- Arithmetic Operations ---\n");
    
    // الجمع (+): جمع عددين
    // 20 + 7 = 27
    printf("%d + %d = %d\n", a, b, a + b);
    
    // الطرح (-): طرح الثاني من الأول
    // 20 - 7 = 13
    printf("%d - %d = %d\n", a, b, a - b);
    
    // الضرب (*): ضرب عددين
    // 20 × 7 = 140
    printf("%d × %d = %d\n", a, b, a * b);
    
    // القسمة (/): قسمة عدد على آخر
    // مهم! عند قسمة int على int، النتيجة int (يتم تجاهل الكسر)
    // 20 ÷ 7 = 2 (وليس 2.857...) لأن 2 هو الناتج الصحيح فقط
    printf("%d ÷ %d = %d (integer division)\n", a, b, a / b);
    
    // الباقي (%) - Modulus: باقي القسمة
    // 20 ÷ 7 = 2 والباقي 6
    // لأن 7 × 2 = 14 و 20 - 14 = 6
    printf("%d %% %d = %d (remainder)\n", a, b, a % b);
    
    // ===== عمليات المقارنة (Comparison) =====
    // النتيجة دائماً: 1 = صحيح (true)، 0 = خطأ (false)
    printf("\n--- Comparison Operations ---\n");
    
    // أكبر من (>): هل a أكبر من b؟
    // هل 20 > 7؟ نعم → 1 (صحيح)
    printf("%d > %d: %d (1=true, 0=false)\n", a, b, a > b);
    
    // أصغر من (<): هل a أصغر من b؟
    // هل 20 < 7؟ لا → 0 (خطأ)
    printf("%d < %d: %d\n", a, b, a < b);
    
    // يساوي (==): هل a يساوي b؟
    // هل 20 == 7؟ لا → 0 (خطأ)
    printf("%d == %d: %d\n", a, b, a == b);
    
    // لا يساوي (!=): هل a لا يساوي b؟
    // هل 20 != 7؟ نعم → 1 (صحيح)
    printf("%d != %d: %d\n", a, b, a != b);
    
    // ===== العمليات المنطقية (Logical) =====
    printf("\n--- Logical Operations ---\n");
    
    // AND (&&): كلا الشرطين يجب أن يكونا صحيحين
    // هل (20 > 15) و (7 > 5)؟
    // true && true = 1 (صحيح)
    printf("(%d > 15) && (%d > 5): %d\n", a, b, (a > 15) && (b > 5));
    
    // OR (||): أحد الشرطين على الأقل يجب أن يكون صحيحاً
    // هل (20 > 25) أو (7 > 5)؟
    // false || true = 1 (صحيح)
    printf("(%d > 25) || (%d > 5): %d\n", a, b, (a > 25) || (b > 5));
    
    // NOT (!): عكس القيمة المنطقية
    // !(20 == 7) = !(false) = true = 1
    printf("!(%d == %d): %d\n", a, b, !(a == b));
    
    return 0;
}
