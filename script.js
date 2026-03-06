// Language Management
let currentLanguage = 'en';

function updateDataAttributes() {
    // Update all data elements
    const elements = document.querySelectorAll('[data-en][data-ar]');
    elements.forEach(el => {
        el.textContent = el.getAttribute(`data-${currentLanguage}`);
    });
    
    // Update placeholder attributes
    const placeholders = document.querySelectorAll('[data-placeholder-en][data-placeholder-ar]');
    placeholders.forEach(el => {
        el.placeholder = el.getAttribute(`data-placeholder-${currentLanguage}`);
    });
}

function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'ar' : 'en';
    
    // Update HTML lang attribute
    document.getElementById('htmlElement').lang = currentLanguage;
    
    // Update all data elements and placeholders
    updateDataAttributes();
    
    // Update language button states
    document.getElementById('enBtn').classList.toggle('active');
    document.getElementById('arBtn').classList.toggle('active');
    
    // Update lesson content if modal is open
    if (document.getElementById('lessonModal').style.display !== 'none') {
        const currentLesson = document.getElementById('lessonContent').getAttribute('data-lesson');
        if (currentLesson) {
            if (currentLesson.startsWith('exercise_')) {
                const exerciseNum = parseInt(currentLesson.split('_')[1]);
                loadExercise(exerciseNum);
            } else if (currentLesson.startsWith('example_')) {
                const filename = currentLesson.replace('example_', '');
                loadExample(filename);
            } else if (currentLesson.startsWith('puzzle_')) {
                const puzzleNum = parseInt(currentLesson.split('_')[1]);
                loadPuzzle(puzzleNum);
            } else {
                loadLesson(currentLesson);
            }
        }
    }
    
    // Save preference
    localStorage.setItem('language', currentLanguage);
}

// Load saved language preference on page load
window.addEventListener('load', function() {
    const savedLanguage = localStorage.getItem('language') || 'en';
    if (savedLanguage !== currentLanguage) {
        toggleLanguage();
    }
});

// Navigation functionality
function showSection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => section.classList.remove('active'));

    // Show selected section
    document.getElementById(sectionId).classList.add('active');

    // Update active button
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

