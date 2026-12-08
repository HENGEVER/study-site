/*
类型: 题型
标题: C语言 第9章 第6节 指针与函数 —— 知识点和题型卡
科目: C语言
写入者: C语言科目项目
创建日期: 2026-12-07
状态: 完成

页码一律是印刷页。程序都用 gcc -std=c17 实测。
老师 PPT 的 9.5 节就是教材 9.6 节；PPT 例号比教材少一（PPT 例9-32 = 教材例9-33）。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "9.6",
    chapter: 9,
    title: "指针与函数",
    pages: "教材 p254–257",
    sources: ["老师 PPT 第09章 p109–120（PPT 9.5 节）", "教材 9.6 p254–256（例9-33～9-35）、小结 表9-3 p267", "辅导 习题解答 第9章 选择题33、38、40、42，读程序7 p137–142"],
    updated: "2026-12-07",
    exam: R`总纲：函数指针 4 套卷都没考，属于“偶尔”。但选择题会考声明辨析：‹int (*f)(int);› 是什么（辅导 选择题40）、‹int *f();› 中 f 是什么（选择题42）。读程序可能出返回 static 变量地址的函数（辅导 读程序7）。`,
    teacher: {
      ppt: "PPT 第 109–120 页（PPT 的 9.5 节）",
      items: [
        { t: R`^^指针与函数相结合，同样能给函数调用等带来灵活性。^^`, p: "PPT p109", go: "p1" },
        { t: R`函数名就是函数所占内存区的首地址；^^把这种指向函数的指针变量称为“函数指针变量”^^`, p: "PPT p110", go: "p1" },
        { t: R`定义：^^类型说明符 (*指针变量名)(形参列表);^^，^^“(*指针变量名)”表示“*”后面的变量是定义的指针变量^^`, p: "PPT p111", go: "p1" },
        { t: R`调用的^^步骤如下^^：^^1）先定义函数指针变量^^；^^2）把被调函数的入口地址(函数名)赋予该函数指针变量^^；^^3）用函数指针变量形式调用函数^^`, p: "PPT p113", go: "p2" },
        { t: R`调用形式：^^(*指针变量名)(实参表)^^ ^^或^^ ^^函数指针变量名(实参表)^^`, p: "PPT p114", go: "p2" },
        { t: R`指针型函数：^^类型说明符 *函数名(形参表) { ……/*函数体*/ }^^`, p: "PPT p116", go: "p4" },
        { t: R`例：^^指针型函数 day_name^^ 返回指向字符串的指针，函数中定义了^^静态指针数组 name^^`, p: "PPT p119", go: "t3" },
        { t: R`^^注意：^^‹int (*p)()› 和 ‹int *p()› 是两个完全不同的量`, p: "PPT p120", go: "p5" }
      ]
    },

    framework: {
      main: R`函数名是函数的入口地址，可以赋给函数指针变量 ‹int (*p)(int,int)›，再用 ‹(*p)(x,y)› 调用；函数指针还能作参数，让一个函数去调用不同的函数。返回值是地址的函数叫指针型函数 ‹int *f(…)›。两者只差一对括号：‹int (*p)()› 是指针变量，‹int *p()› 是函数。`,
      nodes: [
        { id: "N", go: "p1", col: 0, row: 0, kind: "map", label: "函数名 max", sub: "入口地址" },
        { id: "P", go: "p1", col: 1, row: 0, kind: "func", label: "int (*p)(int,int)", sub: "函数指针变量" },
        { id: "C", go: "p2", col: 2, row: 0, kind: "func", label: "(*p)(x,y)", sub: "或 p(x,y)" },
        { id: "A", go: "p3", col: 1, row: 1, kind: "prop", label: "作函数参数", sub: "callfun(a,b,add)" },
        { id: "F", go: "p4", col: 0, row: 1, kind: "map", label: "char *day_name(int)", sub: "指针型函数" }
      ],
      edges: [
        { from: "N", to: "P", label: "p=max" },
        { from: "P", to: "C", label: "调用" },
        { from: "P", to: "A", label: "传给函数" },
        { from: "F", to: "P", label: "别混" }
      ],
      keys: [
        { q: R`‹int (*pmax)(int,int);› 中括号能不能去掉？`, a: R`不能。去掉后 ‹int *pmax(int,int);› 是声明一个返回 int 指针的函数（教材 p256）。` },
        { q: R`函数指针能不能 ‹p++›？`, a: R`不能。函数指针做算术运算毫无意义（教材 p255）。` },
        { q: R`‹char *day_name(int n)› 返回的是什么？`, a: R`一个字符指针，指向静态指针数组 name 中某个字符串（教材 例9-35 p256）。` }
      ]
    },

    points: [
      {
        group: "一、函数指针变量",
        items: [
          {
            id: "p1", th: "PPT p109–111", kind: "定义", name: "函数指针变量的定义", page: "教材 p254",
            body: R`一个函数占一段连续内存，==函数名就是它的首地址（入口地址）==。存放函数入口地址的指针变量叫^^函数指针变量^^。定义：^^类型说明符 (*指针变量名)(形参列表);^^，类型说明符是==被指函数的返回值类型==。例：‹int (*pf)();› 表示 pf 指向一个返回 int 的函数；‹int (*pmax)(int,int);› 还写明了参数。`,
            notes: [],
            quiz: R`‹float (*q)(float);› 中 q 是什么？它能指向 ‹float f(float x)› 吗？`
          },
          {
            id: "p2", th: "PPT p113–114", kind: "方法", name: "用函数指针调用的三步", page: "教材 p254–255",
            body: R`① 先定义函数指针变量 ‹int (*pmax)(int,int);›；② 把函数名赋给它 ‹pmax=max;›（不写括号和参数）；③ 调用：^^(*指针变量名)(实参表)^^ 或 ^^函数指针变量名(实参表)^^，如 ‹z=(*pmax)(x,y);› 或 ‹z=pmax(x,y);›。注意两点：!!函数指针不能做算术运算!!（p++ 无意义）；调用中 ‹(*pmax)› 两边的括号不能少，这里的 * 只是一种表示符号，不是求值。`,
            notes: [],
            quiz: R`‹pmax=max(x,y);› 和 ‹pmax=max;› 哪个是让 pmax 指向 max？`
          },
          {
            id: "p3", kind: "方法", name: "函数指针作函数参数", page: "教材 p255",
            body: R`形参写成函数指针 ‹int callfun(int x,int y,int (*p)(int,int))›，调用时传函数名：‹callfun(a,b,add)›、‹callfun(a,b,minus)›，在 callfun 里用 ‹(*p)(x,y)› 就==间接调用了不同的函数==。好处是灵活、模块之间耦合低。qsort 的最后一个参数（比较函数）就是这种用法。`,
            notes: [],
            quiz: R`‹x=callfun(a,b,minus);› 实际调用的是哪个函数？`
          }
        ]
      },
      {
        group: "二、指针型函数",
        items: [
          {
            id: "p4", th: "PPT p116–119", kind: "定义", name: "返回指针的函数", page: "教材 p255–256",
            body: R`返回值是指针（地址）的函数叫指针型函数：^^类型说明符 *函数名(形参表) { …函数体… }^^，类型说明符是返回的指针所指的类型。‹int *fun(int x,int y)› 返回一个指向 int 的指针。例9-35 ‹char *day_name(int n)› 返回 ‹name[n]›——==name 是 static 指针数组==，函数返回后字符串仍在。`,
            notes: [R`⚠️未核验（教材未明说，按 C 标准）：不能返回普通局部变量的地址，函数结束后它被释放；要返回就用 static 变量（辅导 读程序7 ‹static int k; return &k;›）或主调函数传进来的地址`],
            quiz: R`为什么辅导 读程序7 里的 k 要定义成 static？`
          },
          {
            id: "p5", th: "PPT p120", kind: "结论", name: "int (*p)() 和 int *p() 的区别", page: "教材 p256、267",
            body: R`==‹int (*p)()› 是变量说明==：p 是指向函数的指针变量，函数返回 int，‹(*p)› 的括号不能少。==‹int *p()› 是函数声明==：p 是指针型函数，返回指向 int 的指针，‹*p› 两边没有括号；作为函数声明最好在括号里写上形参，便于区分。口诀：==先看括号，‹(*p)› 说明 p 是指针；p 先和 ‹()› 结合说明 p 是函数==。`,
            notes: [R`表9-3：‹int *p[n];› 指针数组；‹int (*p)[n];› 行指针；‹int f();› 函数；‹int *p();› 返回指针的函数；‹int (*p)();› 函数指针；‹int **p;› 二级指针；‹void *p;› 不指向具体类型（教材 p267）`],
            quiz: R`‹int *f();› 中 f 是什么？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", th: "PPT p112–113", kind: "读程序", input: "3 8\n", output: "input two numbers: \nmaximum=8", name: "用函数指针调用 max（例9-33）",
        signal: R`‹int (*pmax)(int,int); pmax=max; z=(*pmax)(x,y);›`,
        example: {
          q: R`输入 ‹3 8›，写出输出：
~~~c
#include <stdio.h>
int max(int a, int b)
{
    if (a > b) return a;
    else return b;
}
int main(void)
{
    int (*pmax)(int, int);
    int x, y, z;
    pmax = max;
    printf("input two numbers: \n"); scanf("%d%d", &x, &y);
    z = (*pmax)(x, y);
    printf("maximum=%d", z);
    return 0;
}
~~~`,
          src: "教材 例9-33 p254"
        },
        idea: {
          key: R`pmax 指向 max，‹(*pmax)(x,y)› 就是 ‹max(x,y)›。`,
          how: [R`max(3,8)=8`],
          refs: [{ src: "教材 p254", text: R`z = (*pmax)(x, y); // 调用函数指针变量指向的函数，注意："z = pmax(x, y); "也可以` }]
        },
        first: R`先输出提示行`,
        steps: [R`输出 ‹input two numbers: › 和 ‹maximum=8›（gcc 实测）`],
        pitfall: R`赋值写成 ‹pmax=max(x,y);›：那是把返回值 8 赋给指针`,
        practice: "教材 例9-33（p254）"
      },
      {
        id: "t2", th: "PPT p115", kind: "读程序", input: "9 4\n", output: "Enter a and b: 9 + 4 = 13\n9 - 4 = 5\n", name: "函数指针作参数（例9-34）",
        signal: R`形参里有 ‹int (*p)(int,int)›，实参传 add、minus 这样的函数名`,
        example: {
          q: R`输入 ‹9 4›，写出输出：
~~~c
#include <stdio.h>
int add(int c, int d) { return c + d; }
int minus(int c, int d) { return c - d; }
int callfun(int x, int y, int (*p)(int, int))
{
    return (*p)(x, y);
}
int main(void)
{
    int a, b, x;
    printf("Enter a and b: ");
    scanf("%d %d", &a, &b);
    x = callfun(a, b, add);
    printf("%d + %d = %d\n", a, b, x);
    x = callfun(a, b, minus);
    printf("%d - %d = %d\n", a, b, x);
    return 0;
}
~~~`,
          src: "教材 例9-34 p255"
        },
        idea: {
          key: R`同一个 callfun，传 add 就做加法，传 minus 就做减法。`,
          how: [R`9+4=13`, R`9−4=5`],
          refs: [{ src: "教材 p255", text: R`利用函数指针实现间接调用，一定程度上有利于程序的灵活性与程序模块的低耦合性` }]
        },
        first: R`提示后没有换行，第一行是 ‹Enter a and b: 9 + 4 = 13›`,
        steps: [R`输出两行（gcc 实测；键盘输入的 9 4 不会出现在程序输出里）`],
        pitfall: R`实参写成 ‹add(a,b)›：传的是结果，不是函数`,
        practice: "教材 例9-34（p255）"
      },
      {
        id: "t3", th: "PPT p118–119", kind: "读程序", level: "期末", input: "3\n", output: "Input day No:\nDay No: 3-->Wednesday\n", name: "返回字符串指针的函数（例9-35）",
        signal: R`‹char *day_name(int n)›，函数里 ‹static char *name[]={…}; return name[n];›`,
        example: {
          q: R`输入 ‹3›，写出输出：
~~~c
#include <stdio.h>
#include <stdlib.h>
char *day_name(int n)
{
    static char *name[] = {"Illegal day", "Monday", "Tuesday", "Wednesday",
                           "Thursday", "Friday", "Saturday", "Sunday"};
    return ((n < 1 || n > 7) ? name[0] : name[n]);
}
int main(void)
{
    int i;
    printf("Input day No:\n"); scanf("%d", &i);
    if (i < 0) exit(1);
    printf("Day No:%2d-->%s\n", i, day_name(i));
    return 0;
}
~~~`,
          src: "教材 例9-35 p256"
        },
        idea: {
          key: R`name[0] 是出错提示，name[1]～name[7] 是星期一到星期日；返回的是字符串首地址，用 %s 输出。`,
          how: [R`3 在 1～7 内，返回 name[3]`, R`%2d 输出 ‹ 3›`],
          refs: [{ src: "教材 p256", text: R`n 值若大于 7 或小于 1，则把 name[0] 字符串指针返回主函数输出出错提示字符串“Illegal day”` }]
        },
        first: R`name[3] 是 Wednesday`,
        steps: [R`输出 ‹Input day No:›、‹Day No: 3-->Wednesday›（gcc 实测）`, R`输入 0 或 8 输出 Illegal day；输入负数直接 exit(1) 退出`],
        pitfall: R`以为 name[3] 是 Thursday（忘了 name[0] 被出错提示占了）`,
        practice: "教材 例9-35（p256）；习题 编程7（p273）"
      },
      {
        id: "t4", kind: "读程序", level: "期末", output: "5 8\n", name: "返回 static 变量的地址（辅导 读程序7）",
        signal: R`‹int *func(…) { static int k; …; return &k; }›，主函数 ‹*func(…)›`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
int *func(int i, int j)
{
    static int k;
    k = i + j;
    return &k;
}
int main(void)
{
    int *ptr = func(2, 3);
    printf("%d ", *ptr);
    printf("%d\n", *func(3, 5));
    return 0;
}
~~~`,
          src: "辅导 习题解答 第9章 读程序7 p142；教材 习题 读程序7 p272"
        },
        idea: {
          key: R`k 是 static，函数返回后还在，返回它的地址是安全的；两次调用返回的是同一个地址。`,
          how: [R`func(2,3)：k=5，*ptr=5`, R`func(3,5)：k=8，输出 8`],
          refs: [{ src: "辅导 p143", text: R`参考答案：5 8` }]
        },
        first: R`第一个输出 5`,
        steps: [R`输出 ‹5 8›（gcc 实测）`, R`若第二个 printf 写在后面再输出 ‹*ptr›，也是 8：ptr 和第二次返回值指向同一个 k`],
        pitfall: R`去掉 static：返回已释放的局部变量地址，结果不可预料`,
        practice: "辅导 读程序7（p142）"
      },
      {
        id: "t5", th: "PPT p120", kind: "辨析", level: "期末", nocheck: "判断题", name: "函数指针和指针型函数的声明（选择题33、38、40、42）",
        signal: R`选项问 ‹int (*f)(int)›、‹int *f()›、‹void (*pf)(…)› 是什么，或哪种调用、赋值正确`,
        example: { q: R`判断下列说法是否正确。`, src: "辅导 习题解答 第9章 选择题33、38、40、42 p137–139；教材 表9-3 p267" },
        idea: {
          key: R`先找名字，看它先和谁结合：‹(*f)› 括起来就是指针；后面紧跟 ‹()› 就是函数，紧跟 ‹[]› 就是数组。`,
          how: [R`‹int (*f)(int)›：指针 → 指向函数`, R`‹int *f()›：函数 → 返回 int*`, R`函数指针赋值写函数名，不加括号；类型（返回值、参数）要一致`],
          refs: [{ src: "教材 p256", text: R`int (*p)() 是一个变量说明……int *p()则是函数声明,说明 p 是一个指针型函数` }]
        },
        choices: [
          { s: R`‹int (*f)(int);› 中 f 是指向返回 int 值的函数的指针变量，该函数有一个 int 形参`, ok: true, why: R`选择题40 答案 B` },
          { s: R`‹int *f();› 中 f 是一个用于指向函数的指针变量`, ok: false, why: R`f 是返回指针的函数名（选择题42 答案 D）` },
          { s: R`函数 ‹void fun(int n, char *s)›，定义 ‹void (*pf)(int, char); pf=&fun;› 正确`, ok: false, why: R`形参类型不配（第二个是 char*）；‹void (*pf)(); pf=fun;› 才对（选择题38 答案 A）` },
          { s: R`‹char fun(char *); char a[5], (*f1)()=fun;› 中 ‹(*f1)(a)› 是正确的调用`, ok: true, why: R`a 是 char*，类型对（选择题33 答案 A）` },
          { s: R`‹int (*p)[4];› 中 p 是指向函数的指针`, ok: false, why: R`后面是 [4]，是指向含 4 个 int 的一维数组的行指针` }
        ],
        first: R`给每个声明找“名字先和谁结合”`,
        steps: [R`正确：第 1、4 项`],
        pitfall: R`见到 * 就以为是指针变量，没看括号`,
        practice: "辅导 选择题33、38、40、42"
      }
    ],

    pitfalls: [
      { wrong: R`把 ‹int (*p)();› 写成 ‹int *p();›`, why: R`没有括号，p 先和 () 结合，成了返回指针的函数声明`, right: R`函数指针一定写 ‹(*p)›`, test: R`‹int *p();› 中 p 是什么？`, ans: R`返回 int 指针的函数`, link: "知识点 int (*p)() 和 int *p() 的区别" },
      { wrong: R`‹pmax=max(x,y);› 想让 pmax 指向 max`, why: R`带括号就是调用，赋的是返回值`, right: R`‹pmax=max;›`, test: R`调用函数指针有哪两种写法？`, ans: R`‹(*pmax)(x,y)› 和 ‹pmax(x,y)›`, link: "知识点 用函数指针调用的三步" },
      { wrong: R`对函数指针 ‹pf++›`, why: R`函数指针不能做算术运算`, right: R`只对指向数组的指针做加减`, test: R`函数指针能和数组指针一样加 1 吗？`, ans: R`不能`, link: "知识点 用函数指针调用的三步" },
      { wrong: R`指针型函数返回普通局部变量的地址`, why: R`函数结束后局部变量被释放（⚠️未核验：按 C 标准）`, right: R`返回 static 变量、全局变量或传进来的地址`, test: R`辅导 读程序7 去掉 static 会怎样？`, ans: R`返回悬空地址，结果不可预料`, link: "题型 返回 static 变量的地址" }
    ]
  });
})();
