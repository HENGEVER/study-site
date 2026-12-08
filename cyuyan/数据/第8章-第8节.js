/*
类型: 题型
标题: C语言 第8章 第8节 数组作为函数参数 —— 知识点和题型卡
科目: C语言
写入者: C语言科目项目
创建日期: 2026-12-07
状态: 完成

页码一律是印刷页。程序都用 gcc -std=c17 实测。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "8.8",
    chapter: 8,
    title: "数组作参数",
    pages: "教材 p195–199",
    sources: ["老师 PPT 第08章 p89–102（PPT 8.7 节）", "教材 8.8 p195–199（例8-8～8-12，图8-5）", "辅导 习题解答 第8章 选择题1、16、23、26、35，读程序1、4、5、8、9、13 p125–133", "辅导 实验8 填空(2)、编程(1) p62–64"],
    updated: "2026-12-07",
    exam: "「数组名作实参传的是首地址」几乎每套必考，3 套卷原题级重复（2015 选择20、辅导 选择1/16）；实参形参数组大小可以不一致（2015 选择25）；二维数组形参可省第一维、不能省第二维（辅导 选择23）。读程序考函数里改形参数组、回到 main 实参数组跟着变（辅导 读程序13、2014 读程序5）；程序填空考 ‹int a[], int n› 形参的求和、求最值（2015 填空1、实验8 填空(2)）。",
    teacher: {
      ppt: "PPT 第 89–102 页（PPT 的 8.7 节）",
      items: [
        { t: R`^^数组用作函数参数有两种形式^^：^^数组元素^^作实参；^^数组名^^作形参和实参`, p: "PPT p89", go: "p1" },
        { t: R`^^数组元素就是下标变量，它与普通变量并无区别^^，作实参时单向值传送`, p: "PPT p89", go: "p1" },
        { t: R`^^用数组名作函数参数时，则要求形参和相对应的实参都必须是类型相同的数组，都必须有明确的数组说明^^`, p: "PPT p91", go: "p2" },
        { t: R`红线：数组名作参数时所进行的传送只是^^地址的传送^^，把实参数组的首地址赋予形参数组名；形参数组和实参数组为同一数组，共同拥有一段内存空间`, p: "PPT p92", go: "p2" },
        { t: R`^^上图说明了这种情形^^……^^于是a，b两数组共同占有以1244548为首地址的一段连续内存单元。^^`, p: "PPT p93", go: "p2" },
        { t: R`^^在变量作函数参数时，所进行的值传送是单向的^^；^^由于实际上形参和实参为同一数组，因此当形参数组发生变化时，实参数组也随之变化^^`, p: "PPT p95", go: "p3" },
        { t: R`^^1）形参数组和实参数组的类型必须一致^^；^^2）形参数组和实参数组的长度可以不相同^^`, p: "PPT p97", go: "p4" },
        { t: R`^^允许不给出形参数组的长度，或用一个变量来表示数组元素的个数^^：^^void nzp(int a[]) void nzp(int a[],int n)^^`, p: "PPT p99", go: "p5" },
        { t: R`^^多维数组也可以作为函数的参数。在函数定义时对形参数组可以指定每一维的长度，也可省去第一维的长度。^^`, p: "PPT p102", go: "p6" }
      ]
    },

    framework: {
      main: R`数组和函数有两种结合法：传一个数组元素 ‹f(a[i])›，和传普通变量一样是值的副本；传数组名 ‹f(a)›，传的是首地址，形参数组和实参数组是同一块内存，函数里改形参数组就是改 main 的数组。形参数组的长度可以不写，所以通常再传一个 n 表示元素个数；二维数组形参只能省第一维。`,
      nodes: [
        { id: "E", go: "p1", col: 0, row: 0, kind: "map", label: "元素作实参 f(a[i])", sub: "值传递，改不到 a[i]" },
        { id: "N", go: "p2", col: 1, row: 0, kind: "map", label: "数组名作实参 f(a)", sub: "传首地址" },
        { id: "S", go: "p3", col: 1, row: 1, kind: "prop", label: "同一块内存", sub: "改形参 = 改实参" },
        { id: "L", go: "p5", col: 2, row: 0, kind: "func", label: "int a[], int n", sub: "长度另传" },
        { id: "D", go: "p6", col: 2, row: 1, kind: "func", label: "int a[][4]", sub: "只能省第一维" }
      ],
      edges: [
        { from: "N", to: "S", label: "所以" },
        { from: "N", to: "L", label: "形参写法" },
        { from: "L", to: "D", label: "二维" }
      ],
      keys: [
        { q: R`数组名作函数实参，传给形参的是什么？`, a: R`数组的首地址（辅导 选择1、16 答案 B；2015 选择20）。` },
        { q: R`‹int a[3][4]; f(a);›，形参写 ‹int array[3][]› 行吗？`, a: R`不行，第二维不能省；‹int array[][4]›、‹int array[3][4]› 可以（辅导 选择23 答案 B 错误）。` },
        { q: R`函数 ‹void g(int a[])› 里 ‹sizeof(a)› 是整个数组的大小吗？`, a: R`不是，形参 a 实际是指针，sizeof 得到指针的大小（gcc 64 位是 8）；所以要另传元素个数 n（期末复习总纲 第8章易错点）。` }
      ]
    },

    points: [
      {
        group: "一、两种传法",
        items: [
          {
            id: "p1", th: "PPT p89", kind: "规则", name: "数组元素作实参", page: "教材 p195",
            body: R`^^数组元素就是下标变量，它与普通变量并无区别^^，作实参时把元素的==值==传给形参，单向值传送；形参是普通变量（如 ‹void nzp(int v)›），函数里改 v 不影响 a[i]。只要元素类型和形参类型一致即可。`,
            notes: [],
            quiz: R`‹void f(int v){ v=0; }› 调用 ‹f(a[2]);› 之后 a[2] 变了吗？`
          },
          {
            id: "p2", th: "PPT p91–93", kind: "规则", name: "数组名作参数：传首地址", page: "教材 p195–196",
            body: R`数组名作参数时，^^形参和相对应的实参都必须是类型相同的数组^^。传送的不是各元素的值，而是^^地址^^：把实参数组的==首地址==赋给形参数组名。编译系统==不为形参数组另开数组空间==，只给它一个指针大小的空间；于是形参数组和实参数组==共同占有同一段连续内存==，‹a[i]› 和 ‹b[i]› 是同一个单元（图8-5）。`,
            notes: [R`辅导 选择1、16，2015 选择20：传给形参的是“数组的首地址”`],
            quiz: R`实参数组 a 首地址是 1000，形参数组名 b 接收后，b[2] 在哪个地址（int 4 字节）？`
          },
          {
            id: "p3", th: "PPT p95", kind: "规则", name: "改形参数组就是改实参数组", page: "教材 p197",
            body: R`普通变量作参数是单向值传送，形参改了实参不变；^^由于实际上形参和实参为同一数组，因此当形参数组发生变化时，实参数组也随之变化^^（例8-10：函数里把负数清 0，回到 main 实参数组 b 也变了）。这不叫“双向传递”，传过去的仍只是一个地址值。`,
            notes: [R`所以想让函数“带回一组结果”，就让 main 把数组传进去，函数往里面写（例8-1、例8-32）`],
            quiz: R`例8-10 函数里把 a[1] 从 -1 改成 0，main 里 b[1] 是几？`
          }
        ]
      },
      {
        group: "二、形参数组的写法",
        items: [
          {
            id: "p4", th: "PPT p97", kind: "规则", name: "类型一致，长度可以不同", page: "教材 p197–198",
            body: R`^^1）形参数组和实参数组的类型必须一致^^。^^2）形参数组和实参数组的长度可以不相同^^：调用时只传首地址，不检查形参长度，编译能通过；但形参比实参长时（例8-11 形参 a[8]、实参 b[5]），a[5]～a[7] 是越界的无意义数据。==形参不长于实参==就没问题。`,
            notes: [R`2015 选择25 正确的是 C「实参数组与形参数组的大小可以不一致」；辅导 选择26 同（p127）`],
            quiz: R`实参 ‹char a[10]›，形参写成 ‹char p[9]› 能编译吗？`
          },
          {
            id: "p5", th: "PPT p99", kind: "方法", name: "不写长度，另传个数 n", page: "教材 p198–199",
            body: R`^^允许不给出形参数组的长度，或用一个变量来表示数组元素的个数^^：‹void nzp(int a[])› 或 ‹void nzp(int a[], int n)›，n 由主调函数传入（例8-12 ‹nzp(b, n)›）。这样一个函数能处理不同长度的数组，是==写数组函数的标准形式==。`,
            notes: [R`函数里 ‹sizeof(a)› 得到的是指针大小（gcc 64 位为 8），不是数组字节数，所以个数一定要另传`, R`辅导 选择35：‹fun(char a, b)› 不能接收数组，‹fun(char a1[], char a2[])›、‹fun(char a[9], char b[8])› 都可以（答案 C）`],
            quiz: R`写出“求 n 个整数之和”的函数头。`
          },
          {
            id: "p6", th: "PPT p102", kind: "规则", name: "二维数组作参数", page: "教材 p199",
            body: R`^^多维数组也可以作为函数的参数^^：形参可以写全 ‹int a[3][10]›，也可以==省去第一维== ‹int a[][10]›，但==第二维（列数）不能省==，因为编译器要靠列数算 ‹a[i][j]› 的位置。`,
            notes: [R`辅导 选择23：实参 ‹int a[3][4]›，‹f(int array[3][])› 是错的（答案 B）；‹f(int array[][6])›、‹f(int array[2][5])› 语法上能通过，但列数不对，按行取元素会错位`],
            quiz: R`形参 ‹int m[][5]› 可以接收 ‹int x[4][5]› 吗？可以接收 ‹int y[4][6]› 吗？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", th: "PPT p89–90", level: "期末", kind: "读程序", input: "3 -1 0 5 -2\n", output: "3 0 0 5 0 \n", name: "数组元素作实参（例8-8）",
        signal: R`循环里 ‹f(a[i])›，形参是普通变量`,
        example: {
          q: R`输入 ‹3 -1 0 5 -2›，写出输出（删去了输入提示）：
~~~c
#include <stdio.h>
void nzp(int v)
{
    if (v > 0) printf("%d ", v);
    else printf("%d ", 0);
}
int main(void)
{
    int a[5], i;
    for (i = 0; i < 5; i++)
    {
        scanf("%d", &a[i]);
        nzp(a[i]);
    }
    printf("\n");
    return 0;
}
~~~`,
          src: "教材 例8-8 p195"
        },
        idea: {
          key: R`每个元素的值复制给 v，正数原样输出，≤0 输出 0；a 本身没被改。`,
          how: [R`3→3，-1→0，0→0，5→5，-2→0`],
          refs: [{ src: "教材 p195", text: R`每输入一个就以该元素作实参调用一次 nzp 函数，即把 a[i] 的值传送给形参 v，供 nzp 函数使用` }]
        },
        first: R`3 大于 0，输出 3`,
        steps: [R`输出 ‹3 0 0 5 0›（gcc 实测）；数组 a 里仍是 3 -1 0 5 -2`],
        pitfall: R`以为 nzp 把 a 里的负数改成了 0`,
        practice: "教材 例8-8（p195）"
      },
      {
        id: "t2", level: "期末", kind: "读程序", input: "80 90 70 60 100\n", output: "average score is 80.00\n", name: "数组名作参数求平均（例8-9）",
        signal: R`‹float aver(float a[5])›，main 里 ‹av=aver(sco);›`,
        example: {
          q: R`输入 ‹80 90 70 60 100›，写出输出：
~~~c
#include <stdio.h>
float aver(float a[5])
{
    int i;
    float av, s = a[0];
    for (i = 1; i < 5; i++) s = s + a[i];
    av = s / 5;
    return av;
}
int main(void)
{
    float sco[5], av;
    int i;
    for (i = 0; i < 5; i++) scanf("%f", &sco[i]);
    av = aver(sco);
    printf("average score is %5.2f\n", av);
    return 0;
}
~~~`,
          src: "教材 例8-9 p196–197"
        },
        idea: {
          key: R`实参写数组名 sco（不带方括号），形参 a 就是 sco；s 从 a[0] 开始所以 i 从 1 开始加。`,
          how: [R`s=80+90+70+60+100=400`, R`av=400/5=80，‹%5.2f› 输出 80.00`],
          refs: [{ src: "教材 p197", text: R`以 sco 作为实参调用 aver 函数，函数返回值送 av，最后输出 av 值` }]
        },
        first: R`和 s=400`,
        steps: [R`输出 ‹average score is 80.00›（gcc 实测）`],
        pitfall: R`调用写成 ‹aver(sco[5])›（这是传一个越界元素）或 ‹aver(float sco[])›`,
        practice: "教材 例8-9（p196–197）"
      },
      {
        id: "t3", th: "PPT p95–96", level: "期末", kind: "读程序", input: "3 -1 0 5 -2\n", output: "initial: 3 -1 0 5 -2 \nin nzp: 3 0 0 5 0 \nlast: 3 0 0 5 0 \n", name: "函数里改形参数组，实参数组跟着变（例8-10、8-12）",
        signal: R`函数里给形参数组元素赋值，main 里调用前后各输出一次实参数组`,
        example: {
          q: R`输入 ‹3 -1 0 5 -2›，写出输出（输出提示改短了）：
~~~c
#include <stdio.h>
void nzp(int a[], int n)
{
    int i;
    printf("in nzp: ");
    for (i = 0; i < n; i++)
    {
        if (a[i] < 0) a[i] = 0;
        printf("%d ", a[i]);
    }
    printf("\n");
}
int main(void)
{
    int b[5], i, n = 5;
    for (i = 0; i < n; i++) scanf("%d", &b[i]);
    printf("initial: ");
    for (i = 0; i < n; i++) printf("%d ", b[i]);
    printf("\n");
    nzp(b, n);
    printf("last: ");
    for (i = 0; i < n; i++) printf("%d ", b[i]);
    printf("\n");
    return 0;
}
~~~`,
          src: "教材 例8-10 p197、例8-12 p198–199（形参写成 int a[], int n）"
        },
        idea: {
          key: R`a 和 b 是同一块内存：nzp 把 a 的负数清 0，就是把 b 的负数清 0。`,
          how: [R`initial：原样 3 -1 0 5 -2`, R`nzp 里：负数清 0 → 3 0 0 5 0`, R`last：b 已被改 → 3 0 0 5 0`],
          refs: [{ src: "教材 p197", text: R`数组 b 的初值和终值是不同的，数组 b 的终值和 nzp 中的形参数组 a 是相同的。这说明实参形参为同一数组，它们的值同时得以改变` }]
        },
        first: R`第一行是调用前的原始值`,
        steps: [R`输出三行，后两行相同（gcc 实测）；和题型 1 对比：传元素改不到，传数组名改得到`],
        pitfall: R`按“单向值传递”以为 last 行还是原值`,
        practice: "教材 例8-10（p197）、例8-12（p198–199）"
      },
      {
        id: "t4", level: "期末", kind: "读程序", output: "a=48\na=480\n", name: "传数组和个数求前 m 个之积（辅导 读程序1、2014 读程序5）",
        signal: R`‹f(int d[], int m)› 循环 ‹s=s*d[j]›，调用 ‹f(z,3)›`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
int f(int d[], int m)
{
    int j, s = 1;
    for (j = 0; j < m; j++) s = s * d[j];
    return s;
}
int main(void)
{
    int a, z[] = {2, 4, 6, 8, 10}, y[] = {2, 4, 6, 10, 12};
    a = f(z, 3);
    printf("a=%d\n", a);
    a = f(y, 4);
    printf("a=%d\n", a);
    return 0;
}
~~~`,
          src: "辅导 习题解答 第8章 读程序1 p130（z、f(z,3)）；2014 期末 读程序5（数组 {2,4,6,10,12}、f(z,4)）"
        },
        idea: {
          key: R`m 是“乘前几个”，下标 0～m-1。`,
          how: [R`f(z,3)=2×4×6=48`, R`f(y,4)=2×4×6×10=480`],
          refs: [{ src: "教材 p198", text: R`形参数组 a 没有给出长度，而由 n 值动态地表示数组的长度` }]
        },
        first: R`f(z,3) 乘 z[0]、z[1]、z[2]`,
        steps: [R`输出 ‹a=48›、‹a=480›（gcc 实测）`],
        pitfall: R`把 m=3 当成乘到 z[3]，得 384`,
        practice: "辅导 习题解答 第8章 读程序1（p130）；2014 期末 读程序5"
      },
      {
        id: "t5", level: "期末", kind: "读程序", output: "678910\n", name: "传元素地址，函数里改后面的元素（辅导 读程序13）",
        signal: R`‹change(&x[n++])›，形参是数组 ‹int k[]›，函数里写 ‹k[0]=k[5]›`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
void change(int k[]) { k[0] = k[5]; }
int main(void)
{
    int x[10] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}, n = 0;
    while (n <= 4) change(&x[n++]);
    for (n = 0; n < 5; n++) printf("%d", x[n]);
    printf("\n");
    return 0;
}
~~~`,
          src: "辅导 习题解答 第8章 读程序13 p133"
        },
        idea: {
          key: R`‹&x[n]› 是第 n 个元素的地址，形参 k 从 x[n] 开始：k[0] 就是 x[n]，k[5] 就是 x[n+5]。`,
          how: [R`n=0：x[0]=x[5]=6`, R`n=1：x[1]=x[6]=7；n=2：x[2]=8；n=3：x[3]=9；n=4：x[4]=10`],
          refs: [{ src: "教材 p196", text: R`把实参数组的首地址赋予形参数组名(即形参数组首地址)。形参数组名取得该首地址之后,也就等于有了实在的数组` }]
        },
        first: R`第一次调用 k 指向 x[0]，k[5] 是 x[5]=6`,
        steps: [R`输出 ‹678910›（gcc 实测）`],
        pitfall: R`以为每次 k[0] 都是 x[0]，或者以为 change 改不到 x`,
        practice: "辅导 习题解答 第8章 读程序13（p133）"
      },
      {
        id: "t6", level: "期末", kind: "填空", input: "1 2 3 4 5 6 7 8 9 10\n2 5\n", output: "Sum=18\n", name: "求数组某一段的和（辅导 实验8 填空(2)）",
        signal: R`函数 ‹sum(int x[], int n)› 求前 n 个之和，调用时实参写 ‹x+i1›`,
        example: {
          q: R`sum 计算数组 x 前 n 个元素之和。main 输入 10 个整数和 i1、i2（0≤i1≤i2≤9），求第 i1 到第 i2 个元素之和。补全程序：
~~~c
#include <stdio.h>
int sum(int x[], int n)
{
    int i, s = 0;
    for (i = 0; 【1】; i++)
        s = 【2】;
    return s;
}
int main(void)
{
    int i, i1, i2, result, x[10];
    for (i = 0; i < 10; i++) scanf("%d", &x[i]);
    scanf("%d%d", &i1, &i2);
    result = sum(x + i1, 【3】);
    printf("Sum=%d\n", result);
    return 0;
}
~~~`,
          src: "辅导 实验8 填空(2) p62"
        },
        idea: {
          key: R`‹x+i1› 是 x[i1] 的地址，形参 x 从 x[i1] 开始；从 i1 到 i2 一共 ‹i2-i1+1› 个。`,
          how: [R`【1】循环 n 次`, R`【2】累加`, R`【3】个数 = 末下标 - 首下标 + 1`],
          refs: [{ src: "辅导 p62", text: R`调用 sum() 函数计算从第 i1 个元素到第 i2 个元素的和` }]
        },
        first: R`【1】‹i < n›`,
        blanks: [{ a: "i < n", why: R`只加前 n 个` }, { a: "s + x[i]", why: R`累加` }, { a: "i2 - i1 + 1", why: R`包含两端，所以要加 1` }],
        steps: [R`输入下标 2、5：x[2]+…+x[5]=3+4+5+6=18（gcc 实测）`],
        pitfall: R`【3】写成 ‹i2-i1›，少加最后一个`,
        practice: "辅导 实验8 填空(2)（p62）"
      },
      {
        id: "t7", level: "期末", kind: "读程序", output: "BASIC C COBOL FORTRAN PASCAL Smalltalk \n", name: "二维字符数组作参数排序（辅导 读程序4）",
        signal: R`形参 ‹char str[][20]›，函数里用 strcmp、strcpy 对字符串做选择排序`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
#include <string.h>
void fun(char str[][20], int n)
{
    int i, j, k;
    char s[20];
    for (i = 0; i < n - 1; i++)
    {
        k = i;
        for (j = i + 1; j < n; j++)
            if (strcmp(str[j], str[k]) < 0) k = j;
        strcpy(s, str[i]); strcpy(str[i], str[k]); strcpy(str[k], s);
    }
}
int main(void)
{
    char str[6][20] = {"PASCAL", "BASIC", "FORTRAN", "C", "COBOL", "Smalltalk"};
    int i;
    fun(str, 6);
    for (i = 0; i < 6; i++) printf("%s ", str[i]);
    printf("\n");
    return 0;
}
~~~`,
          src: "辅导 习题解答 第8章 读程序4 p131；教材 习题 阅读程序4 p223"
        },
        idea: {
          key: R`就是按字典序（ASCII）从小到大选择排序；大写字母都小于小写字母。`,
          how: [R`首字母：B < C < F < P < S`, R`C 和 COBOL：C 是 COBOL 的前缀，较短的小`, R`Smalltalk 第二个字母是小写 m，大于任何大写字母，但首字母 S 已经最大，排最后`],
          refs: [{ src: "教材 p199", text: R`多维数组也可以作为函数的参数。在函数定义时对形参数组可以指定每一维的长度，也可省去第一维的长度` }]
        },
        first: R`最小的是 BASIC`,
        steps: [R`输出 ‹BASIC C COBOL FORTRAN PASCAL Smalltalk›（gcc 实测）；函数里排好，main 里的 str 就是排好的`],
        pitfall: R`把 COBOL 排在 C 前面`,
        practice: "辅导 习题解答 第8章 读程序4（p131）"
      },
      {
        id: "t8", level: "期末", kind: "辨析", nocheck: "判断题", name: "数组作参数的说法和形参写法",
        signal: R`选项问“传给形参的是什么”“形参数组要不要写大小”“二维数组形参怎么写”`,
        example: { q: R`判断下列说法和写法是否正确。`, src: "辅导 习题解答 第8章 选择题1、16、23、26、35 p125–130；2015 期末 选择20、25" },
        idea: {
          key: R`传首地址；大小可以不一致、可以不写；二维只能省第一维；数组名不必一致；类型必须一致。`,
          how: [R`问“传的是什么”→首地址`, R`问“形参必须……”→多半错`, R`二维看第二维是否写了`],
          refs: [{ src: "教材 p197", text: R`形参数组和实参数组的长度可以不相同, 因为在调用时, 只传送首地址而不检查形参数组的长度` }]
        },
        choices: [
          { s: R`数组名作实参时，传给形参的是数组的首地址`, ok: true, why: R`辅导 选择1、16，2015 选择20 答案 B` },
          { s: R`数组名作实参时，传给形参的是数组中全部元素的值`, ok: false, why: R`不复制元素，只传地址` },
          { s: R`用一维数组名作实参，必须在被调函数中说明数组的大小`, ok: false, why: R`可以写 ‹int a[]›（2015 选择25）` },
          { s: R`实参数组与形参数组的大小可以不一致`, ok: true, why: R`2015 选择25、辅导 选择26 答案 C` },
          { s: R`实参数组名与形参数组名必须一致`, ok: false, why: R`名字随便取` },
          { s: R`‹int a[3][4]; f(a);›，形参写 ‹int array[3][]› 正确`, ok: false, why: R`第二维不能省（辅导 选择23 答案 B）` },
          { s: R`‹char a[10],b[10]; fun(a,b);›，函数头写 ‹fun(char a, b)› 正确`, ok: false, why: R`形参不是数组，b 还没类型（辅导 选择35 答案 C）` }
        ],
        first: R`先答第 1 项：首地址`,
        steps: [R`正确：第 1、4 项；其余错误`],
        pitfall: R`把“二维数组形参可以省第一维”记成“可以省任一维”`,
        practice: "辅导 习题解答 第8章 选择题1、16、23、26、35（p125–130）"
      },
      {
        id: "t9", level: "期末", kind: "编程", input: "5 3 9 1 7 2 8 6 4 0\n", output: "5 3 0 1 7 2 8 6 4 9 \n", name: "函数交换数组中最大数和最小数（辅导 实验8 编程(1)）",
        signal: R`“用函数编程”处理一个数组：函数头 ‹void f(int a[], int n)›，函数里找下标、交换，main 输入输出`,
        example: { q: R`从键盘输入 10 个数，用函数实现将其中最大数与最小数的位置对换，再输出调整后的数组。`, src: "辅导 实验8 编程(1) p64；教材 第8章 编程题11（p224）" },
        idea: {
          key: R`函数里记下最大、最小元素的下标 imax、imin，最后交换 a[imax] 和 a[imin]；因为传的是数组名，main 里的数组就被改了。`,
          how: [R`imax=imin=0，从 i=1 开始比较`, R`比当前最大还大就更新 imax，比当前最小还小就更新 imin`, R`交换两个元素`],
          refs: [{ src: "教材 p197", text: R`当形参数组发生变化时，实参数组也随之变化` }]
        },
        first: R`函数头：‹void swapmaxmin(int a[], int n)›`,
        steps: [R`答案：
~~~c
#include <stdio.h>
void swapmaxmin(int a[], int n)
{
    int i, imax = 0, imin = 0, t;
    for (i = 1; i < n; i++)
    {
        if (a[i] > a[imax]) imax = i;
        if (a[i] < a[imin]) imin = i;
    }
    t = a[imax]; a[imax] = a[imin]; a[imin] = t;
}
int main(void)
{
    int a[10], i;
    for (i = 0; i < 10; i++) scanf("%d", &a[i]);
    swapmaxmin(a, 10);
    for (i = 0; i < 10; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}
~~~`],
        score: [R`形参写成数组并传个数`, R`记下标而不是只记值`, R`交换元素用第三个变量`, R`调用写 ‹swapmaxmin(a, 10)›`],
        pitfall: R`只记最大值 max 和最小值 min，最后 ‹max=min› 交换的是两个局部变量，数组没变`,
        practice: "辅导 实验8 编程(1)（p64）；教材 第8章 编程题11（p224）"
      },
      {
        id: "t10", level: "期末", kind: "填空", input: "hello\n17\n", output: "5\n15\n", name: "字符串长度、八进制转十进制函数（辅导 读程序8、9）",
        signal: R`形参是 ‹char s[]›，函数用 ‹while(s[n])› 或 ‹for(i=0;s[i]!='\0';i++)› 遍历字符串`,
        example: {
          q: R`stringlen 求字符串长度（功能同 strlen），convert 把八进制数字串转成十进制整数。补全程序，使输入 ‹hello› 和 ‹17› 时输出 5 和 15：
~~~c
#include <stdio.h>
int stringlen(char str[])
{
    int n = 0;
    while (【1】) ++n;
    return n;
}
int convert(char octs[])
{
    int i, num = 0, digit;
    for (i = 0; octs[i] != '\0'; i++)
    {
        digit = 【2】;
        num = num * 8 + digit;
    }
    return num;
}
int main(void)
{
    char str[80], oct[20];
    scanf("%s%s", str, oct);
    printf("%d\n", 【3】);
    printf("%d\n", convert(oct));
    return 0;
}
~~~`,
          src: "辅导 习题解答 第8章 读程序8、9 p132"
        },
        idea: {
          key: R`走到 '\0' 停；数字字符减 '0' 得数值；按位“乘基数加新位”。`,
          how: [R`【1】当前字符不是 '\0' 就计数`, R`【2】字符 '7' 变成数 7`, R`【3】调用时实参写数组名`],
          refs: [{ src: "辅导 p132", text: R`while (str[n]) ++n; …… digit = octs[i] - '0'; num = num * 8 + digit;` }]
        },
        first: R`【1】‹str[n]›（或 ‹str[n]!='\0'›）`,
        blanks: [{ a: "str[n]", why: R`'\0' 的值是 0，为假时停止；写 ‹str[n] != '\0'› 也对` }, { a: "octs[i] - '0'", why: R`数字字符转数值` }, { a: "stringlen(str)", why: R`实参是数组名` }],
        steps: [R`"hello" 长 5；八进制 17 = 1×8+7 = 15（gcc 实测）`],
        pitfall: R`【3】写成 ‹stringlen(str[80])›；【2】忘了减 '0'，得到 ASCII 码 55`,
        practice: "辅导 习题解答 第8章 读程序8～11（p132–133）"
      },
      {
        id: "t11", level: "拔高", kind: "读程序", output: "6\n123\n654\n", name: "按标记数组归并两个数组（辅导 读程序5）",
        signal: R`函数参数有一维数组和二维数组 ‹int m[][N+1]›，用 m 的第 0 行选数组、第 1 行选下标`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
#define N 10
int merge(int a[], int b[], int c[], int m[][N + 1])
{
    int i = 0, j, k;
    while ((k = m[0][i]) != 2)
    {
        j = m[1][i];
        if (k == 0) c[i] = a[j];
        else c[i] = b[j];
        i++;
    }
    return i;
}
int main(void)
{
    int a[N] = {1, 3, 5}, b[N] = {2, 4, 6}, i, n, c[2 * N];
    int m[2][N + 1] = {{0, 1, 0, 1, 0, 1, 2}, {0, 0, 1, 2, 2, 1, -1}};
    n = merge(a, b, c, m);
    printf("%d\n", n);
    for (i = 0; i < n; i++)
    {
        printf("%d", c[i]);
        if ((i + 1) % 3 == 0) printf("\n");
    }
    return 0;
}
~~~`,
          src: "辅导 习题解答 第8章 读程序5 p131；教材 习题 阅读程序5 p223（辅导书参考答案缺失）"
        },
        idea: {
          key: R`m[0][i] 说从哪个数组取（0 取 a，1 取 b，2 结束），m[1][i] 说取第几个。`,
          how: [R`i=0：a[0]=1；i=1：b[0]=2；i=2：a[1]=3；i=3：b[2]=6；i=4：a[2]=5；i=5：b[1]=4`, R`i=6 时 m[0][6]=2，结束，返回 6`],
          refs: [{ src: "教材 p199", text: R`在函数定义时对形参数组可以指定每一维的长度，也可省去第一维的长度` }]
        },
        first: R`返回值 n=6`,
        trace: { cols: ["i", "k=m[0][i]", "j=m[1][i]", "c[i]"], rows: [["0", "0", "0", "a[0]=1"], ["1", "1", "0", "b[0]=2"], ["2", "0", "1", "a[1]=3"], ["3", "1", "2", "b[2]=6"], ["4", "0", "2", "a[2]=5"], ["5", "1", "1", "b[1]=4"], ["6", "2", "—", "结束"]] },
        steps: [R`输出 ‹6›，再每 3 个一行 ‹123›、‹654›（gcc 实测；辅导书这题没印答案）`],
        pitfall: R`想当然地以为是交替取、顺序取，写成 123、456；要老老实实按 m[1] 的下标取`,
        practice: "辅导 习题解答 第8章 读程序5（p131）"
      }
    ],

    pitfalls: [
      { wrong: R`调用时写 ‹aver(sco[5])› 或 ‹aver(sco[])›`, why: R`‹sco[5]› 是一个（越界的）元素；‹sco[]› 不是合法表达式`, right: R`实参只写数组名 ‹aver(sco)›`, test: R`把数组 a 和个数 10 传给 f，调用怎么写？`, ans: R`‹f(a, 10)›`, link: "知识点 数组名作参数：传首地址" },
      { wrong: R`在函数里用 ‹sizeof(a)/sizeof(a[0])› 求形参数组的元素个数`, why: R`形参 a 实际是指针，sizeof(a) 是指针大小`, right: R`由 main 算好个数作为参数 n 传进来`, test: R`‹void g(int a[]){ printf("%d",(int)sizeof(a)); }› 在 gcc 64 位上输出几？`, ans: R`8`, link: "知识点 不写长度，另传个数 n" },
      { wrong: R`二维数组形参写 ‹int a[][]› 或 ‹int a[3][]›`, why: R`列数不能省，编译器要用它算元素位置`, right: R`‹int a[][4]› 或 ‹int a[3][4]›`, test: R`‹int x[5][6];› 传给函数，形参最少要写成什么样？`, ans: R`‹int x[][6]›`, link: "知识点 二维数组作参数" },
      { wrong: R`以为数组名作参数也是“改不到实参”`, why: R`传的是地址，形参实参是同一数组`, right: R`传元素改不到，传数组名改得到`, test: R`‹void z(int a[]){ a[0]=0; }› 调用 ‹z(b);› 后 b[0] 是几？`, ans: R`0`, link: "知识点 改形参数组就是改实参数组" }
    ]
  });
})();