// Simplified Lesson Content for University Exam Focus
const lessonContent = {
    lesson1: {
        titleEn: "Introduction to C Programming",
        titleAr: "مقدمة إلى برمجة C",
        contentEn: `
            <div class="lesson-details">
                <h2>Lesson 1: Introduction to C Programming</h2>
                
                <h3>What is C?</h3>
                <p>C is a simple programming language used for:</p>
                <ul>
                    <li>Operating systems</li>
                    <li>Embedded systems</li>
                    <li>Game development</li>
                </ul>

                <h3>Your First Program: Hello World</h3>
                <div class="code-example">
#include &lt;stdio.h&gt;

int main() {
    printf("Hello, World!\\n");
    return 0;
}
                </div>

                <h3>Remember These 5 Parts:</h3>
                <ul>
                    <li><code>#include &lt;stdio.h&gt;</code> - Always at the top</li>
                    <li><code>int main()</code> - Program starts here</li>
                    <li><code>printf()</code> - Prints output</li>
                    <li><code>return 0;</code> - End program</li>
                    <li><code>\\n</code> - New line</li>
                </ul>

                <h3>Key Rules:</h3>
                <ul>
                    <li>Statements end with ;</li>
                    <li>Case-sensitive (hello ≠ Hello)</li>
                    <li>Use { } for code blocks</li>
                </ul>
            </div>
        `,
        contentAr: `
            <div class="lesson-details">
                <h2>الدرس 1: مقدمة إلى برمجة C</h2>
                
                <h3>ما هي لغة C؟</h3>
                <p>لغة C برنامجية بسيطة تستخدم في:</p>
                <ul>
                    <li>أنظمة التشغيل</li>
                    <li>الأنظمة المضمنة</li>
                    <li>تطوير الألعاب</li>
                </ul>

                <h3>أول برنامج: Hello World</h3>
                <div class="code-example">
#include &lt;stdio.h&gt;

int main() {
    printf("Hello, World!\\n");
    return 0;
}
                </div>

                <h3>تذكر هذه 5 أجزاء:</h3>
                <ul>
                    <li><code>#include &lt;stdio.h&gt;</code> - دائماً في البداية</li>
                    <li><code>int main()</code> - البرنامج يبدأ هنا</li>
                    <li><code>printf()</code> - طباعة الإخراج</li>
                    <li><code>return 0;</code> - نهاية البرنامج</li>
                    <li><code>\\n</code> - سطر جديد</li>
                </ul>

                <h3>القواعد الأساسية:</h3>
                <ul>
                    <li>العبارات تنتهي بـ <bdi>;</bdi></li>
                    <li>حساس لحالة الأحرف (<bdi>hello ≠ Hello</bdi>)</li>
                    <li>استخدم <bdi>{ }</bdi> لكتل الكود</li>
                </ul>
            </div>
        `
    },
    lesson2: {
        titleEn: "Variables and Data Types",
        titleAr: "المتغيرات وأنواع البيانات",
        contentEn: `
            <div class="lesson-details">
                <h2>Lesson 2: Variables and Data Types</h2>
                
                <h3>Main Data Types (For Exams):</h3>
                <ul>
                    <li><strong>int</strong> - Whole numbers: 5, 100, -50</li>
                    <li><strong>float</strong> - Decimals: 3.14, 2.5</li>
                    <li><strong>char</strong> - Single character: 'A', 'z'</li>
                </ul>

                <h3>How to Use Variables:</h3>
                <div class="code-example">
#include &lt;stdio.h&gt;

int main() {
    int age = 20;
    float height = 5.8;
    char grade = 'A';
    
    printf("Age: %d\\n", age);
    printf("Height: %.2f\\n", height);
    printf("Grade: %c\\n", grade);
    
    return 0;
}
                </div>

                <h3>Format Specifiers (MUST MEMORIZE):</h3>
                <ul>
                    <li><code>%d</code> - For int</li>
                    <li><code>%f</code> - For float</li>
                    <li><code>%.2f</code> - Float with 2 decimals</li>
                    <li><code>%c</code> - For char</li>
                </ul>

                <h3>Variable Naming Rules:</h3>
                <ul>
                    <li>Start with letter or underscore</li>
                    <li>No spaces or special characters</li>
                    <li>Use meaningful names</li>
                </ul>
            </div>
        `,
        contentAr: `
            <div class="lesson-details">
                <h2>الدرس 2: المتغيرات وأنواع البيانات</h2>
                
                <h3>أنواع البيانات الرئيسية (للامتحانات):</h3>
                <ul>
                    <li><strong><bdi>int</bdi></strong> - أعداد صحيحة: 5، 100، -50</li>
                    <li><strong><bdi>float</bdi></strong> - أعداد عشرية: 3.14، 2.5</li>
                    <li><strong><bdi>char</bdi></strong> - حرف واحد: 'A'، 'z'</li>
                </ul>

                <h3>كيفية استخدام المتغيرات:</h3>
                <div class="code-example">
#include &lt;stdio.h&gt;

int main() {
    int age = 20;
    float height = 5.8;
    char grade = 'A';
    
    printf("Age: %d\\n", age);
    printf("Height: %.2f\\n", height);
    printf("Grade: %c\\n", grade);
    
    return 0;
}
                </div>

                <h3>محددات الصيغة (يجب حفظها):</h3>
                <ul>
                    <li><code><bdi>%d</bdi></code> - لـ <bdi>int</bdi></li>
                    <li><code><bdi>%f</bdi></code> - لـ <bdi>float</bdi></li>
                    <li><code><bdi>%.2f</bdi></code> - <bdi>float</bdi> بـ 2 علامات عشرية</li>
                    <li><code><bdi>%c</bdi></code> - لـ <bdi>char</bdi></li>
                </ul>

                <h3>قواعس تسمية المتغيرات:</h3>
                <ul>
                    <li>ابدأ بحرف أو <bdi>underscore</bdi>score</bdi></li>
                    <li>لا توجد مسافات أو رموز خاصة</li>
                    <li>استخدم أسماء واضحة</li>
                </ul>
            </div>
        `
    },
    lesson3: {
        titleEn: "Input and Output",
        titleAr: "الإدخال والإخراج",
        contentEn: `
            <div class="lesson-details">
                <h2>Lesson 3: Input and Output</h2>
                
                <h3>printf() - For Output:</h3>
                <div class="code-example">
printf("Message\\n");
printf("Age: %d years\\n", age);
                </div>

                <h3>scanf() - For Input:</h3>
                <div class="code-example">
int num;
scanf("%d", &num);  // NEVER forget &
                </div>

                <h3>IMPORTANT RULE:</h3>
                <p>Use <code>&</code> with scanf for int and float, but NOT for strings:</p>
                <div class="code-example">
int age;
scanf("%d", &age);      // WITH &

char name[50];
scanf("%s", name);      // NO &
                </div>

                <h3>Complete Example:</h3>
                <div class="code-example">
#include &lt;stdio.h&gt;

int main() {
    int number;
    
    printf("Enter a number: ");
    scanf("%d", &number);
    
    printf("You entered: %d\\n", number);
    return 0;
}
                </div>
            </div>
        `,
        contentAr: `
            <div class="lesson-details">
                <h2>الدرس 3: الإدخال والإخراج</h2>
                
                <h3>printf() - للإخراج:</h3>
                <div class="code-example">
printf("Message\\n");
printf("Age: %d years\\n", age);
                </div>

                <h3>scanf() - للإدخال:</h3>
                <div class="code-example">
int num;
scanf("%d", &num);  // لا تنسى &
                </div>

                <h3>قاعدة مهمة:</h3>
                <p>استخدم <code>&</code> مع scanf لـ int و float، لكن ليس للنصوص:</p>
                <div class="code-example">
int age;
scanf("%d", &age);      // مع &

char name[50];
scanf("%s", name);      // بدون &
                </div>

                <h3>مثال كامل:</h3>
                <div class="code-example">
#include &lt;stdio.h&gt;

int main() {
    int number;
    
    printf("Enter a number: ");
    scanf("%d", &number);
    
    printf("You entered: %d\\n", number);
    return 0;
}
                </div>
            </div>
        `
    },
    lesson4: {
        titleEn: "Operators",
        titleAr: "المعاملات",
        contentEn: `
            <div class="lesson-details">
                <h2>Lesson 4: Operators</h2>
                
                <h3>Arithmetic Operators (Math):</h3>
                <ul>
                    <li><code>+</code> Add</li>
                    <li><code>-</code> Subtract</li>
                    <li><code>*</code> Multiply</li>
                    <li><code>/</code> Divide</li>
                    <li><code>%</code> Modulo (remainder)</li>
                </ul>

                <h3>Comparison Operators (For if statements):</h3>
                <ul>
                    <li><code>==</code> Equal (use TWO = signs!)</li>
                    <li><code>!=</code> Not equal</li>
                    <li><code>&lt;</code> Less than</li>
                    <li><code>&gt;</code> Greater than</li>
                    <li><code>&lt;=</code> Less than or equal</li>
                    <li><code>&gt;=</code> Greater than or equal</li>
                </ul>

                <h3>Logical Operators:</h3>
                <ul>
                    <li><code>&&</code> AND - Both conditions must be true</li>
                    <li><code>||</code> OR - At least one must be true</li>
                    <li><code>!</code> NOT - Reverse the condition</li>
                </ul>

                <h3>Example:</h3>
                <div class="code-example">
int a = 10, b = 5;
printf("%d + %d = %d\\n", a, b, a + b);
printf("%d > %d: %d\\n", a, b, a > b);
                </div>
            </div>
        `,
        contentAr: `
            <div class="lesson-details">
                <h2>الدرس 4: المعاملات</h2>
                
                <h3>معاملات حسابية:</h3>
                <ul>
                    <li><code>+</code> إضافة</li>
                    <li><code>-</code> طرح</li>
                    <li><code>*</code> ضرب</li>
                    <li><code>/</code> قسمة</li>
                    <li><code>%</code> الباقي</li>
                </ul>

                <h3>معاملات المقارنة (لجمل if):</h3>
                <ul>
                    <li><code>==</code> يساوي (استخدم علامتي = !)</li>
                    <li><code>!=</code> لا يساوي</li>
                    <li><code>&lt;</code> أقل من</li>
                    <li><code>&gt;</code> أكبر من</li>
                    <li><code>&lt;=</code> أقل من أو يساوي</li>
                    <li><code>&gt;=</code> أكبر من أو يساوي</li>
                </ul>

                <h3>معاملات منطقية:</h3>
                <ul>
                    <li><code>&&</code> و - يجب أن يكون الشرطان صحيحين</li>
                    <li><code>||</code> أو - يجب أن يكون أحدهما صحيحاً</li>
                    <li><code>!</code> ليس - عكس الشرط</li>
                </ul>

                <h3>مثال:</h3>
                <div class="code-example">
int a = 10, b = 5;
printf("%d + %d = %d\\n", a, b, a + b);
printf("%d > %d: %d\\n", a, b, a > b);
                </div>
            </div>
        `
    },
    lesson5: {
        titleEn: "Control Structures (if/else)",
        titleAr: "هياكل التحكم (if/else)",
        contentEn: `
            <div class="lesson-details">
                <h2>Lesson 5: Control Structures - if/else</h2>
                
                <h3>Simple if Statement:</h3>
                <div class="code-example">
if (age >= 18) {
    printf("You can vote\\n");
}
                </div>

                <h3>if...else Statement:</h3>
                <div class="code-example">
if (score >= 50) {
    printf("PASS\\n");
} else {
    printf("FAIL\\n");
}
                </div>

                <h3>if...else if...else:</h3>
                <div class="code-example">
if (score >= 90) {
    printf("Grade A\\n");
} else if (score >= 80) {
    printf("Grade B\\n");
} else if (score >= 70) {
    printf("Grade C\\n");
} else {
    printf("Grade F\\n");
}
                </div>

                <h3>CRITICAL MISTAKES TO AVOID:</h3>
                <ul>
                    <li>Use == for comparison, not = (which sets a value)</li>
                    <li>Always use { } for multiple statements</li>
                    <li>Watch your boolean logic</li>
                </ul>
            </div>
        `,
        contentAr: `
            <div class="lesson-details">
                <h2>الدرس 5: هياكل التحكم - if/else</h2>
                
                <h3>جملة if البسيطة:</h3>
                <div class="code-example">
if (age >= 18) {
    printf("You can vote\\n");
}
                </div>

                <h3>جملة if...else:</h3>
                <div class="code-example">
if (score >= 50) {
    printf("PASS\\n");
} else {
    printf("FAIL\\n");
}
                </div>

                <h3>if...else if...else:</h3>
                <div class="code-example">
if (score >= 90) {
    printf("Grade A\\n");
} else if (score >= 80) {
    printf("Grade B\\n");
} else if (score >= 70) {
    printf("Grade C\\n");
} else {
    printf("Grade F\\n");
}
                </div>

                <h3>أخطاء يجب تجنبها:</h3>
                <ul>
                    <li>استخدم == للمقارنة وليس = (علامة الإسناد)</li>
                    <li>استخدم دائماً { } لعدة جمل</li>
                    <li>انتبه لمنطقك البوليني</li>
                </ul>
            </div>
        `
    },
    lesson6: {
        titleEn: "Loops",
        titleAr: "الحلقات",
        contentEn: `
            <div class="lesson-details">
                <h2>Lesson 6: Loops</h2>
                
                <h3>for Loop (Most Common in Exams):</h3>
                <div class="code-example">
for (int i = 1; i <= 5; i++) {
    printf("%d\\n", i);
}
// Prints: 1, 2, 3, 4, 5
                </div>

                <h3>while Loop:</h3>
                <div class="code-example">
int i = 1;
while (i <= 5) {
    printf("%d\\n", i);
    i++;
}
                </div>

                <h3>do...while Loop:</h3>
                <div class="code-example">
int i = 1;
do {
    printf("%d\\n", i);
    i++;
} while (i <= 5);
                </div>

                <h3>Common Loop Problems:</h3>
                <ul>
                    <li>Infinite loops - Make sure your condition eventually becomes false</li>
                    <li>Off-by-one errors - Check your loop boundaries</li>
                    <li>Forgot to increment - Use i++ or i--</li>
                </ul>

                <h3>Loop Control:</h3>
                <ul>
                    <li><code>break;</code> - Exit the loop immediately</li>
                    <li><code>continue;</code> - Skip to next iteration</li>
                </ul>
            </div>
        `,
        contentAr: `
            <div class="lesson-details">
                <h2>الدرس 6: الحلقات</h2>
                
                <h3>حلقة for (الأكثر استخداماً في الامتحانات):</h3>
                <div class="code-example">
for (int i = 1; i <= 5; i++) {
    printf("%d\\n", i);
}
// الطباعة: 1، 2، 3، 4، 5
                </div>

                <h3>حلقة while:</h3>
                <div class="code-example">
int i = 1;
while (i <= 5) {
    printf("%d\\n", i);
    i++;
}
                </div>

                <h3>حلقة do...while:</h3>
                <div class="code-example">
int i = 1;
do {
    printf("%d\\n", i);
    i++;
} while (i <= 5);
                </div>

                <h3>مشاكل حلقة شائعة:</h3>
                <ul>
                    <li>حلقات لا نهائية - تأكد من أن الشرط يصبح خاطئاً</li>
                    <li>أخطاء خارج المدى - تحقق من حدود الحلقة</li>
                    <li>نسيان الزيادة - استخدم i++ أو i--</li>
                </ul>

                <h3>التحكم في الحلقة:</h3>
                <ul>
                    <li><code>break;</code> - خروج من الحلقة فوراً</li>
                    <li><code>continue;</code> - الانتقال للتكرار التالي</li>
                </ul>
            </div>
        `
    },
    lesson7: {
        titleEn: "Functions",
        titleAr: "الدوال",
        contentEn: `
            <div class="lesson-details">
                <h2>Lesson 7: Functions</h2>
                
                <h3>What is a Function?</h3>
                <p>A reusable block of code that performs a specific task.</p>

                <h3>Simple Function:</h3>
                <div class="code-example">
void say_hello() {
    printf("Hello!\\n");
}

int main() {
    say_hello();  // Call it
    return 0;
}
                </div>

                <h3>Function with Parameters:</h3>
                <div class="code-example">
void greet(char name[]) {
    printf("Hello, %s!\\n", name);
}

int main() {
    greet("Laith");
    return 0;
}
                </div>

                <h3>Function with Return Value:</h3>
                <div class="code-example">
int add(int a, int b) {
    return a + b;
}

int main() {
    int result = add(5, 3);
    printf("5 + 3 = %d\\n", result);
    return 0;
}
                </div>

                <h3>Key Rules:</h3>
                <ul>
                    <li>Define function BEFORE main() or use declaration</li>
                    <li><code>void</code> = function doesn't return anything</li>
                    <li>Use <code>return</code> to send back a value</li>
                </ul>
            </div>
        `,
        contentAr: `
            <div class="lesson-details">
                <h2>الدرس 7: الدوال</h2>
                
                <h3>ما هي الدالة؟</h3>
                <p>كتلة كود قابلة لإعادة الاستخدام تؤدي مهمة محددة.</p>

                <h3>دالة بسيطة:</h3>
                <div class="code-example">
void say_hello() {
    printf("Hello!\\n");
}

int main() {
    say_hello();  // استدعاؤها
    return 0;
}
                </div>

                <h3>دالة مع معاملات:</h3>
                <div class="code-example">
void greet(char name[]) {
    printf("Hello, %s!\\n", name);
}

int main() {
    greet("Laith");
    return 0;
}
                </div>

                <h3>دالة بقيمة إرجاع:</h3>
                <div class="code-example">
int add(int a, int b) {
    return a + b;
}

int main() {
    int result = add(5, 3);
    printf("5 + 3 = %d\\n", result);
    return 0;
}
                </div>

                <h3>القواعد الأساسية:</h3>
                <ul>
                    <li>عرّف الدالة قبل main() أو استخدم إعلان</li>
                    <li><code>void</code> = الدالة لا ترجع أي قيمة</li>
                    <li>استخدم <code>return</code> لإرسال قيمة</li>
                </ul>
            </div>
        `
    },
    lesson8: {
        titleEn: "Arrays and Strings",
        titleAr: "المصفوفات والنصوص",
        contentEn: `
            <div class="lesson-details">
                <h2>Lesson 8: Arrays and Strings</h2>
                
                <h3>Arrays:</h3>
                <div class="code-example">
int numbers[5] = {10, 20, 30, 40, 50};
printf("%d\\n", numbers[0]);  // Prints: 10
                </div>

                <h3>Accessing Array Elements:</h3>
                <ul>
                    <li>Arrays START AT 0: numbers[0] is first element</li>
                    <li>Don't go out of bounds!</li>
                </ul>

                <h3>Looping Through Arrays:</h3>
                <div class="code-example">
for (int i = 0; i < 5; i++) {
    printf("%d\\n", numbers[i]);
}
                </div>

                <h3>Strings (Character Arrays):</h3>
                <div class="code-example">
char name[50];
scanf("%s", name);      // Get string input
printf("%s\\n", name);  // Print it
                </div>

                <h3>THE RULE:</h3>
                <ul>
                    <li>Arrays are indexed from 0 to n-1</li>
                    <li>Remember: <code>int arr[10]</code> has indices 0-9</li>
                    <li>No & with strings in scanf()</li>
                </ul>
            </div>
        `,
        contentAr: `
            <div class="lesson-details">
                <h2>الدرس 8: المصفوفات والنصوص</h2>
                
                <h3>المصفوفات:</h3>
                <div class="code-example">
int numbers[5] = {10, 20, 30, 40, 50};
printf("%d\\n", numbers[0]);  // الطباعة: 10
                </div>

                <h3>الوصول إلى عناصر المصفوفة:</h3>
                <ul>
                    <li>المصفوفات تبدأ من 0: numbers[0] هو العنصر الأول</li>
                    <li>لا تتجاوز الحدود!</li>
                </ul>

                <h3>التكرار خلال المصفوفة:</h3>
                <div class="code-example">
for (int i = 0; i < 5; i++) {
    printf("%d\\n", numbers[i]);
}
                </div>

                <h3>النصوص (مصفوفات الأحرف):</h3>
                <div class="code-example">
char name[50];
scanf("%s", name);      // الحصول على إدخال النص
printf("%s\\n", name);  // طباعته
                </div>

                <h3>القاعدة:</h3>
                <ul>
                    <li>المصفوفات مفهرسة من 0 إلى n-1</li>
                    <li>تذكر: <code>int arr[10]</code> يحتوي على فهارس 0-9</li>
                    <li>لا & مع النصوص في scanf()</li>
                </ul>
            </div>
        `
    }
};

