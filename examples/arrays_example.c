#include <stdio.h>

int main() {
    printf("=== Array Examples ===\n");
    
    // ===== المصفوفات (Arrays) =====
    // المصفوفة: مجموعة من القيم من نفس النوع
    // بدلاً من: int score1, score2, score3, score4, score5
    // نستخدم: int scores[5]
    
    // إنشاء مصفوفة من 5 أعداد صحيحة
    // التركيب: نوع_البيانات اسم_المصفوفة[الحجم] = {القيم};
    int scores[5] = {85, 90, 78, 92, 88};
    //              [0] [1] [2] [3] [4]  ← الفهرس (index)
    // ملاحظة مهمة: الفهرس يبدأ من 0 وليس 1!
    // scores[0] = 85
    // scores[1] = 90
    // scores[2] = 78
    // scores[3] = 92
    // scores[4] = 88
    
    printf("Your test scores:\n");
    // استخدام حلقة for للوصول لكل عناصر المصفوفة
    for (int i = 0; i < 5; i++) {
        // في كل دورة:
        // i = 0: يطبع scores[0] = 85
        // i = 1: يطبع scores[1] = 90
        // وهكذا...
        // i + 1: لأننا نريد أن نطبع "Test 1" وليس "Test 0"
        printf("Test %d: %d\n", i + 1, scores[i]);
    }
    
    printf("\n");
    
    // ===== مصفوفة ثنائية الأبعاد =====
    // لتخزين عدة نصوص (strings)
    // التركيب: char اسم[عدد_النصوص][طول_كل_نص]
    // [3]: لدينا 3 أسماء
    // [50]: كل اسم يمكن أن يكون حتى 50 حرف
    char names[3][50] = {"Laith", "Ali", "Fatima"};
    //                    [0]      [1]    [2]  ← الفهرس
    
    printf("Students:\n");
    for (int i = 0; i < 3; i++) {
        // names[i]: يأخذ النص الموجود في الفهرس i
        // i = 0: names[0] = "Laith"
        // i = 1: names[1] = "Ali"
        // i = 2: names[2] = "Fatima"
        printf("%d. %s\n", i + 1, names[i]);
    }
    
    return 0;
}
