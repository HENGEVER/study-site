/*
类型: 题型
标题: C语言 第9章 第3节 指针变量 —— 知识点和题型卡
科目: C语言
写入者: C语言科目项目
创建日期: 2026-12-07
状态: 完成

页码一律是印刷页。程序都用 gcc -std=c17 实测（64 位，指针占 8 字节；教材 VC++ 是 4 字节）。
老师 PPT 的 9.2 节就是教材 9.3 节；PPT 例号比教材少一（PPT 例9-3 = 教材例9-4）。
教材例题里 swap、exchange 没写返回类型（老写法），这里统一改成 void，main 末尾补 return 0。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "9.3",
    chapter: 9,
    title: "指针变量",
    pages: "教材 p228–239",
    sources: ["老师 PPT 第09章 p10–55（PPT 9.2 节）", "教材 9.3 p228–239（例9-2～9-9）", "辅导 习题解答 第9章 选择题1、11、20～22、25、29，读程序3、9、18 p135–143", "辅导 实验9 填空(1) p66"],
    updated: "2026-12-07",
    exam: "选择题年年有：与 ‹i=j;› 等价的是 ‹*p=*&j›（2015 选择26，教材选择1）；‹int a,*p;› 哪个赋值正确（辅导 选择11、22、29）；‹*p=a› 和 ‹int *p=&a› 的区别（辅导 选择20）。读程序常考指针作参数的函数：‹sub(&i)›、‹p(&x,y)› 带全局变量（辅导 读程序3、9）。总纲：指针赋值合法性 3 套卷都考过。",
    teacher: {
      ppt: "PPT 第 10–55 页（PPT 的 9.2 节）",
      items: [
        { t: R`^^存放变量地址的变量是指针变量^^；在程序中用^^“*”符号表示“指向”^^`, p: "PPT p11–12", go: "p1" },
        { t: R`定义：^^类型说明符 *变量名;^^，所指变量的类型称为指针的^^基类型^^`, p: "PPT p13", go: "p1" },
        { t: R`^^一个指针变量只能指向同类型的变量^^；^^指针变量基类型不同时是不相容的^^`, p: "PPT p14", go: "p2" },
        { t: R`可以看到指针变量的大小是统一的，^^统一为 2 或 4 个字节^^（红线）`, p: "PPT p16", go: "p3" },
        { t: R`^^未经赋值的指针变量不能使用^^；^^指针变量的赋值只能赋予地址^^，决不能赋予任何其他数据`, p: "PPT p17", go: "p5" },
        { t: R`取地址的一般形式：^^&变量名^^`, p: "PPT p18", go: "p4" },
        { t: R`把 a 的地址赋给 p 有两种方式：^^指针变量初始化的方法^^、^^赋值语句的方法^^（‹p=&a;›，不能写成 ‹*p=&a›）`, p: "PPT p19–20", go: "p5" },
        { t: R`通过指针间接访问：^^‹x=*ip;›^^`, p: "PPT p22", go: "p4" },
        { t: R`^^‹*p2=*p1;› 实际上就是 ‹j=i;›^^；改变指针的指向就能间接访问不同变量，^^这给程序员带来灵活性，也使程序代码编写得更为简洁、有效与通用^^`, p: "PPT p26（红线）", go: "p6" },
        { t: R`指针作函数参数：^^它的作用是将一个变量的地址传送到另一个函数中^^`, p: "PPT p31", go: "p8" },
        { t: R`错误的 swap：^^‹*temp›^^——^^因指针 temp 未指定，所以 *temp 无意义^^（^^错误点^^）`, p: "PPT p36", go: "t5" }
      ]
    },

    framework: {
      main: R`‹int *p;› 定义一个只能指向 int 的指针变量。‹p=&a;› 让 p 指向 a，之后 ‹*p› 就是 a 本身。把地址传给函数，函数里用 ‹*形参› 就能改主调函数的变量——这是指针最主要的用处。指针变量还能做有限的运算：赋值、加减整数、同一数组内相减和比较、和 0（NULL）比较。`,
      nodes: [
        { id: "D", go: "p1", col: 0, row: 0, kind: "map", label: "int *p;", sub: "基类型 int" },
        { id: "A", go: "p5", col: 1, row: 0, kind: "func", label: "p = &a;", sub: "只能赋地址" },
        { id: "S", go: "p4", col: 2, row: 0, kind: "prop", label: "*p 就是 a", sub: "间接访问" },
        { id: "F", go: "p8", col: 1, row: 1, kind: "func", label: "swap(&a,&b)", sub: "函数里改 *p1、*p2" },
        { id: "O", go: "p12", col: 2, row: 1, kind: "prop", label: "指针运算", sub: "±n · 相减 · 比较 · NULL" }
      ],
      edges: [
        { from: "D", to: "A", label: "赋值" },
        { from: "A", to: "S", label: "取内容" },
        { from: "A", to: "F", label: "传地址" },
        { from: "S", to: "O", label: "还能" }
      ],
      keys: [
        { q: R`‹int *p=&a;› 和 ‹*p=a;› 里的 *p 一样吗？`, a: R`不一样。前者是定义，* 是说明符，把 &a 赋给 p；后者是运算，把 a 的值赋给 p 所指的变量（辅导 选择题20 答案 D）。` },
        { q: R`swap 要交换主函数里的 a、b，形参该怎么写？函数体交换什么？`, a: R`形参写 ‹int *p1, int *p2›，调用 ‹swap(&a,&b)›，函数体交换 ‹*p1› 和 ‹*p2›（教材 例9-4 p233）。` },
        { q: R`两个指针能相加吗？能相减吗？`, a: R`不能相加；指向同一数组时可以相减，结果是相差的元素个数（教材 p238）。` }
      ]
    },

    points: [
      {
        group: "一、定义指针变量",
        items: [
          {
            id: "p1", th: "PPT p11–13", kind: "定义", name: "定义格式和基类型", page: "教材 p228–229",
            body: R`一般形式：^^类型说明符 *变量名;^^。==* 表示这是指针变量==，类型说明符是它所指变量的类型，叫指针的^^基类型^^。‹int *p1;› 表示 p1 可以指向某个 int 变量，至于指向哪一个，要看给它赋了谁的地址。程序里用 * 表示“指向”：p 指向 i 时，‹*p=3;› 和 ‹i=3;› 作用相同。`,
            notes: [R`‹int *ip; float *fp; char *cp;› 分别是指向整型、浮点型、字符型的指针变量（教材 p229）`],
            quiz: R`‹float *fp;› 的基类型是什么？变量名是 fp 还是 *fp？`
          },
          {
            id: "p2", th: "PPT p14", kind: "规则", name: "只能指向同类型变量", page: "教材 p229",
            body: R`^^一个指针变量只能指向同类型的变量^^：fp 只能指向 float 变量，不能时而指向 float、时而指向 char。^^指针变量基类型不同时是不相容的^^，一般不能相互赋值、协作。`,
            notes: [],
            quiz: R`‹int a; float *fp;› 能不能写 ‹fp=&a;›？`
          },
          {
            id: "p3", th: "PPT p16", kind: "结论", name: "指针变量占几个字节", page: "教材 p229",
            body: R`不管基类型是什么，同一个系统里==指针变量的大小都一样==。教材在 VC++ 里是 4 字节、Win-TC 里是 2 字节，PPT 说^^统一为 2 或 4 个字节^^。!!gcc 64 位系统上是 8 字节!!，考试按教材答 4（或 2）。`,
            notes: [R`‹sizeof(int*)›、‹sizeof(char*)›、‹sizeof(double*)› 在同一系统中相等`],
            quiz: R`‹char *cp;› 和 ‹double *dp;› 谁占的字节多？`
          }
        ]
      },
      {
        group: "二、引用指针变量",
        items: [
          {
            id: "p4", th: "PPT p18、p22", kind: "定义", name: "& 和 * 两个运算符", page: "教材 p229–230",
            body: R`‹&› 是==取地址运算符==，一般形式 ^^&变量名^^，‹&a› 就是 a 的地址；‹*› 是==指针运算符（间接访问运算符）==，‹*p› 是 p 所指向的变量。p 指向 i 时，^^‹x=*ip;›^^ 就等价于 ‹x=i;›。两个运算符都是单目、==右结合==：‹*&a› 就是 a，‹&*p› 就是 p。`,
            notes: [R`变量的具体地址由编译系统分配，用户不知道，只能用 & 去取（教材 p229）`],
            quiz: R`p 指向 a 时，‹&*p› 和 ‹*&a› 分别是什么？`
          },
          {
            id: "p5", th: "PPT p17、p19–20", kind: "规则", name: "给指针变量赋值的两种方法", page: "教材 p229–230",
            body: R`^^未经赋值的指针变量不能使用^^，否则会造成系统混乱；^^指针变量的赋值只能赋予地址^^。两种方法：① ^^指针变量初始化的方法^^：‹int a, *p=&a;›；② ^^赋值语句的方法^^：‹int a, *p; p=&a;›。!!不能写成 ‹*p=&a;›!!（*p 是 int 变量，不能放地址）；!!不允许把整数直接赋给指针 ‹p=1000;›!!。`,
            notes: [R`例外：可以赋 0（NULL），表示空指针（教材 p238）`],
            quiz: R`‹int a, *p;› 之后，‹p=&a;› 和 ‹*p=&a;› 哪个对？`
          },
          {
            id: "p6", th: "PPT p23–26", kind: "结论", name: "改指向和改内容", page: "教材 p231",
            body: R`设 ‹p1=&i; p2=&j;›。执行 ‹p2=p1;› 是==改指向==：p2 也指向 i，‹*p2› 就是 i，j 不变（图9-3(b)）。执行 ‹*p2=*p1;› 是==改内容==：把 i 的值赋给 j，^^‹*p2=*p1;› 实际上就是 ‹j=i;›^^（图9-3(c)）。间接访问比直接访问慢、也不直观，但改变指向就能用同一段代码访问不同变量，^^这给程序员带来灵活性^^。`,
            notes: [],
            quiz: R`i=97、j=98，p1 指向 i、p2 指向 j。分别执行 ‹p2=p1;› 和 ‹*p2=*p1;› 后，j 各是多少？`
          },
          {
            id: "p7", kind: "规则", name: "*px 在表达式里", page: "教材 p231",
            body: R`px 指向 x 时，==‹*px› 可以出现在 x 能出现的任何地方==：‹y=*px+5;› 是 x 加 5 赋给 y；‹y=++*px;› 相当于 ‹++(*px)›，先把 x 加 1 再赋给 y；‹y=*px++;› 相当于 ‹y=*px; px++;›——!!加的是指针，不是 x!!。要让 x 自增后再用，写 ‹(*px)++›。`,
            notes: [R`++ 和 * 同优先级，右结合，所以 ‹*px++› 是 ‹*(px++)›（教材 p241）`],
            quiz: R`x=10、px=&x，执行 ‹y=(*px)++;› 后 x 和 y 各是几？`
          }
        ]
      },
      {
        group: "三、指针变量作函数参数",
        items: [
          {
            id: "p8", th: "PPT p31–36", kind: "方法", name: "传地址才能改实参", page: "教材 p233–234",
            body: R`指针作函数参数，^^它的作用是将一个变量的地址传送到另一个函数中^^。仍然是==单向值传递==，只不过传过去的值是地址：形参 p1 得到 &a，函数里改 ‹*p1› 就是改 a。所以交换两数必须写 ‹void swap(int *p1,int *p2)›、调用 ‹swap(&a,&b)›、函数体交换 ‹*p1› 和 ‹*p2›。!!形参写成 ‹int x,int y›、交换 x 和 y，主函数的 a、b 不变!!（图9-5）。`,
            notes: [R`函数体里用 ‹int *temp; *temp=*p1;› 交换是错的：temp 没指向任何变量，*temp 无意义；临时变量要用普通 int（教材 p234）`, R`用指针作参数，一次调用就能“带回”多个值（例9-6 三个数排序）`],
            quiz: R`‹void f(int *p){ *p=*p*2; }› 中，调用 ‹f(&x);› 前 x=3，调用后 x 是几？`
          },
          {
            id: "p9", kind: "结论", name: "改形参指针不影响实参指针", page: "教材 p234–235",
            body: R`例9-5 在 swap 里写 ‹p=p1; p1=p2; p2=p;›，只交换了两个形参指针自己的值；函数返回后形参释放，==实参 pointer_1、pointer_2 的指向没变==，a、b 也没变。规律：==函数里改“*形参”才影响外面，改“形参”本身不影响==。`,
            notes: [R`辅导 读程序18：‹point(char *p){p+=3;}› 调用后，主函数里的 p 还指向 b[0]`],
            quiz: R`为什么例9-5 交换了 p1、p2 却没起作用？`
          }
        ]
      },
      {
        group: "四、指针变量的运算",
        items: [
          {
            id: "p10", kind: "规则", name: "* 号的几种含义", page: "教材 p235–236、268",
            body: R`取内容运算符 * 是单目运算符、右结合，后面必须跟指针。要和定义里的 * 区分：==定义中的 * 是类型说明符==，表示后面的变量是指针；==表达式中的 * 是运算符==，表示取所指变量的值。例：‹int i=1, *p=&i; *p=i*2;› 第 1 个 * 是指针定义符，第 2 个是间址运算符，第 3 个是乘号。`,
            notes: [],
            quiz: R`‹int a=5, *p=&a; printf("%d", *p);› 两处 * 各是什么意思？`
          },
          {
            id: "p11", kind: "规则", name: "指针赋值的几种形式", page: "教材 p236–237",
            body: R`① 初始化赋值；② 变量地址赋给同类型指针 ‹pa=&a;›；③ 同类型指针互相赋值 ‹pb=pa;›；④ 数组首地址赋给指针 ‹pa=a;› 或 ‹pa=&a[0];›；⑤ 字符串首地址赋给字符指针 ‹pc="C Language";›；⑥ 函数入口地址赋给函数指针 ‹pf=fun;›。==赋进去的永远是地址==，不是整个数组或字符串。`,
            notes: [R`④⑤⑥ 分别在 9.4、9.5、9.6 细讲`],
            quiz: R`‹char *pc="C Language";› 把整个字符串放进 pc 了吗？`
          },
          {
            id: "p12", kind: "规则", name: "加减整数、相减、比较、空指针", page: "教材 p237–238",
            body: R`① ==加减整数只对指向数组的指针有意义==：‹pa+n› 指向后面第 n 个元素，地址实际加 ‹n×sizeof(基类型)›，不是加 n；② ==指向同一数组的两个指针可以相减==，差是相隔的元素个数（地址差 ÷ 元素字节数），!!两个指针不能相加!!；③ 同一数组内可以比较：‹pf1==pf2› 指同一元素，‹pf1>pf2› 表示 pf1 在高地址；④ 可以和 0 比较：‹int *p=NULL;› 是空指针，不指向任何变量。==赋 0 和不赋值不同==：没赋值是随机值不能用，赋 NULL 后只是不指向具体变量。`,
            notes: [R`pf1=2010H、pf2=2000H、float 占 4 字节：‹pf1-pf2› 是 (2010H−2000H)/4=4（教材 p238）`],
            quiz: R`int 数组里 p 指向 a[1]，‹p+2› 指向谁？地址比 p 大多少字节（int 占 4 字节）？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", th: "PPT p28–29", kind: "读程序", level: "期末", output: "100,10\n100,10\n100 1\n", name: "指针指向变量，*&a 和 &*p（例9-2）",
        signal: R`程序先 ‹p=&a;›，再输出 ‹*p›、‹*&a›、‹&*p›`,
        example: {
          q: R`写出程序的输出（教材思考题打印的是地址，这里改成比较）：
~~~c
#include <stdio.h>
int main(void)
{
    int a, b, *pointer_1, *pointer_2;
    a = 100; b = 10;
    pointer_1 = &a;
    pointer_2 = &b;
    printf("%d,%d\n", a, b);
    printf("%d,%d\n", *pointer_1, *pointer_2);
    printf("%d %d\n", *&a, &*pointer_1 == pointer_1);
    return 0;
}
~~~`,
          src: "教材 例9-2 及思考 p231–232"
        },
        idea: {
          key: R`定义里的 ‹*pointer_1› 只说明它是指针；赋值后表达式里的 ‹*pointer_1› 就是 a。& 和 * 互为逆运算。`,
          how: [R`pointer_1 指向 a，pointer_2 指向 b`, R`‹*pointer_1› 是 a=100，‹*pointer_2› 是 b=10`, R`‹*&a› 是 a；‹&*pointer_1› 是 pointer_1，比较结果为真，输出 1`],
          refs: [{ src: "教材 p232", text: R`程序第 5 行和第 6 行的“pointer_1=&a”和“pointer_2=&b”不能写成“*pointer_1=&a”和“*pointer_2=&b”` }]
        },
        first: R`第一、二行都是 ‹100,10›`,
        steps: [R`第三行 ‹100 1›（gcc 实测）`],
        pitfall: R`把定义 ‹int *pointer_1;› 中的 * 也当成取内容`,
        practice: "教材 例9-2 及思考（p231–232）"
      },
      {
        id: "t2", th: "PPT p30", kind: "读程序", level: "期末", input: "5,9\n", output: "\na=5,b=9\nmax=9,min=5\n", name: "交换两个指针的指向（例9-3）",
        signal: R`if 里交换的是两个指针变量 ‹p=p1; p1=p2; p2=p;›，最后既输出 a、b 又输出 *p1、*p2`,
        example: {
          q: R`输入 ‹5,9›，写出输出：
~~~c
#include <stdio.h>
int main(void)
{
    int *p1, *p2, *p, a, b;
    scanf("%d,%d", &a, &b);
    p1 = &a; p2 = &b;
    if (a < b) { p = p1; p1 = p2; p2 = p; }
    printf("\na=%d,b=%d\n", a, b);
    printf("max=%d,min=%d\n", *p1, *p2);
    return 0;
}
~~~`,
          src: "教材 例9-3 p232"
        },
        idea: {
          key: R`交换的是指针的值（指向），a、b 本身没动；交换后 p1 指向较大的 b。`,
          how: [R`5<9，交换后 p1 指向 b、p2 指向 a`, R`a、b 原样输出 5、9`, R`‹*p1› 是 9，‹*p2› 是 5`],
          refs: [{ src: "教材 p232", text: R`交换两指针变量的值，意味着 p1, p2 的指向改变了……a, b 的值没变化` }]
        },
        trace: { cols: ["步骤", "p1 指向", "p2 指向", "a", "b"], rows: [["赋值后", "a", "b", "5", "9"], ["a<b 交换后", "b", "a", "5", "9"]] },
        first: R`第一行是空行（格式串以 \n 开头）`,
        steps: [R`输出空行、‹a=5,b=9›、‹max=9,min=5›（gcc 实测）`],
        pitfall: R`以为交换指针后 a、b 也交换了`,
        practice: "教材 例9-3（p232）"
      },
      {
        id: "t3", th: "PPT p32–35", kind: "填空", level: "期末", input: "100,200\n", output: "after swap: 200,100\n", name: "用指针作参数交换两数（例9-4）",
        signal: R`要写一个函数交换主函数里两个变量的值`,
        example: {
          q: R`补全 swap，使输入 ‹100,200› 时输出 ‹after swap: 200,100›：
~~~c
#include <stdio.h>
void swap(int *p1, int *p2)
{
    int temp;
    【1】;
    【2】;
    【3】;
}
int main(void)
{
    int a, b, *pointer_1, *pointer_2;
    scanf("%d,%d", &a, &b);
    pointer_1 = &a; pointer_2 = &b;
    if (a < b) swap(pointer_1, pointer_2);
    printf("after swap: %d,%d\n", a, b);
    return 0;
}
~~~`,
          src: "教材 例9-4 p233"
        },
        idea: {
          key: R`交换的是 p1、p2 所指的变量 ‹*p1›、‹*p2›；临时变量 temp 是普通 int。`,
          how: [R`先把 *p1 存到 temp`, R`*p2 赋给 *p1`, R`temp 赋给 *p2`],
          refs: [{ src: "教材 p233", text: R`接着执行 swap 函数的函数体使 *p1 和 *p2 的值互换，也就是使 a 和 b 的值互换（这是采用指针型参数所具有的独特效果）` }]
        },
        blanks: [{ a: "temp = *p1", why: "temp 是 int，存的是 a 的值" }, { a: "*p1 = *p2", why: "把 b 的值放进 a" }, { a: "*p2 = temp", why: "原来 a 的值放进 b" }],
        first: R`第 1 空 ‹temp=*p1›，不是 ‹temp=p1›`,
        steps: [R`调用时 p1=&a、p2=&b，函数结束后 a=200、b=100（gcc 实测）`],
        pitfall: R`写成 ‹temp=p1; p1=p2; p2=temp;›：只交换了形参指针（就是例9-5 的错误）`,
        practice: "教材 例9-4（p233）；总纲自测：手写“用指针交换两数的函数”"
      },
      {
        id: "t4", th: "PPT p39–41", kind: "读程序", level: "期末", input: "100,200\n", output: "after swap: 100,200\n", name: "交换形参指针不起作用（例9-5）",
        signal: R`swap 函数体里交换的是 p1、p2 本身（没有 *）`,
        example: {
          q: R`输入 ‹100,200›，写出输出：
~~~c
#include <stdio.h>
void swap(int *p1, int *p2)
{
    int *p;
    p = p1; p1 = p2; p2 = p;
}
int main(void)
{
    int a, b, *pointer_1, *pointer_2;
    scanf("%d,%d", &a, &b);
    pointer_1 = &a; pointer_2 = &b;
    if (a < b) swap(pointer_1, pointer_2);
    printf("after swap: %d,%d\n", *pointer_1, *pointer_2);
    return 0;
}
~~~`,
          src: "教材 例9-5 p234–235"
        },
        idea: {
          key: R`形参 p1、p2 是实参的副本；交换副本，实参 pointer_1、pointer_2 仍指向 a、b，a、b 也没变。`,
          how: [R`调用：p1=&a、p2=&b`, R`函数内 p1、p2 互换指向，返回后被释放`, R`主函数 ‹*pointer_1› 仍是 a=100`],
          refs: [{ src: "教材 p235", text: R`函数返回后实参指针变量没有变化；指针形参的交换更没有改变主程序中a和b变量的值` }]
        },
        first: R`看 swap 里有没有 *：没有，只换了形参`,
        steps: [R`输出 ‹after swap: 100,200›（gcc 实测）`],
        pitfall: R`以为 a<b 时调用了 swap，结果就一定交换`,
        practice: "教材 例9-5（p234）；辅导 读程序18（p143 起）"
      },
      {
        id: "t5", th: "PPT p36–37", kind: "辨析", level: "期末", nocheck: "改错和判断", name: "三种错误的交换函数",
        signal: R`给出几个版本的 swap 或改指针的函数，问哪个能真正改变主函数的变量`,
        example: { q: R`主函数 ‹int a=1,b=2;›，判断下列说法是否正确。`, src: "教材 p234–235（错误 swap、例9-5）；辅导 读程序18 p143 起" },
        idea: {
          key: R`能改主函数变量的条件：传地址，并且在函数里给“*形参”赋值；临时变量不能是没指向的指针。`,
          how: [R`形参是普通变量：值传递，改不了`, R`形参是指针，但只改形参指针本身：改不了`, R`函数里用了没赋值的指针 ‹*temp›：错误`],
          refs: [{ src: "教材 p234", text: R`此语句有问题，因指针变量 temp 定义后未具体指向，所以 *temp 无意义` }]
        },
        choices: [
          { s: R`‹void swap(int x,int y){int t=x;x=y;y=t;}›，调用 ‹swap(a,b)› 后 a=2、b=1`, ok: false, why: R`单向值传递，只交换了形参 x、y（图9-5）` },
          { s: R`‹void swap(int *p1,int *p2){int *temp; *temp=*p1; *p1=*p2; *p2=*temp;}› 是正确的交换函数`, ok: false, why: R`temp 没有指向任何变量，‹*temp=*p1› 往随机地址写数据（PPT p36 标“错误点”）` },
          { s: R`‹void swap(int *p1,int *p2){int *p; p=p1; p1=p2; p2=p;}› 调用 ‹swap(&a,&b)› 后 a=2、b=1`, ok: false, why: R`只交换了形参指针（例9-5）` },
          { s: R`‹void swap(int *p1,int *p2){int t; t=*p1; *p1=*p2; *p2=t;}› 调用 ‹swap(&a,&b)› 后 a=2、b=1`, ok: true, why: R`例9-4 的正确写法` },
          { s: R`‹void point(char *p){p+=3;}›，主函数 ‹char b[4]={'a','b','c','d'},*p=b; point(p); printf("%c",*p);› 输出 d`, ok: false, why: R`改的是形参 p，主函数的 p 仍指向 b[0]，输出 a（辅导 读程序18）` }
        ],
        first: R`每个版本都问：改的是“*形参”还是“形参”？`,
        steps: [R`只有第 4 项正确`, R`改错：第 2 项把 ‹int *temp;› 改成 ‹int temp;›，再写 ‹temp=*p1; … *p2=temp;›`],
        pitfall: R`觉得形参是指针就一定能改实参`,
        practice: "教材 p234–235；辅导 读程序18（p143 起）"
      },
      {
        id: "t6", th: "PPT p42", kind: "编程", level: "期末", input: "100,200,300\n", output: "after exchange: 300,200,100\n", name: "三个数从大到小（例9-6、习题编程1）",
        signal: R`要求“用指针方法”把 3 个数按大小顺序输出`,
        example: { q: R`输入 3 个整数（逗号隔开），用指针作函数参数，按从大到小的顺序输出。`, src: "教材 例9-6 p235；教材 习题 编程1 p273" },
        idea: {
          key: R`写一个交换 ‹*p1›、‹*p2› 的 swap；再比较三次：1 和 2、1 和 3、2 和 3，小的往后换。`,
          how: [R`swap(int *pt1,int *pt2) 交换所指的值`, R`exchange 里三次 if，把最大的换到 q1、次大的换到 q2`, R`主函数传 &a、&b、&c`],
          refs: [{ src: "教材 p235", text: R`if (*q1 < *q2) swap(q1, q2); if (*q1 < *q3) swap(q1, q3); if (*q2 < *q3) swap(q2, q3);` }]
        },
        first: R`先写出 swap，再想比较顺序`,
        steps: [R`程序：
~~~c
#include <stdio.h>
void swap(int *pt1, int *pt2)
{
    int temp;
    temp = *pt1; *pt1 = *pt2; *pt2 = temp;
}
void exchange(int *q1, int *q2, int *q3)
{
    if (*q1 < *q2) swap(q1, q2);
    if (*q1 < *q3) swap(q1, q3);
    if (*q2 < *q3) swap(q2, q3);
}
int main(void)
{
    int a, b, c, *p1, *p2, *p3;
    scanf("%d,%d,%d", &a, &b, &c);
    p1 = &a; p2 = &b; p3 = &c;
    exchange(p1, p2, p3);
    printf("after exchange: %d,%d,%d\n", a, b, c);
    return 0;
}
~~~`, R`输入 ‹100,200,300› 输出 ‹after exchange: 300,200,100›（gcc 实测）`],
        score: [R`swap 形参是指针、交换 ‹*pt1›、‹*pt2›`, R`三次比较顺序对：先定最大，再定次大`, R`调用时传地址（或已指向 a、b、c 的指针）`],
        pitfall: R`exchange 里直接比较 ‹q1<q2›：比的是地址，不是值`,
        practice: "教材 例9-6（p235）、习题 编程1（p273）"
      },
      {
        id: "t7", kind: "读程序", level: "期末", output: "x=10 y=15\nx=11 y=11\nx=12 y=11\n", name: "++*px 和 (*px)++",
        signal: R`表达式里 * 和 ++ 挨在一起：‹++*px›、‹(*px)++›、‹*px++›`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
int main(void)
{
    int x = 10, y, *px = &x;
    y = *px + 5;
    printf("x=%d y=%d\n", x, y);
    y = ++*px;
    printf("x=%d y=%d\n", x, y);
    y = (*px)++;
    printf("x=%d y=%d\n", x, y);
    return 0;
}
~~~`,
          src: "教材 9.3.2 p231（y=*px+5、y=++*px、y=*px++ 三个语句）"
        },
        idea: {
          key: R`‹*px› 就是 x：‹++*px› 是 ‹++x›，先加后用；‹(*px)++› 是 ‹x++›，先用后加。`,
          how: [R`‹y=*px+5›：y=15，x 不变`, R`‹y=++*px›：x 先变 11，y=11`, R`‹y=(*px)++›：y 取 11，x 再变 12`],
          refs: [{ src: "教材 p231", text: R`y=++*px; /*px 的内容加上 1 之后赋给 y,++*px 相当于++(*px),++与*运算右结合*/` }]
        },
        trace: { cols: ["语句", "x", "y"], rows: [["y=*px+5", "10", "15"], ["y=++*px", "11", "11"], ["y=(*px)++", "12", "11"]] },
        first: R`第一行 ‹x=10 y=15›`,
        steps: [R`输出三行 ‹x=10 y=15›、‹x=11 y=11›、‹x=12 y=11›（gcc 实测）`, R`若写 ‹y=*px++;›：y=12，但加的是 px，之后 px 不再指向 x（指针加减只对数组有意义）`],
        pitfall: R`把 ‹*px++› 当成 ‹(*px)++›`,
        practice: "教材 p231；9.4 题型“*p++、(*p)++、*++p”"
      },
      {
        id: "t8", th: "PPT p19–20", kind: "辨析", level: "期末", nocheck: "判断题", name: "指针赋值语句哪个对（选择题1、11、20～22、25、29）",
        signal: R`选项全是 ‹p=…›、‹*p=…›、‹&…›，问哪个正确或哪个等价`,
        example: { q: R`判断下列说法是否正确。`, src: "辅导 习题解答 第9章 选择题1、11、20、21、22、25、29 p135–137；2015 期末 选择26" },
        idea: {
          key: R`看等号两边类型是否一致：指针变量 p 放地址（&a、另一个同类型指针）；‹*p› 是 int，放整数；还要看 p 是否已经指向了变量。`,
          how: [R`把每一边化成“地址”或“值”`, R`‹*&j› 就是 j；‹&*p› 就是 p`, R`‹*p=…› 之前 p 必须已经指向某个变量`],
          refs: [{ src: "教材 p230", text: R`地址赋值时指针变量前不能再加“*”说明符，如写为 *p=&a 也是错误的` }]
        },
        choices: [
          { s: R`‹int i, j=7, *p=&i;› 中，与 ‹i=j;› 等价的是 ‹*p=*&j;›`, ok: true, why: R`‹*p› 是 i，‹*&j› 是 j（选择题1 答案 B，2015 期末 选择26）` },
          { s: R`‹int a, *p;› 中，‹*p=a› 是正确的赋值表达式`, ok: false, why: R`p 还没指向任何变量，‹*p› 无意义；正确的是 ‹p=&a›（选择题11 答案 D）` },
          { s: R`‹int a=5;› 之后的 ‹(1) int *p=&a; (2) *p=a;›：(1) 使 p 指向 a，(2) 把 a 的值赋给 p 所指的对象`, ok: true, why: R`选择题20 答案 D` },
          { s: R`‹int *point, a=4; point=&a;› 中 ‹&a›、‹&*point›、‹point› 都代表地址`, ok: true, why: R`‹*&a›、‹*point› 是值，‹&*point› 是地址（选择题21 答案 D）` },
          { s: R`‹int *p, m=5, n;› 中 ‹p=&n; scanf("%d", &p);› 正确`, ok: false, why: R`p 已经是地址，再取 &p 是指针变量自己的地址；正确的是 ‹p=&n; *p=m;›（选择题22 答案 D）` },
          { s: R`‹int a=0, *p=&a, **q=&p;› 中 ‹*q=2› 是正确的赋值`, ok: false, why: R`‹*q› 是指针 p，不能赋整数 2；正确的是 ‹*p=5›（选择题25 答案 D）` },
          { s: R`‹int *p1, *p2, m=5, n;› 中 ‹p1=&m; p2=p1;› 都正确`, ok: true, why: R`同类型指针可以互相赋值（选择题29 答案 C）` }
        ],
        first: R`先找“p 有没有指向”`,
        steps: [R`正确：第 1、3、4、7 项`],
        pitfall: R`见到 ‹*p=a› 就以为是“p 指向 a”`,
        practice: "辅导 选择题1、11、20、21、22、25、29（p135–137）"
      },
      {
        id: "t9", th: "PPT p54", kind: "读程序", output: "a=10\nb=20\na+b=30\na*b=200\ns=30\nt=200\n", name: "用指针求和与积（例9-8）",
        signal: R`表达式里有 ‹*pa**pb› 这种连写的 *`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
int main(void)
{
    int a = 10, b = 20, s, t, *pa, *pb;
    pa = &a;
    pb = &b;
    s = *pa + *pb;
    t = *pa * *pb;
    printf("a=%d\nb=%d\na+b=%d\na*b=%d\n", a, b, a + b, a * b);
    printf("s=%d\nt=%d\n", s, t);
    return 0;
}
~~~`,
          src: "教材 例9-8 p238"
        },
        idea: {
          key: R`‹*pa› 就是 a，‹*pb› 就是 b；‹*pa**pb› 读作 ‹(*pa)*(*pb)›，中间那个 * 是乘号。`,
          how: [R`s=10+20=30`, R`t=10×20=200`],
          refs: [{ src: "教材 p238", text: R`t=*pa**pb; /*本行是求 a*b 之积 */` }]
        },
        first: R`前四行直接用 a、b 算`,
        steps: [R`输出 6 行：a=10、b=20、a+b=30、a*b=200、s=30、t=200（gcc 实测）`],
        pitfall: R`把 ‹*pa**pb› 看成二级指针`,
        practice: "教材 例9-8（p238）"
      },
      {
        id: "t10", th: "PPT p55", kind: "读程序", input: "5 9 2\n", output: "input three numbers:\nmax=9\nmin=2\n", name: "指针指向最大最小值（例9-9）",
        signal: R`用两个指针 pmax、pmin 记住最大、最小的那个变量，最后输出 ‹*pmax›、‹*pmin›`,
        example: {
          q: R`输入 ‹5 9 2›，写出输出：
~~~c
#include <stdio.h>
int main(void)
{
    int a, b, c, *pmax, *pmin;
    printf("input three numbers:\n");
    scanf("%d%d%d", &a, &b, &c);
    if (a > b) { pmax = &a; pmin = &b; }
    else { pmax = &b; pmin = &a; }
    if (c > *pmax) pmax = &c;
    if (c < *pmin) pmin = &c;
    printf("max=%d\nmin=%d\n", *pmax, *pmin);
    return 0;
}
~~~`,
          src: "教材 例9-9 p238–239"
        },
        idea: {
          key: R`指针记住的是“哪个变量”，和 c 比较时用 ‹*pmax› 取值。`,
          how: [R`5>9 不成立：pmax=&b、pmin=&a`, R`2>9 不成立；2<5 成立：pmin=&c`, R`输出 9 和 2`],
          refs: [{ src: "教材 p239", text: R`if(c> *pmax) pmax=&c; if(c<*pmin) pmin=&c;` }]
        },
        first: R`先输出提示行`,
        steps: [R`输出 ‹input three numbers:›、‹max=9›、‹min=2›（gcc 实测）`],
        pitfall: R`写成 ‹if(c>pmax)›：拿 int 和地址比`,
        practice: "教材 例9-9（p238）"
      },
      {
        id: "t11", kind: "读程序", level: "期末", output: "   2   4", name: "函数通过指针改循环变量（辅导 读程序3）",
        signal: R`把循环变量的地址 ‹&i› 传进函数，函数里改了 ‹*s›`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
int sub(int *s)
{
    int t = 0;
    *s += 1;
    t += *s;
    return t;
}
int main(void)
{
    int i;
    for (i = 1; i < 4; i++) printf("%4d", sub(&i));
    return 0;
}
~~~`,
          src: "辅导 习题解答 第9章 读程序3 p140–141；教材 习题 读程序3 p271"
        },
        idea: {
          key: R`‹*s› 就是 i：每调用一次 i 先加 1，再被 for 的 i++ 加 1，一轮加 2。`,
          how: [R`i=1：函数里 i 变 2，返回 2；for 让 i 变 3`, R`i=3：函数里 i 变 4，返回 4；i 变 5，不再小于 4`],
          refs: [{ src: "辅导 p140", text: R`参考答案：2 4` }]
        },
        trace: { cols: ["进入循环时 i", "函数里 *s", "输出", "i++ 后"], rows: [["1", "2", "   2", "3"], ["3", "4", "   4", "5（结束）"]] },
        first: R`第一次输出 2，不是 1`,
        steps: [R`输出 ‹   2   4›（每个占 4 列，gcc 实测）`],
        pitfall: R`忘了函数改的就是 i，按 1、2、3 输出三次`,
        practice: "辅导 读程序3（p140–141）"
      },
      {
        id: "t12", kind: "读程序", level: "期末", output: "4,2,7#4,1,6", name: "形参名和全局变量同名（辅导 读程序9）",
        signal: R`全局变量 x、y、z，函数形参也叫 x、y，第一个形参是指针`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
int x, y, z;
void p(int *x, int y)
{
    --*x; y++;
    z = *x + y;
}
int main(void)
{
    x = 5; y = 2; z = 0;
    p(&x, y); printf("%d,%d,%d#", x, y, z);
    p(&y, x); printf("%d,%d,%d", x, y, z);
    return 0;
}
~~~`,
          src: "辅导 习题解答 第9章 读程序9 p143 起"
        },
        idea: {
          key: R`函数里的 x、y 是形参，挡住同名全局变量；只有 z 是全局的。‹*x› 是谁要看实参传了谁的地址。`,
          how: [R`第一次：形参 x=&全局x，形参 y=2。‹--*x› 使全局 x=4；形参 y=3；z=4+3=7`, R`第二次：形参 x=&全局y，形参 y=全局x=4。‹--*x› 使全局 y=1；形参 y=5；z=1+5=6`],
          refs: [{ src: "辅导 p142", text: R`参考答案：4,2,7#4,1,6` }]
        },
        trace: { cols: ["调用", "*x 是", "全局 x", "全局 y", "z"], rows: [["p(&x,y)", "全局 x", "4", "2", "7"], ["p(&y,x)", "全局 y", "4", "1", "6"]] },
        first: R`形参 ‹y++› 不影响全局 y`,
        steps: [R`输出 ‹4,2,7#4,1,6›（gcc 实测）`],
        pitfall: R`第二次调用把 ‹--*x› 算到全局 x 上`,
        practice: "辅导 读程序9（p143 起）"
      },
      {
        id: "t13", kind: "填空", level: "期末", input: "3 8 5\n", output: "max=8\n", name: "通过指针找三个数的最大值（实验9 填空1）",
        signal: R`所有比较、赋值都通过 ‹*px›、‹*pmax› 完成`,
        example: {
          q: R`补全程序，输入 ‹3 8 5› 输出 ‹max=8›：
~~~c
#include <stdio.h>
int main(void)
{
    int x, y, z, max, *px, *py, *pz, *pmax;
    scanf("%d%d%d", &x, &y, &z);
    px = &x; py = 【1】; pz = &z; pmax = &max;
    【2】;
    if (*pmax < *py) *pmax = *py;
    if (*pmax < *pz) 【3】;
    printf("max=%d\n", max);
    return 0;
}
~~~`,
          src: "辅导 实验9 程序填空(1) p66"
        },
        idea: {
          key: R`pmax 指向 max，‹*pmax› 就是 max：先让 max=x，再和 y、z 比。`,
          how: [R`py 指向 y`, R`max 的初值取 x：‹*pmax=*px›`, R`z 更大时 ‹*pmax=*pz›`],
          refs: [{ src: "辅导 p66", text: R`以下程序通过指针运算找出 3 个数中的最大值, 并输出到屏幕上` }]
        },
        blanks: [{ a: "&y", why: "指针只能赋地址" }, { a: "*pmax = *px", why: "max 的初值取 x" }, { a: "*pmax = *pz", why: "和上一行对称" }],
        first: R`第 1 空 ‹&y›`,
        steps: [R`输出 ‹max=8›（gcc 实测）`],
        pitfall: R`第 2 空写 ‹pmax=px›：让 pmax 改指 x，后面再赋值就把 x 改了，max 没被赋值`,
        practice: "辅导 实验9 填空(1)（p66）"
      },
      {
        id: "t14", kind: "读程序", output: "5 1 0\n1\n4\n", name: "两个指针相减和比较",
        signal: R`两个指针指向同一个数组，问 ‹p1-p2›、‹p1>p2›、‹p1==p2›`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
int main(void)
{
    int a[10];
    float f[10];
    int *p1 = &a[7], *p2 = &a[2];
    float *pf1 = &f[4], *pf2 = &f[0];
    printf("%d %d %d\n", (int)(p1 - p2), p1 > p2, p1 == p2);
    p2 = p2 + 5;
    printf("%d\n", p1 == p2);
    printf("%d\n", (int)(pf1 - pf2));
    return 0;
}
~~~`,
          src: "教材 9.3.4 p237–238（两指针相减、关系运算）"
        },
        idea: {
          key: R`相减得元素个数，不是字节数；比较看谁在后面（高地址）。`,
          how: [R`p1 指 a[7]，p2 指 a[2]：差 5，p1 在后，不相等`, R`p2+5 指 a[7]，和 p1 相等`, R`pf1-pf2：地址差 16 字节 ÷ 4 = 4`],
          refs: [{ src: "教材 p238", text: R`两指针变量相减所得之差是两个指针所指数组元素之间相差的元素个数` }]
        },
        first: R`‹p1-p2› 是 5`,
        steps: [R`输出 ‹5 1 0›、‹1›、‹4›（gcc 实测）`],
        pitfall: R`把相减结果算成字节数 20`,
        practice: "教材 p237–238"
      }
    ],

    pitfalls: [
      { wrong: R`‹int *p; *p=5;›`, why: R`p 没有指向任何变量，往随机地址写数据（野指针）`, right: R`先让 p 指向变量：‹int a, *p=&a; *p=5;›`, test: R`‹int *p; scanf("%d", p);› 有什么问题？`, ans: R`p 未赋值，scanf 往不确定的地址写`, link: "知识点 给指针变量赋值的两种方法" },
      { wrong: R`‹int a, *p; *p=&a;›`, why: R`*p 是 int 变量，不能放地址；而且 p 还没指向`, right: R`‹p=&a;› 或定义时 ‹int *p=&a;›`, test: R`定义 ‹int *p=&a;› 时的 * 和语句 ‹*p=a;› 的 * 一样吗？`, ans: R`不一样，前者是说明符，后者是取内容运算符`, link: "知识点 * 号的几种含义" },
      { wrong: R`swap 形参写 ‹int x,int y›`, why: R`单向值传递，只交换了形参`, right: R`形参写 ‹int *p1,int *p2›，交换 ‹*p1›、‹*p2›，调用 ‹swap(&a,&b)›`, test: R`swap 函数体写 ‹int *t; t=p1; p1=p2; p2=t;› 能交换吗？`, ans: R`不能，只换了形参指针`, link: "题型 三种错误的交换函数" },
      { wrong: R`把 ‹y=*px++;› 理解成“x 加 1”`, why: R`++ 和 * 右结合，加的是 px`, right: R`要 x 加 1 写 ‹(*px)++› 或 ‹++*px›`, test: R`x=3、px=&x，‹y=++*px;› 后 y 是几？`, ans: R`4`, link: "知识点 *px 在表达式里" },
      { wrong: R`以为指针变量都占 4 字节`, why: R`教材在 VC++ 是 4 字节，gcc 64 位是 8 字节`, right: R`同一系统里各种指针一样大；考试按教材答 4（或 2）`, test: R`‹char *p;› 和 ‹int *q;› 谁占得多？`, ans: R`一样多`, link: "知识点 指针变量占几个字节" }
    ]
  });
})();