// Load lesson content
function loadLesson(lessonId) {
    const lesson = lessonContent[lessonId];
    if (lesson) {
        const content = currentLanguage === 'en' ? lesson.contentEn : lesson.contentAr;
        const contentDiv = document.getElementById('lessonContent');
        contentDiv.innerHTML = content;
        contentDiv.setAttribute('data-lesson', lessonId);
        document.getElementById('lessonModal').style.display = 'block';
    }
}

// Close modal
function closeLessonModal() {
    document.getElementById('lessonModal').style.display = 'none';
    document.getElementById('puzzleGuessSection').style.display = 'none';
}

// Close modal when clicking outside it
window.onclick = function(event) {
    const modal = document.getElementById('lessonModal');
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

// Example code content
const exampleCode = {
    'hello_world.c': `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`,
    'variables.c': `#include <stdio.h>

int main() {
    // Declaring different data types
    int age = 15;
    float height = 5.9;
    double weight = 65.5;
    char grade = 'A';
    
    // Printing variables
    printf("=== Personal Information ===\\n");
    printf("Age: %d years\\n", age);
    printf("Height: %.2f feet\\n", height);
    printf("Weight: %.1f lbs\\n", weight);
    printf("Grade: %c\\n", grade);
    
    return 0;
}`,
    'calculator.c': `#include <stdio.h>

int main() {
    int num1, num2, choice;
    
    printf("=== Simple Calculator ===\\n");
    printf("Enter first number: ");
    scanf("%d", &num1);
    
    printf("Enter second number: ");
    scanf("%d", &num2);
    
    printf("\\nChoose operation:\\n");
    printf("1. Add\\n");
    printf("2. Subtract\\n");
    printf("3. Multiply\\n");
    printf("4. Divide\\n");
    printf("Enter your choice (1-4): ");
    scanf("%d", &choice);
    
    if (choice == 1) {
        printf("Result: %d + %d = %d\\n", num1, num2, num1 + num2);
    } else if (choice == 2) {
        printf("Result: %d - %d = %d\\n", num1, num2, num1 - num2);
    } else if (choice == 3) {
        printf("Result: %d × %d = %d\\n", num1, num2, num1 * num2);
    } else if (choice == 4) {
        if (num2 != 0) {
            printf("Result: %d ÷ %d = %d\\n", num1, num2, num1 / num2);
        } else {
            printf("Error: Cannot divide by zero!\\n");
        }
    } else {
        printf("Invalid choice!\\n");
    }
    
    return 0;
}`,
    'loops_example.c': `#include <stdio.h>

int main() {
    printf("=== While Loop Example ===\\n");
    printf("Counting from 1 to 5:\\n");
    int i = 1;
    while (i <= 5) {
        printf("%d ", i);
        i++;
    }
    printf("\\n\\n");
    
    printf("=== For Loop Example ===\\n");
    printf("Counting from 1 to 5:\\n");
    for (int j = 1; j <= 5; j++) {
        printf("%d ", j);
    }
    printf("\\n\\n");
    
    printf("=== Multiplication Table (5x) ===\\n");
    for (int k = 1; k <= 10; k++) {
        printf("5 × %d = %d\\n", k, 5 * k);
    }
    
    return 0;
}`,
    'input_output.c': `#include <stdio.h>

int main() {
    int age;
    float salary;
    char grade;
    
    printf("=== Personal Information Form ===\\n");
    printf("Enter your age: ");
    scanf("%d", &age);
    
    printf("Enter your salary: ");
    scanf("%f", &salary);
    
    printf("Enter your grade (A-F): ");
    scanf(" %c", &grade);
    
    printf("\\n=== Your Information ===\\n");
    printf("Age: %d years\\n", age);
    printf("Salary: %.2f\\n", salary);
    printf("Grade: %c\\n", grade);
    
    return 0;
}`,
    'conditionals.c': `#include <stdio.h>

int main() {
    int score;
    
    printf("=== Grade Calculator ===\\n");
    printf("Enter your score (0-100): ");
    scanf("%d", &score);
    
    if (score >= 90) {
        printf("Grade: A (Excellent!)\\n");
    } else if (score >= 80) {
        printf("Grade: B (Good!)\\n");
    } else if (score >= 70) {
        printf("Grade: C (Average)\\n");
    } else if (score >= 60) {
        printf("Grade: D (Needs Improvement)\\n");
    } else {
        printf("Grade: F (Failed)\\n");
    }
    
    if (score >= 60) {
        printf("Status: PASS\\n");
    } else {
        printf("Status: FAIL\\n");
    }
    
    return 0;
}`,
    'nested_loops.c': `#include <stdio.h>

int main() {
    printf("=== Multiplication Table (1-5) ===\\n");
    for (int i = 1; i <= 5; i++) {
        for (int j = 1; j <= 5; j++) {
            printf("%d × %d = %d\\t", i, j, i * j);
        }
        printf("\\n");
    }
    
    printf("\\n");
    
    printf("=== Star Pattern ===\\n");
    for (int i = 1; i <= 5; i++) {
        for (int j = 1; j <= i; j++) {
            printf("* ");
        }
        printf("\\n");
    }
    
    printf("\\n");
    
    printf("=== Number Pyramid ===\\n");
    for (int i = 1; i <= 5; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%d ", j);
        }
        printf("\\n");
    }
    
    return 0;
}`,
    'strings.c': `#include <stdio.h>
#include <string.h>

int main() {
    char name[50];
    char city[50];
    int age;
    
    printf("=== Personal Profile ===\\n");
    printf("Enter your name: ");
    scanf("%s", name);
    
    printf("Enter your city: ");
    scanf("%s", city);
    
    printf("Enter your age: ");
    scanf("%d", &age);
    
    printf("\\n=== Profile Summary ===\\n");
    printf("Name: %s\\n", name);
    printf("City: %s\\n", city);
    printf("Age: %d\\n", age);
    printf("Name Length: %lu characters\\n", strlen(name));
    
    printf("\\nFull Message:\\n");
    printf("My name is %s and I am %d from %s.\\n", name, age, city);
    
    return 0;
}`,
    'array_operations.c': `#include <stdio.h>

int main() {
    int numbers[5] = {10, 25, 30, 15, 50};
    int sum = 0;
    int max = numbers[0];
    int min = numbers[0];
    
    printf("=== Array Operations ===\\n");
    printf("Array elements: ");
    for (int i = 0; i < 5; i++) {
        printf("%d ", numbers[i]);
    }
    printf("\\n\\n");
    
    for (int i = 0; i < 5; i++) {
        sum += numbers[i];
    }
    
    for (int i = 1; i < 5; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }
        if (numbers[i] < min) {
            min = numbers[i];
        }
    }
    
    printf("Sum: %d\\n", sum);
    printf("Average: %.2f\\n", sum / 5.0);
    printf("Maximum: %d\\n", max);
    printf("Minimum: %d\\n", min);
    
    printf("\\nReversed array: ");
    for (int i = 4; i >= 0; i--) {
        printf("%d ", numbers[i]);
    }
    printf("\\n");
    
    return 0;
}`,
    'mathematical_operations.c': `#include <stdio.h>

int main() {
    int a = 20, b = 7;
    
    printf("=== Mathematical Operations ===\\n");
    printf("Number A: %d\\n", a);
    printf("Number B: %d\\n\\n", b);
    
    printf("--- Arithmetic Operations ---\\n");
    printf("%d + %d = %d\\n", a, b, a + b);
    printf("%d - %d = %d\\n", a, b, a - b);
    printf("%d × %d = %d\\n", a, b, a * b);
    printf("%d ÷ %d = %d\\n", a, b, a / b);
    printf("%d %% %d = %d\\n", a, b, a % b);
    
    printf("\\n--- Comparison Operations ---\\n");
    printf("%d > %d: %d\\n", a, b, a > b);
    printf("%d < %d: %d\\n", a, b, a < b);
    printf("%d == %d: %d\\n", a, b, a == b);
    printf("%d != %d: %d\\n", a, b, a != b);
    
    printf("\\n--- Logical Operations ---\\n");
    printf("(%d > 15) && (%d > 5): %d\\n", a, b, (a > 15) && (b > 5));
    printf("(%d > 25) || (%d > 5): %d\\n", a, b, (a > 25) || (b > 5));
    printf("!(%d == %d): %d\\n", a, b, !(a == b));
    
    return 0;
}`
};

// Copy code to clipboard function
function copyCodeToClipboard(button) {
    // Get the code from the button's data attribute
    const code = button.getAttribute('data-code');
    
    if (!code) {
        console.error('No code found in button');
        return;
    }
    
    // Use modern clipboard API if available, fallback to old method
    if (navigator.clipboard && window.isSecureContext) {
        // Modern async clipboard API
        navigator.clipboard.writeText(code).then(() => {
            showCopySuccess(button);
        }).catch(err => {
            console.error('Clipboard API failed, trying fallback:', err);
            fallbackCopy(code, button);
        });
    } else {
        // Fallback for older browsers
        fallbackCopy(code, button);
    }
}

function fallbackCopy(code, button) {
    const tempTextArea = document.createElement('textarea');
    tempTextArea.value = code;
    tempTextArea.style.position = 'fixed';
    tempTextArea.style.left = '-9999px';
    tempTextArea.style.top = '0';
    document.body.appendChild(tempTextArea);
    
    try {
        tempTextArea.select();
        tempTextArea.setSelectionRange(0, 99999); // For mobile devices
        document.execCommand('copy');
        showCopySuccess(button);
    } catch (err) {
        console.error('Failed to copy:', err);
        alert(currentLanguage === 'ar' ? 'فشل النسخ. حاول النسخ يدوياً' : 'Copy failed. Try manual copy');
    } finally {
        document.body.removeChild(tempTextArea);
    }
}

function showCopySuccess(button) {
    // Store original text
    const originalHTML = button.innerHTML;
    
    // Change button to show success
    button.innerHTML = currentLanguage === 'ar' ? 
        '✓ تم النسخ!' : 
        '✓ Copied!';
    button.classList.add('copied');
    button.disabled = true;
    
    // Reset button after 2 seconds
    setTimeout(() => {
        button.innerHTML = originalHTML;
        button.classList.remove('copied');
        button.disabled = false;
        updateDataAttributes(); // Re-apply language
    }, 2000);
}

// Load example file
function loadExample(filename) {
    // Hide puzzle guess section when loading example
    document.getElementById('puzzleGuessSection').style.display = 'none';
    
    const code = exampleCode[filename];
    if (code) {
        // Escape the code for data attribute (encode to base64 to avoid escaping issues)
        const encodedCode = btoa(unescape(encodeURIComponent(code)));
        
        const content = `
            <div class="lesson-details">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; flex-wrap: wrap; gap: 10px;">
                    <h2 style="margin: 0;">${filename}</h2>
                    <button class="copy-btn" data-code-encoded="${encodedCode}" onclick="copyCodeToClipboard(this)">
                        <span data-en="📋 Copy Code" data-ar="📋 نسخ الكود">📋 Copy Code</span>
                    </button>
                </div>
                <div class="code-example">
${code}
                </div>
                <div class="tips-box">
                    <h3>📝 <span data-en="How to use this code:" data-ar="كيفية استخدام هذا الكود:">How to use this code:</span></h3>
                    <ul>
                        <li><span data-en="Click 'Copy Code' button above" data-ar="انقر على زر 'نسخ الكود' أعلاه">Click 'Copy Code' button above</span></li>
                        <li><span data-en="Go to onlinegdb.com" data-ar="اذهب إلى onlinegdb.com">Go to onlinegdb.com</span></li>
                        <li><span data-en="Paste it in the editor (Ctrl+V)" data-ar="الصقه في المحرر (Ctrl+V)">Paste it in the editor (Ctrl+V)</span></li>
                        <li><span data-en="Click Run" data-ar="انقر تشغيل">Click Run</span></li>
                        <li><span data-en="See the output!" data-ar="شاهد الإخراج!">See the output!</span></li>
                    </ul>
                </div>
            </div>
        `;
        const contentDiv = document.getElementById('lessonContent');
        contentDiv.innerHTML = content;
        contentDiv.setAttribute('data-lesson', 'example_' + filename);
        
        // Set the decoded code as data attribute after DOM is ready
        setTimeout(() => {
            const copyBtn = contentDiv.querySelector('.copy-btn');
            if (copyBtn) {
                const encoded = copyBtn.getAttribute('data-code-encoded');
                const decoded = decodeURIComponent(escape(atob(encoded)));
                copyBtn.setAttribute('data-code', decoded);
                copyBtn.removeAttribute('data-code-encoded');
            }
        }, 0);
        
        // Update language-specific text
        updateDataAttributes();
        
        document.getElementById('lessonModal').style.display = 'block';
    }
}

// Global variable to track current puzzle answer
let currentPuzzleAnswer = null;

// Load puzzle
function loadPuzzle(puzzleNum) {
    const puzzles = {
        1: {
            titleEn: 'Puzzle 1: Simple Math',
            titleAr: 'اللغز 1: عملية حسابية بسيطة',
            codeEn: `#include <stdio.h>

int main() {
    int a = 5;
    int b = 3;
    printf("%d\\n", a + b);
    return 0;
}`,
            codeAr: `#include <stdio.h>

int main() {
    int a = 5;
    int b = 3;
    printf("%d\\n", a + b);
    return 0;
}`,
            answerEn: '8',
            answerAr: '8',
            hintsEn: ['a = 5 and b = 3', '5 + 3 = ?', 'The answer is the sum of both numbers'],
            hintsAr: ['a = 5 و b = 3', '5 + 3 = ؟', 'الإجابة هي مجموع كلا الرقمين']
        },
        2: {
            titleEn: 'Puzzle 2: Modulo Operation',
            titleAr: 'اللغز 2: عملية Modulo',
            codeEn: `#include <stdio.h>

int main() {
    int num = 17;
    printf("%d\\n", num % 5);
    return 0;
}`,
            codeAr: `#include <stdio.h>

int main() {
    int num = 17;
    printf("%d\\n", num % 5);
    return 0;
}`,
            answerEn: '2',
            answerAr: '2',
            hintsEn: ['% gives the remainder', '17 divided by 5 is 3 with remainder...', '17 = (5 × 3) + remainder'],
            hintsAr: ['% تعطي الباقي', '17 مقسومة على 5 تساوي 3 مع باقي...', '17 = (5 × 3) + الباقي']
        },
        3: {
            titleEn: 'Puzzle 3: Loop Output',
            titleAr: 'اللغز 3: ناتج الحلقة',
            codeEn: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 3; i++) {
        printf("*");
    }
    printf("\\n");
    return 0;
}`,
            codeAr: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 3; i++) {
        printf("*");
    }
    printf("\\n");
    return 0;
}`,
            answerEn: '***',
            answerAr: '***',
            hintsEn: ['Loop runs 3 times', 'Each time it prints an asterisk', 'So it prints: * then * then *'],
            hintsAr: ['الحلقة تعمل 3 مرات', 'في كل مرة تطبع نجمة', 'إذن تطبع: * ثم * ثم *']
        },
        4: {
            titleEn: 'Puzzle 4: Variable Update',
            titleAr: 'اللغز 4: تحديث المتغير',
            codeEn: `#include <stdio.h>

int main() {
    int x = 10;
    x = x + 5;
    x = x * 2;
    printf("%d\\n", x);
    return 0;
}`,
            codeAr: `#include <stdio.h>

int main() {
    int x = 10;
    x = x + 5;
    x = x * 2;
    printf("%d\\n", x);
    return 0;
}`,
            answerEn: '30',
            answerAr: '30',
            hintsEn: ['Start: x = 10', 'After x + 5: x = 15', 'After x * 2: x = ?'],
            hintsAr: ['البداية: x = 10', 'بعد x + 5: x = 15', 'بعد x * 2: x = ؟']
        },
        5: {
            titleEn: 'Puzzle 5: Combine Concepts',
            titleAr: 'اللغز 5: دمج المفاهيم',
            codeEn: `#include <stdio.h>

int main() {
    int sum = 0;
    for (int i = 1; i <= 3; i++) {
        sum = sum + i;
    }
    printf("%d\\n", sum);
    return 0;
}`,
            codeAr: `#include <stdio.h>

int main() {
    int sum = 0;
    for (int i = 1; i <= 3; i++) {
        sum = sum + i;
    }
    printf("%d\\n", sum);
    return 0;
}`,
            answerEn: '6',
            answerAr: '6',
            hintsEn: ['sum starts at 0', 'Loop: i=1, sum=0+1=1', 'Loop: i=2, sum=1+2=3', 'Loop: i=3, sum=3+3=6'],
            hintsAr: ['sum يبدأ من 0', 'حلقة: i=1, sum=0+1=1', 'حلقة: i=2, sum=1+2=3', 'حلقة: i=3, sum=3+3=6']
        }
    };

    const puzzle = puzzles[puzzleNum];
    if (puzzle) {
        currentPuzzleAnswer = currentLanguage === 'en' ? puzzle.answerEn : puzzle.answerAr;
        
        const code = currentLanguage === 'en' ? puzzle.codeEn : puzzle.codeAr;
        const hints = currentLanguage === 'en' ? puzzle.hintsEn : puzzle.hintsAr;
        
        const hintsId = 'hints_' + puzzleNum;
        const content = `
            <div class="lesson-details">
                <h2>${currentLanguage === 'en' ? puzzle.titleEn : puzzle.titleAr}</h2>
                <div class="tips-box" style="background-color: #fff3cd; border-left: 4px solid #ffc107;">
                    <h3>❓ <span data-en="What will this code print?" data-ar="ماذا سيطبع هذا الكود؟">What will this code print?</span></h3>
                </div>
                <div class="code-example">
${code}
                </div>
                <div style="margin-top: 20px;">
                    <button onclick="toggleHints('${hintsId}')" class="hints-toggle-btn" style="padding: 10px 20px; background-color: #ffc107; color: #333; border: none; border-radius: 5px; cursor: pointer; font-weight: bold; font-size: 14px; transition: all 0.3s ease;">
                        <span data-en="Show Hints" data-ar="عرض التلميحات">Show Hints</span>
                    </button>
                </div>
                <div class="tips-box" id="${hintsId}" style="display: none; margin-top: 15px;">
                    <h3>💡 <span data-en="Hints:" data-ar="تلميحات:">Hints:</span></h3>
                    <ul>
                        ${hints.map(hint => `<li>${hint}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
        
        const contentDiv = document.getElementById('lessonContent');
        contentDiv.innerHTML = content;
        contentDiv.setAttribute('data-lesson', 'puzzle_' + puzzleNum);
        
        // Show puzzle guess section
        document.getElementById('puzzleGuessSection').style.display = 'block';
        document.getElementById('puzzleAnswer').value = '';
        document.getElementById('puzzleResult').innerHTML = '';
        document.getElementById('puzzleAnswer').placeholder = currentLanguage === 'en' ? 'Enter your answer...' : 'أدخل إجابتك...';
        
        // Update puzzle check button text
        const checkBtn = document.querySelector('.puzzle-check-btn');
        if (checkBtn) {
            checkBtn.textContent = currentLanguage === 'en' ? 'Check Answer' : 'تحقق';
        }
        
        document.getElementById('lessonModal').style.display = 'block';
    }
}

// Toggle hints visibility
function toggleHints(hintsId) {
    const hintsDiv = document.getElementById(hintsId);
    const isHidden = hintsDiv.style.display === 'none';
    
    // Toggle display
    hintsDiv.style.display = isHidden ? 'block' : 'none';
    
    // Update button text
    const button = event.target.closest('.hints-toggle-btn');
    if (button) {
        if (isHidden) {
            button.innerHTML = `<span data-en="Hide Hints" data-ar="إخفاء التلميحات">Hide Hints</span>`;
        } else {
            button.innerHTML = `<span data-en="Show Hints" data-ar="عرض التلميحات">Show Hints</span>`;
        }
        updateDataAttributes();
    }
}

// Check puzzle answer
function checkPuzzleAnswer() {
    const userAnswer = document.getElementById('puzzleAnswer').value.trim();
    const resultDiv = document.getElementById('puzzleResult');
    
    if (!userAnswer) {
        resultDiv.innerHTML = `<p style="color: #ff6b6b;"><span data-en="Please enter an answer!" data-ar="يرجى إدخال إجابة!">Please enter an answer!</span></p>`;
        return;
    }
    
    if (userAnswer === currentPuzzleAnswer || userAnswer === currentPuzzleAnswer.toString()) {
        resultDiv.innerHTML = `
            <div style="background-color: #d4edda; border: 2px solid #28a745; border-radius: 5px; padding: 15px; color: #155724;">
                <h4>✅ <span data-en="Correct! Great job!" data-ar="صحيح! عمل رائع!">Correct! Great job!</span></h4>
                <p><span data-en="You got the right answer." data-ar="حصلت على الإجابة الصحيحة.">You got the right answer.</span></p>
            </div>
        `;
    } else {
        resultDiv.innerHTML = `
            <div style="background-color: #f8d7da; border: 2px solid #dc3545; border-radius: 5px; padding: 15px; color: #721c24;">
                <h4>❌ <span data-en="Not quite right..." data-ar="ليس صحيحاً تماماً...">Not quite right...</span></h4>
                <p><span data-en="Your answer:" data-ar="إجابتك:">Your answer:</span> <strong>${userAnswer}</strong></p>
                <p><span data-en="Correct answer:" data-ar="الإجابة الصحيحة:">Correct answer:</span> <strong>${currentPuzzleAnswer}</strong></p>
                <p><span data-en="Try again or review the hints!" data-ar="حاول مرة أخرى أو راجع التلميحات!">Try again or review the hints!</span></p>
            </div>
        `;
    }
    
    updateDataAttributes();
}

// Load exercise
function loadExercise(exerciseNum) {
    // Hide puzzle guess section when loading exercise
    document.getElementById('puzzleGuessSection').style.display = 'none';
    
    const exercises = {
        1: {
            titleEn: 'Exercise 1: Simple Output',
            titleAr: 'التمرين 1: الإخراج البسيط',
            contentEn: `
                <div class="lesson-details">
                    <h2>Exercise 1: Simple Output</h2>
                    <h3>Task:</h3>
                    <p>Write a program that prints "Welcome to C Programming!"</p>
                    
                    <h3>Solution:</h3>
                    <div class="code-example">
#include <stdio.h>

int main() {
    printf("Welcome to C Programming!\\n");
    return 0;
}
                    </div>
                    
                    <div class="tips-box">
                        <h3>✅ Key Points:</h3>
                        <ul>
                            <li>Every program starts with #include &lt;stdio.h&gt;</li>
                            <li>Every program has int main() function</li>
                            <li>printf() prints text to screen</li>
                            <li>\\n means new line</li>
                            <li>return 0; ends the program</li>
                        </ul>
                    </div>
                </div>
            `,
            contentAr: `
                <div class="lesson-details">
                    <h2>التمرين 1: الإخراج البسيط</h2>
                    <h3>المهمة:</h3>
                    <p>اكتب برنامج يطبع "مرحبا بك في برمجة C!"</p>
                    
                    <h3>الحل:</h3>
                    <div class="code-example">
#include <stdio.h>

int main() {
    printf("Welcome to C Programming!\\n");
    return 0;
}
                    </div>
                    
                    <div class="tips-box">
                        <h3>✅ النقاط الأساسية:</h3>
                        <ul>
                            <li>كل برنامج يبدأ بـ <bdi>#include &lt;stdio.h&gt;</bdi></li>
                            <li>كل برنامج يحتوي على دالة <bdi>int main()</bdi></li>
                            <li><bdi>printf()</bdi> تطبع النص على الشاشة</li>
                            <li><bdi>\n</bdi> يعني سطر جديد</li>
                            <li><bdi>return 0;</bdi> تنهي البرنامج</li>
                        </ul>
                    </div>
                </div>
            `
        },
        2: {
            titleEn: 'Exercise 2: Variables',
            titleAr: 'التمرين 2: المتغيرات',
            contentEn: `
                <div class="lesson-details">
                    <h2>Exercise 2: Variables</h2>
                    <h3>Task:</h3>
                    <p>Create two integer variables, add them, and print the result.</p>
                    
                    <h3>Solution:</h3>
                    <div class="code-example">
#include <stdio.h>

int main() {
    int num1 = 10;
    int num2 = 20;
    int sum = num1 + num2;
    
    printf("First number: %d\\n", num1);
    printf("Second number: %d\\n", num2);
    printf("Sum: %d\\n", sum);
    
    return 0;
}
                    </div>
                    
                    <div class="tips-box">
                        <h3>✅ Key Points:</h3>
                        <ul>
                            <li>int is for whole numbers</li>
                            <li>Use %d to print an integer</li>
                            <li>= is assignment, == is comparison</li>
                            <li>Complete arithmetic works: + - * /</li>
                        </ul>
                    </div>
                </div>
            `,
            contentAr: `
                <div class="lesson-details">
                    <h2>التمرين 2: المتغيرات</h2>
                    <h3>المهمة:</h3>
                    <p>أنشئ متغيري عدد صحيح، اجمعهما، واطبع النتيجة.</p>
                    
                    <h3>الحل:</h3>
                    <div class="code-example">
#include <stdio.h>

int main() {
    int num1 = 10;
    int num2 = 20;
    int sum = num1 + num2;
    
    printf("First number: %d\\n", num1);
    printf("Second number: %d\\n", num2);
    printf("Sum: %d\\n", sum);
    
    return 0;
}
                    </div>
                    
                    <div class="tips-box">
                        <h3>✅ النقاط الأساسية:</h3>
                        <ul>
                            <li><bdi>int</bdi> لـ الأعداد الصحيحة</li>
                            <li>استخدم <bdi>%d</bdi> لطباعة عدد صحيح</li>
                            <li><bdi>=</bdi> إسناد، <bdi>==</bdi> مقارنة</li>
                            <li>العمليات الحسابية: <bdi>+ - * /</bdi></li>
                        </ul>
                    </div>
                </div>
            `
        },
        3: {
            titleEn: 'Exercise 3: Conditionals',
            titleAr: 'التمرين 3: الشروط',
            contentEn: `
                <div class="lesson-details">
                    <h2>Exercise 3: Conditionals</h2>
                    <h3>Task:</h3>
                    <p>Check if a number is even or odd using if/else.</p>
                    
                    <h3>Solution:</h3>
                    <div class="code-example">
#include <stdio.h>

int main() {
    int num = 15;
    
    if (num % 2 == 0) {
        printf("%d is even\\n", num);
    } else {
        printf("%d is odd\\n", num);
    }
    
    return 0;
}
                    </div>
                    
                    <div class="tips-box">
                        <h3>✅ Key Points:</h3>
                        <ul>
                            <li>% is modulo (gives remainder)</li>
                            <li>num % 2 == 0 means even</li>
                            <li>Use == for comparison, NOT =</li>
                            <li>if/else runs one or the other</li>
                        </ul>
                    </div>
                </div>
            `,
            contentAr: `
                <div class="lesson-details">
                    <h2>التمرين 3: الشروط</h2>
                    <h3>المهمة:</h3>
                    <p>تحقق ما إذا كان الرقم زوجياً أم فردياً باستخدام if/else.</p>
                    
                    <h3>الحل:</h3>
                    <div class="code-example">
#include <stdio.h>

int main() {
    int num = 15;
    
    if (num % 2 == 0) {
        printf("%d is even\\n", num);
    } else {
        printf("%d is odd\\n", num);
    }
    
    return 0;
}
                    </div>
                    
                    <div class="tips-box">
                        <h3>✅ النقاط الأساسية:</h3>
                        <ul>
                            <li><bdi>%</bdi> هو <bdi>modulo</bdi> (يعطي الباقي)</li>
                            <li><bdi>num % 2 == 0</bdi> يعني زوجي</li>
                            <li>استخدم <bdi>==</bdi> للمقارنة، ليس <bdi>=</bdi></li>
                            <li><bdi>if/else</bdi> تشغل واحدة أو الأخرى</li>
                        </ul>
                    </div>
                </div>
            `
        },
        4: {
            titleEn: 'Exercise 4: Loops',
            titleAr: 'التمرين 4: الحلقات',
            contentEn: `
                <div class="lesson-details">
                    <h2>Exercise 4: Loops</h2>
                    <h3>Task:</h3>
                    <p>Print numbers from 1 to 10 using a for loop.</p>
                    
                    <h3>Solution:</h3>
                    <div class="code-example">
#include <stdio.h>

int main() {
    for (int i = 1; i <= 10; i++) {
        printf("%d\\n", i);
    }
    return 0;
}
                    </div>
                    
                    <div class="tips-box">
                        <h3>✅ Key Points:</h3>
                        <ul>
                            <li>for (init; condition; increment)</li>
                            <li>i = 1 starts at 1</li>
                            <li>i <= 10 stops when i exceeds 10</li>
                            <li>i++ increments by 1 each time</li>
                        </ul>
                    </div>
                </div>
            `,
            contentAr: `
                <div class="lesson-details">
                    <h2>التمرين 4: الحلقات</h2>
                    <h3>المهمة:</h3>
                    <p>اطبع الأرقام من 1 إلى 10 باستخدام حلقة for.</p>
                    
                    <h3>الحل:</h3>
                    <div class="code-example">
#include <stdio.h>

int main() {
    for (int i = 1; i <= 10; i++) {
        printf("%d\\n", i);
    }
    return 0;
}
                    </div>
                    
                    <div class="tips-box">
                        <h3>✅ النقاط الأساسية:</h3>
                        <ul>
                            <li><bdi>for (init; condition; increment)</bdi></li>
                            <li><bdi>i = 1</bdi> يبدأ من 1</li>
                            <li><bdi>i <= 10</bdi> يتوقف عندما يتجاوز 10</li>
                            <li><bdi>i++</bdi> تزيد بمقدار 1 في كل مرة</li>
                        </ul>
                    </div>
                </div>
            `
        },
        5: {
            titleEn: 'Exercise 5: Mixed Exercises',
            titleAr: 'التمرين 5: تمارين مختلطة',
            contentEn: `
                <div class="lesson-details">
                    <h2>Exercise 5: Mixed Exercises</h2>
                    <h3>Task:</h3>
                    <p>Print the multiplication table of 5 (from 5×1 to 5×10).</p>
                    
                    <h3>Solution:</h3>
                    <div class="code-example">
#include <stdio.h>

int main() {
    printf("=== Multiplication Table of 5 ===\\n");
    for (int i = 1; i <= 10; i++) {
        printf("5 × %d = %d\\n", i, 5 * i);
    }
    return 0;
}
                    </div>
                    
                    <div class="tips-box">
                        <h3>✅ Key Points:</h3>
                        <ul>
                            <li>Combine loops with printf()</li>
                            <li>You can do math inside printf()</li>
                            <li>5 * i calculates the result</li>
                            <li>This pattern is common in exams</li>
                        </ul>
                    </div>
                </div>
            `,
            contentAr: `
                <div class="lesson-details">
                    <h2>التمرين 5: تمارين مختلطة</h2>
                    <h3>المهمة:</h3>
                    <p>اطبع جدول الضرب 5 (من 5×1 إلى 5×10).</p>
                    
                    <h3>الحل:</h3>
                    <div class="code-example">
#include <stdio.h>

int main() {
    printf("=== Multiplication Table of 5 ===\\n");
    for (int i = 1; i <= 10; i++) {
        printf("5 × %d = %d\\n", i, 5 * i);
    }
    return 0;
}
                    </div>
                    
                    <div class="tips-box">
                        <h3>✅ النقاط الأساسية:</h3>
                        <ul>
                            <li>اجمع الحلقات مع <bdi>printf()</bdi></li>
                            <li>يمكنك إجراء عمليات حسابية داخل <bdi>printf()</bdi></li>
                            <li><bdi>5 * i</bdi> تحسب النتيجة</li>
                            <li>هذا النمط شائع في الامتحانات</li>
                        </ul>
                    </div>
                </div>
            `
        }
    };
    
    const exercise = exercises[exerciseNum];
    if (exercise) {
        const content = currentLanguage === 'en' ? exercise.contentEn : exercise.contentAr;
        const contentDiv = document.getElementById('lessonContent');
        contentDiv.innerHTML = content;
        contentDiv.setAttribute('data-lesson', 'exercise_' + exerciseNum);
        document.getElementById('lessonModal').style.display = 'block';
    }
}

