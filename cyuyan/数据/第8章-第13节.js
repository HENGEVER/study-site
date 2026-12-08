/*
类型: 题型
标题: C语言 第8章 第13节 应用实例 —— 知识点和题型卡
科目: C语言
写入者: C语言科目项目
创建日期: 2026-12-07
状态: 完成

页码一律是印刷页。程序都用 gcc -std=c17 实测。
教材程序里的 clrscr()、system("PAUSE")、提示语句去掉了；printf 里漏掉的 \n、'\0' 按原意补上（转换稿把反斜杠丢了）。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "8.13",
    chapter: 8,
    title: "应用实例",
    pages: "教材 p208–219",
    sources: ["老师 PPT 第08章 p153–172（PPT 8.12 节，例题号比教材小 1）", "教材 8.13 例8-21～例8-36 p208–218、本章小结 p219", "辅导 实验8 改错题、程序填空题、编程题 p60–64"],
    updated: "2026-12-07",
    exam: "期末卷的读程序、程序填空、编程题大多是这一节的样子：几个小函数配合 main。往年卷直接出过递归求和（2014 读6）、找素数函数、字符串逆序/回文、进制转换。实验8 的改错、填空、编程题就是期末卷后两大题的练习版，建议全做。",
    teacher: {
      ppt: "PPT 第 153–172 页（PPT 的 8.12 节；PPT 例8-20 = 教材例8-21，依次类推）",
      items: [
        { t: R`杨辉三角递归法：^^说明^^——不需要数组，但会产生大量递归调用（产生一个 70 要调用 num() 139 次），很耗时间和空间；^^思考^^——验证这个 139 次`, p: "PPT p154", go: "p1" },
        { t: R`斐波那契递归：^^说明^^——n 较大（n>40）时程序耗时很长，而第 6、7 章的方法快得多，递归方法解决问题性能往往较差`, p: "PPT p159", go: "p1" },
        { t: R`^^哥德巴赫猜想任何一个大于2的偶数都能表示成为两个素数之和^^`, p: "PPT p169", go: "t10" },
        { t: R`^^编写与使用函数是模块化程序设计所必须掌握的^^`, p: "PPT p172", go: "p3" }
      ]
    },

    framework: {
      main: R`应用实例的共同套路：先把题目拆成几个只干一件事的小函数（判断素数、求阶乘、求某月天数、进制转换……），再在 main 里输入、调用、输出。递归写法短，但可能重复计算很多次，比循环慢。`,
      nodes: [
        { id: "M", go: "p2", col: 1, row: 0, kind: "map", label: "main", sub: "输入 · 调用 · 输出" },
        { id: "A", go: "p2", col: 0, row: 1, kind: "func", label: "判断类函数", sub: "isprime · 回文 · leap 返回 0/1" },
        { id: "B", go: "p2", col: 1, row: 1, kind: "func", label: "计算类函数", sub: "fac · sum · gcd · 天数" },
        { id: "C", go: "p2", col: 2, row: 1, kind: "func", label: "数组/字符串函数", sub: "排序 · 转换 · 插空格" },
        { id: "R", go: "p1", col: 1, row: 2, kind: "prop", label: "递归 vs 循环", sub: "递归短但可能很慢" },
        { id: "N", go: "p3", col: 2, row: 2, kind: "prop", label: "本章特别注意", sub: "小结 7 条" }
      ],
      edges: [
        { from: "M", to: "A", label: "调用" },
        { from: "M", to: "B", label: "调用" },
        { from: "M", to: "C", label: "调用" },
        { from: "B", to: "R", label: "两种写法" }
      ],
      keys: [
        { q: R`用递归求斐波那契数列第 40 项为什么很慢？`, a: R`fib(n) 要算 fib(n-1) 和 fib(n-2)，两边又各自重复算更小的项，调用次数按指数增长；循环或数组只算一遍（教材 p211；PPT p159）。` },
        { q: R`判断类函数为什么习惯返回 1 和 0？`, a: R`调用处可以直接写在 if 条件里，例如 ‹if (ishuiwen(i) && isprime(i))›（教材 例8-1 p182）。` }
      ]
    },

    points: [
      {
        group: "一、应用实例里的通用方法",
        items: [
          {
            id: "p1", th: "PPT p154、p159", kind: "方法", name: "递归写法和循环写法的取舍", page: "教材 p209、p211",
            body: R`杨辉三角（例8-21）、斐波那契（例8-25）、最大公约数（例8-33）都能用递归写：先写出口，再写“缩小一步”的递归式。递归程序^^非常简单清晰^^，但会产生^^大量的递归函数调用^^：产生杨辉三角中的一个 70 要调用 num() 139 次，fib(n) 在 n>40 时明显变慢。==递归方法解决问题性能往往较差==，数据量大时改用循环或数组。`,
            notes: [R`辗转相除求最大公约数的递归 ‹gcd(a,b)=gcd(b,a%b)›、‹b==0› 时返回 a，每次只调用一次自己，不会像 fib 那样重复计算（教材 p216）`],
            quiz: R`fib(5) 一共调用了 fib 几次？（提示：画调用树）`
          },
          {
            id: "p2", kind: "方法", name: "把题目拆成几个函数", page: "教材 p210–213",
            body: R`拆函数的思路：①判断类（是否素数、是否闰年、是否回文）返回 1/0；②计算类（阶乘、某月天数、一段累加）返回数值；③处理数组或字符串的函数用数组名作参数，直接改实参数组，不用返回。例8-28“第几天”就是 leap → month_days → days 三层嵌套调用；例8-24 是 sum 里调用 fac。==同一个计算出现两次以上就写成函数==，用不同参数调用（‹sum(1,3)+sum(6,9)+sum(12,15)›）。`,
            notes: [],
            quiz: R`“输入年月日，输出是这一年的第几天”，你会拆成哪几个函数，各自返回什么？`
          },
          {
            id: "p3", th: "PPT p172", kind: "规则", name: "本章特别注意（小结 7 条）", page: "教材 p219",
            body: R`①函数类型是 int 时可以省略；函数首部和函数体之间==不能有分号==，函数声明才是“首部加分号”；形参要逐个写“类型 参数名”。②形参不能是常量或表达式，实参可以。③实参与形参类型一致或赋值兼容，传递是==单向值传递==（值包括数值或地址值）。④除 void 函数外，函数体至少有一个 return。⑤形参、函数内定义的变量和数组默认是局部变量，函数结束即释放。⑥函数外定义的是全局变量，有效范围从定义处到本文件结束；extern 声明外部变量和外部函数，static 声明静态变量和内部函数。⑦数组名作参数传的是首地址，改形参数组就是改实参数组。`,
            notes: [R`老师原话（PPT p172）：编写与使用函数是模块化程序设计所必须掌握的`],
            quiz: R`‹int max(int a, int b);› 后面紧接着写 ‹{ ... }›，错在哪？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", th: "PPT p153–154", level: "期末", kind: "读程序", input: "5\n", output: "           1\n         1   1\n       1   2   1\n     1   3   3   1\n   1   4   6   4   1\n", name: "递归产生杨辉三角（例8-21）",
        signal: R`函数 ‹num(i,j)› 在 ‹j==0› 或 ‹i==j› 时返回 1，否则返回上一行两个数之和`,
        example: {
          q: R`输入 ‹5›，写出输出（每行前的空格数为 2×(n-1-i)）：
~~~c
#include <stdio.h>
int num(int i, int j);
int main(void)
{
    int n, i, j, k;
    scanf("%d", &n);
    for (i = 0; i < n; i++)
    {
        for (k = 0; k < 2 * (n - 1 - i); k++) printf(" ");
        for (j = 0; j <= i; j++) printf("%4d", num(i, j));
        printf("\n");
    }
    return 0;
}
int num(int i, int j)
{
    if (i == j || j == 0) return (1);
    else return (num(i - 1, j - 1) + num(i - 1, j));
}
~~~`,
          src: "教材 例8-21 p208–209（教材每行前空 42-2*i 格，这里改小便于看）"
        },
        idea: {
          key: R`第 i 行第 j 个数 = 上一行第 j-1 个 + 上一行第 j 个；两边（j==0 或 j==i）是 1。`,
          how: [R`先写出口：边上的 1`, R`中间元素按公式往上一行递归`, R`输出时每个数占 4 格（%4d）`],
          refs: [{ src: "教材 p209", text: R`实际上会产生大量的递归函数调用（如图8-6所示产生一个70元素值将惊人地调用num()函数139次）` }]
        },
        first: R`第 0 行只有一个 1，前面空 8 格，再加 %4d 的 3 个空格`,
        trace: { cols: ["调用", "返回"], rows: [["num(4,2)", "num(3,1)+num(3,2)=3+3=6"], ["num(3,1)", "num(2,0)+num(2,1)=1+2=3"], ["num(2,1)", "num(1,0)+num(1,1)=1+1=2"]] },
        steps: [R`5 行依次是 1／1 1／1 2 1／1 3 3 1／1 4 6 4 1（gcc 实测）`],
        pitfall: R`出口只写 ‹j==0› 漏了 ‹i==j›，右边的 1 会一直递归到下标变负`,
        practice: "教材 例8-21（p208–209）；例7-32 数组写法对照"
      },
      {
        id: "t2", th: "PPT p158", level: "期末", kind: "读程序", output: "s=1.668282\n", name: "函数分段求和（例8-24）",
        signal: R`表达式由几段“形状一样、起止不同”的和组成：写一个带起止参数的 sum 函数，再调用几次`,
        example: {
          q: R`写出输出：
~~~c
#include <stdio.h>
double fac(int n)
{
    double s = n;
    if (n <= 1) return 1;
    for (; --n;)
        s *= n;
    return s;
}
double sum(int n1, int n2)
{
    int i; double s = 0;
    for (i = n1; i <= n2; i++) s = s + 1.0 / fac(i);
    return s;
}
int main(void)
{
    double s;
    s = sum(1, 3) + sum(6, 9) + sum(12, 15);
    printf("s=%f\n", s);
    return 0;
}
~~~`,
          src: "教材 例8-24 p210"
        },
        idea: {
          key: R`相同的计算写成带参数的函数，参数是起点和终点；sum 里再调用 fac，形成嵌套调用。`,
          how: [R`fac：‹for(;--n;)› 先减 1 再判断，乘到 1 为止`, R`sum：从 n1 加到 n2，每项 1.0/fac(i)`, R`main：三段相加`],
          refs: [{ src: "教材 p210", text: R`每项的计算可以由一个相同的函数来完成。而每项中还有一个阶乘，因此还需要一个求阶乘的函数` }]
        },
        first: R`sum(1,3)=1+1/2+1/6≈1.666667，后两段很小`,
        steps: [R`sum(1,3)≈1.666667，sum(6,9)≈0.001614，sum(12,15)≈0.000000002，合计 ‹s=1.668282›（gcc 实测）`],
        pitfall: R`写成 ‹1/fac(i)› 时 fac 若是 int 类型就整除得 0；本例 fac 是 double 所以没问题`,
        practice: "教材 例8-24（p210）；教材 第8章 编程题（求阶乘和）"
      },
      {
        id: "t3", th: "PPT p158–159", level: "期末", kind: "读程序", output: "0 1 1 2 3 5 8 13 21 34 55 \n", name: "递归求斐波那契数列（例8-25）",
        signal: R`‹fib(n)› 在 n 为 0 或 1 时返回 n，否则返回 ‹fib(n-2)+fib(n-1)›`,
        example: {
          q: R`写出输出：
~~~c
#include <stdio.h>
long fib(int n)
{
    if (n == 0 || n == 1) return n;
    else return fib(n - 2) + fib(n - 1);
}
int main(void)
{
    int i;
    for (i = 0; i <= 10; i++) printf("%ld ", fib(i));
    printf("\n");
    return 0;
}
~~~`,
          src: "教材 例8-25 p210–211（原程序循环输入序号，这里改成输出前 11 项）"
        },
        idea: {
          key: R`出口：fib(0)=0，fib(1)=1；递归式：前两项之和。`,
          how: [R`出口返回 n 本身`, R`其余返回前两项之和`],
          refs: [{ src: "教材 p211", text: R`当 n 较大 (n > 40) 时，发现程序要耗费较长的时间……表明用递归方法解决问题性能往往是较差的` }]
        },
        first: R`第 0 项是 0，不是 1`,
        steps: [R`输出 ‹0 1 1 2 3 5 8 13 21 34 55 ›（gcc 实测）`],
        pitfall: R`以为数列从 1 1 开始；或者以为递归一定比循环快`,
        practice: "教材 例8-25（p210–211）；例7-31 数组写法对照"
      },
      {
        id: "t4", th: "PPT p162", level: "期末", kind: "读程序", input: "1\n", output: "x=1\nThe is exp(1)=  2.7183\n", name: "static 求分子、递归求分母算 eˣ（例8-27）",
        signal: R`一个函数里用 static 变量“记住上一次的值”累乘，另一个函数递归求阶乘`,
        example: {
          q: R`输入 ‹1›，写出输出：
~~~c
#include <stdio.h>
float fun1(int x)
{
    static float j = 1.0;
    j = j * x;
    return (j);
}
float fun2(int n)
{
    if (n == 1) return (1.0);
    else return (n * fun2(n - 1));
}
int main(void)
{
    float exp = 1.0; int x, n;
    scanf("%d", &x);
    printf("x=%d\n", x);
    exp = exp + fun1(x);
    for (n = 2; n <= 19; n++)
        exp = exp + fun1(x) / fun2(n);
    printf("The is exp(%d)=%8.4f\n", x, exp);
    return 0;
}
~~~`,
          src: "教材 例8-27 p212（去掉了 clrscr）"
        },
        idea: {
          key: R`fun1 第 k 次被调用返回 xᵏ（static 的 j 保留上次的值）；fun2(n) 返回 n!。`,
          how: [R`第一次 fun1 返回 x，加上开头的 1`, R`之后第 n 项是 xⁿ/n!`, R`%8.4f：共 8 格、4 位小数，不足左补空格`],
          refs: [{ src: "教材 p212", text: R`fun1 用来计算每项分子的值，可以用 static 变量来存放上一次的值，以便计算当前值；fun2 用来计算每项分母的值，可以使用递归调用方式求解` }]
        },
        first: R`x=1 时每项是 1/n!，和约为 e`,
        steps: [R`输出 ‹x=1› 和 ‹The is exp(1)=  2.7183›（2.7183 前有 2 个空格，gcc 实测）`],
        pitfall: R`以为 fun1 每次都从 1 开始（忽略 static）；%8.4f 漏掉前面的空格`,
        practice: "教材 例8-27（p212）"
      },
      {
        id: "t5", th: "PPT p163–164", level: "期末", kind: "编程", input: "2024-3-1\n", output: "2024-3-1 is 61th day of the year!\n", name: "输入年月日求第几天（例8-28）",
        signal: R`要求“用函数调用处理”日期：判断闰年、每月天数、累加天数各写一个函数`,
        example: { q: R`编写程序：输入 ‹年-月-日›，输出该日是这一年的第几天。要求写 leap（是否闰年）、month_days（某月天数）、days（累加）三个函数。输入 ‹2024-3-1› 输出 ‹2024-3-1 is 61th day of the year!›。`, src: "教材 例8-28 p212–213" },
        idea: {
          key: R`三层调用：main → days → month_days → leap。days 把 1 到 month-1 月的天数加起来再加 day。`,
          how: [R`leap：能被 4 整除且不能被 100 整除，或能被 400 整除`, R`month_days：switch 列出 31 天的月份，2 月看 leap，其余 30`, R`days：for 循环累加前面各月`],
          refs: [{ src: "教材 p212", text: R`本题可编写 leap 函数用于返回是否闰年的信息；month_days 函数用于返回各不同月份的天数；days 函数用于累加所输入月份之前的天数` }]
        },
        first: R`先写 leap，返回 1 或 0`,
        steps: [R`答案：
~~~c
#include <stdio.h>
int leap(int year)
{
    int lp;
    lp = (year % 4 == 0 && year % 100 != 0 || year % 400 == 0) ? 1 : 0;
    return lp;
}
int month_days(int year, int month)
{
    int d;
    switch (month)
    {
    case 1: case 3: case 5: case 7: case 8: case 10:
    case 12: d = 31; break;
    case 2: d = leap(year) ? 29 : 28; break;
    default: d = 30;
    }
    return d;
}
int days(int year, int month, int day)
{
    int i, ds = 0;
    for (i = 1; i < month; i++)
        ds = ds + month_days(year, i);
    ds = ds + day;
    return ds;
}
int main(void)
{
    int year, month, day, t_day;
    scanf("%d-%d-%d", &year, &month, &day);
    t_day = days(year, month, day);
    printf("%d-%d-%d is %dth day of the year!\n", year, month, day, t_day);
    return 0;
}
~~~`],
        score: [R`闰年条件正确`, R`2 月按闰年分 29/28`, R`只累加 1 到 month-1 月，再加 day`, R`scanf 格式和输入格式一致（中间是 -）`],
        pitfall: R`for 写成 ‹i<=month› 多加了当月；month_days 里 switch 的 case 忘了 break`,
        practice: "教材 例8-28（p212–213）；第5章 switch 求某月天数"
      },
      {
        id: "t6", level: "期末", kind: "填空", input: "255\n", output: "FF\n", name: "除 16 取余转十六进制（例8-29）",
        signal: R`进制转换函数：循环“除基数取余”存进字符数组，最后倒序输出`,
        example: {
          q: R`补全程序，输入 ‹255› 输出 ‹FF›：
~~~c
#include <stdio.h>
#include <string.h>
void trans10to16(char x[], int m)
{
    int r, i = 0;
    while (m > 0)
    {
        r = m % 16;
        if (r < 10) x[i] = 【1】;
        else x[i] = 【2】;
        m = m / 16;
        i++;
    }
    x[i] = 【3】;
}
int main(void)
{
    int i, n; char a[33];
    scanf("%d", &n);
    trans10to16(a, n);
    for (i = strlen(a) - 1; i >= 0; i--)
        printf("%c", a[i]);
    printf("\n");
    return 0;
}
~~~`,
          src: "教材 例8-29 p213–214（教材调用处写成 trans10_16，和定义名 trans10to16 不一致，这里统一）"
        },
        idea: {
          key: R`余数 0–9 变成 '0'–'9'（加 48），10–15 变成 'A'–'F'（加 55）；余数是倒着得到的，所以倒序输出。`,
          how: [R`'0' 的 ASCII 是 48，'A' 是 65，65-10=55`, R`字符数组当字符串用，末尾要放 '\0'，main 才能用 strlen`],
          refs: [{ src: "教材 p213", text: R`将 m 不断除 16 取余数（若余数超过 9，还要进行相应的转换，例如，10 变成 A, 11 变成 B 等），直到商为零，以反序得到结果` }]
        },
        first: R`255 = 15×16 + 15，两个余数都是 15`,
        blanks: [{ a: "r + 48", why: R`数字 r 加 48 得字符 '0'+r，也可写 ‹r + '0'›` }, { a: "r + 55", why: R`10+55=65='A'，也可写 ‹r - 10 + 'A'›` }, { a: "'\\0'", why: R`字符串结束标志，strlen 靠它算长度` }],
        steps: [R`a 里依次存 'F'、'F'，倒序输出 ‹FF›（gcc 实测）`],
        pitfall: R`忘了放 '\0'，strlen 结果不确定；正序输出得到反的结果`,
        practice: "教材 例8-29（p213–214）；辅导 实验8 编程(3) 十转二"
      },
      {
        id: "t7", level: "期末", kind: "读程序", output: "  1  2  3  4\n  8  7  6  5\n  9 10 11 12\n 16 15 14 13\n", name: "二维数组每行交替升降序（例8-31）",
        signal: R`排序函数的比较条件是条件表达式：‹(i%2==1) ? a<b : a>b›，奇偶行排序方向不同`,
        example: {
          q: R`写出输出：
~~~c
#include <stdio.h>
#define N 4
void sort(int a[][N])
{
    int i, j, k, t;
    for (i = 0; i < N; i++)
        for (j = 0; j < N - 1; j++)
            for (k = j + 1; k < N; k++)
                if ((i % 2 == 1) ? a[i][j] < a[i][k] : a[i][j] > a[i][k])
                { t = a[i][j]; a[i][j] = a[i][k]; a[i][k] = t; }
}
void outarr(int a[N][N])
{
    int i, j;
    for (i = 0; i < N; i++)
    {
        for (j = 0; j < N; j++) printf("%3d", a[i][j]);
        printf("\n");
    }
}
int main(void)
{
    int a[N][N] = {{2, 3, 4, 1}, {8, 6, 5, 7}, {11, 12, 10, 9}, {15, 14, 16, 13}};
    sort(a);
    outarr(a);
    return 0;
}
~~~`,
          src: "教材 例8-31 p214–215（只保留排序后的输出）"
        },
        idea: {
          key: R`i 是行号：偶数行（0、2）前大后小就交换→升序；奇数行（1、3）前小后大就交换→降序。二维数组名作参数，排序直接改了 main 里的 a。`,
          how: [R`先判断行号奇偶`, R`条件成立时交换，看最后是升序还是降序`],
          refs: [{ src: "教材 p214", text: R`可以使用一个条件表达式来实现奇数行升序，偶数行降序` }]
        },
        first: R`第 0 行是偶数行：‹a[i][j]>a[i][k]› 就交换→升序`,
        steps: [R`第 0、2 行升序，第 1、3 行降序（gcc 实测）。注意教材说“奇数行升序”是按第 1、2、3、4 行数的`],
        pitfall: R`把行下标 0 当成“奇数行”；忘了形参数组改了实参数组`,
        practice: "教材 例8-31（p214–215）"
      },
      {
        id: "t8", level: "期末", kind: "读程序", input: "12,18\n", output: "12和18的最大公约数是6\n12和18的最小公倍数是36\n", name: "辗转相除递归求最大公约数（例8-33）",
        signal: R`‹gcd(a,b)› 里 ‹b!=0› 时返回 ‹gcd(b, a%b)›`,
        example: {
          q: R`输入 ‹12,18›，写出输出：
~~~c
#include <stdio.h>
int gcd(int a, int b)
{
    if (b != 0) return gcd(b, a % b);
    else return a;
}
int main(void)
{
    int n1, n2, it;
    scanf("%d,%d", &n1, &n2);
    if (n1 > n2) { it = n1; n1 = n2; n2 = it; }
    printf("%d和%d的最大公约数是%d\n", n1, n2, gcd(n2, n1));
    printf("%d和%d的最小公倍数是%d\n", n1, n2, n1 * n2 / gcd(n2, n1));
    return 0;
}
~~~`,
          src: "教材 例8-33(2) p216"
        },
        idea: {
          key: R`辗转相除：gcd(a,b)=gcd(b, a%b)，余数为 0 时除数就是最大公约数；最小公倍数 = 两数积 / 最大公约数。`,
          how: [R`列表追踪每次调用的 a、b`, R`b 变成 0 时返回 a`],
          refs: [{ src: "教材 p216", text: R`已知两数的最大公约数，最小公倍数可以直接计算得到的，公式为： m×n/最大公约数` }]
        },
        first: R`scanf 格式里有逗号，输入也要带逗号`,
        trace: { cols: ["调用", "a", "b", "a%b"], rows: [["gcd(18,12)", "18", "12", "6"], ["gcd(12,6)", "12", "6", "0"], ["gcd(6,0)", "6", "0", "返回 6"]] },
        steps: [R`最大公约数 6，最小公倍数 12×18/6=36（gcc 实测）`],
        pitfall: R`递归式写成 ‹gcd(a%b, b)›，参数顺序反了会出错`,
        practice: "教材 例8-33（p215–216）；例6-19 循环写法"
      },
      {
        id: "t9", th: "PPT p165–166", level: "期末", kind: "读程序", input: "1 1e-6\n", output: "方程的近似解 x=0.852606\n", name: "牛顿切线法解方程（例8-34）",
        signal: R`一个函数代入迭代公式，另一个函数循环迭代直到前后两次之差小于精度`,
        example: {
          q: R`输入 ‹1 1e-6›（初值 1、精度 10⁻⁶），程序求 xeˣ-2=0 的根，写出输出：
~~~c
#include <stdio.h>
#include <math.h>
double fun(double x)
{
    return x - (x - 2 * exp(-x)) / (1 + x);
}
double result(double x1, double a)
{
    double x2 = 0.0;
    x2 = fun(x1);
    while (fabs(x2 - x1) >= a)
    {
        x1 = x2;
        x2 = fun(x1);
    }
    return x2;
}
int main(void)
{
    double x1, a;
    scanf("%lf", &x1);
    scanf("%lf", &a);
    printf("方程的近似解 x=%lf\n", result(x1, a));
    return 0;
}
~~~`,
          src: "教材 例8-34 p217（去掉了输入提示）"
        },
        idea: {
          key: R`迭代套路：x2=fun(x1)；只要 |x2-x1|≥精度，就 x1=x2、再算 x2。`,
          how: [R`fun 只负责代一次公式`, R`result 负责循环和判断精度`, R`fabs 求 double 的绝对值，要 #include <math.h>`],
          refs: [{ src: "教材 p217", text: R`本问题在例 6-26 已有解，具体分析略，这里利用自定义函数来实现` }]
        },
        first: R`读程序时不用算每一步，知道它在求方程的根即可；考试多考填 ‹fabs(x2-x1)>=a› 和 ‹x1=x2›`,
        steps: [R`输出 ‹方程的近似解 x=0.852606›（gcc 实测）`],
        pitfall: R`用 abs 代替 fabs（abs 是整数的）；循环里忘了 ‹x1=x2› 导致死循环`,
        practice: "教材 例8-34（p217）；例6-26"
      },
      {
        id: "t10", th: "PPT p169", level: "期末", kind: "读程序", output: "  6=  3+  3,  8=  3+  5, 10=  3+  7, 10=  5+  5, 12=  5+  7,\n 14=  3+ 11, 14=  7+  7,\n", name: "验证哥德巴赫猜想（例8-35）",
        signal: R`偶数 i 拆成 k + (i-k)，两个数都调用素数判断函数，都为素数就输出`,
        example: {
          q: R`写出输出（为便于手算，把偶数范围改为 6 到 14）：
~~~c
#include <stdio.h>
int goldbach_conjecture(int i)
{
    int j;
    if (i <= 1) return 0;
    if (i == 2) return 1;
    for (j = 2; j < i; j++)
    {
        if (i % j == 0) return 0;
        else if (i != j + 1) continue;
        else return 1;
    }
    return 0;
}
int main(void)
{
    int i, j, k, flag1, flag2, n = 0;
    for (i = 6; i < 16; i += 2)
        for (k = 2; k <= i / 2; k++)
        {
            j = i - k;
            flag1 = goldbach_conjecture(k);
            if (flag1)
            {
                flag2 = goldbach_conjecture(j);
                if (flag2)
                {
                    printf("%3d=%3d+%3d,", i, k, j);
                    n++; if (n % 5 == 0) printf("\n");
                }
            }
        }
    printf("\n");
    return 0;
}
~~~`,
          src: "教材 例8-35 p217–218（教材是 100 以内，函数末尾补了 return 0）"
        },
        idea: {
          key: R`goldbach_conjecture 就是素数判断：有因子返回 0，试到 j=i-1 都没因子返回 1。k 只试到 i/2，避免 3+5、5+3 重复。`,
          how: [R`对每个偶数 i，k 从 2 到 i/2`, R`k 和 i-k 都是素数就输出`, R`n 计数，每 5 个换行`],
          refs: [{ src: "教材 p217", text: R`可以把素数的判断过程编写成自定义函数goldbach_conjecture()，对每次分解出的两个数分别利用函数判断即可` }]
        },
        first: R`6 只能拆成 3+3（k=2 时 4 不是素数）`,
        steps: [R`共 7 组：6=3+3，8=3+5，10=3+7，10=5+5，12=5+7，14=3+11，14=7+7；第 5 组后换行（gcc 实测）`],
        pitfall: R`漏掉同一偶数的第二种拆法（10=5+5、14=7+7）；忘了 %3d 的宽度`,
        practice: "教材 例8-35（p217–218）"
      },
      {
        id: "t11", level: "期末", kind: "填空", input: "20\n", output: "23\n", name: "找紧随 m 的素数（实验8 填空(1)）",
        signal: R`函数从 m+1 开始往上找，内层循环找因子，用“k 是否走到 i”判断有没有提前 break`,
        example: {
          q: R`fun 找出大于 m 且紧随 m 的素数并返回。补全程序（输入 ‹20› 输出 ‹23›）：
~~~c
#include <stdio.h>
int fun(int m)
{
    int i, k;
    for (i = 【1】; ; i++)
    {
        for (k = 2; k < i; k++)
            if (【2】) break;
        if (【3】) return (i);
    }
}
int main(void)
{
    int n;
    scanf("%d", &n);
    printf("%d\n", fun(n));
    return 0;
}
~~~`,
          src: "辅导 实验8 程序填空(1) p62"
        },
        idea: {
          key: R`素数判断的“break 标志法”：内层 for 找到因子就 break；循环结束后 k==i 说明没 break，是素数。`,
          how: [R`【1】大于 m，从 m+1 开始`, R`【2】能整除就是有因子`, R`【3】k 走到 i 说明没有因子`],
          refs: [{ src: "辅导 p62", text: R`函数 fun() 的功能是找出一个大于给定整数 m 且紧随 m 的素数，并作为函数值返回` }]
        },
        first: R`【1】不是 m，题目要“大于 m”`,
        blanks: [{ a: "m + 1", why: R`从比 m 大 1 的数开始找` }, { a: "i % k == 0", why: R`找到因子就 break` }, { a: "k == i", why: R`没 break 时内层循环结束 k 正好等于 i` }],
        steps: [R`21=3×7，22=2×11，23 是素数，输出 ‹23›（gcc 实测）`],
        pitfall: R`【3】写成 ‹k>=i/2› 之类和内层循环上限不一致的条件；【1】写成 m（m 本身是素数时会返回 m）`,
        practice: "辅导 实验8 程序填空(1)（p62）；第6章素数判断"
      },
      {
        id: "t12", level: "期末", kind: "填空", input: "abc\n", output: "a b c ", name: "字符之间插空格（实验8 填空(3)）",
        signal: R`函数先 strcpy 备份原串，再用两个下标 i、j 把字符和空格交替写回`,
        example: {
          q: R`在字符串每个字符后面加一个空格。补全程序（输入 ‹abc› 输出 ‹a b c ›）：
~~~c
#include <stdio.h>
【1】
#define MAX 80
void Insert(char s[]);
int main(void)
{
    char string[2 * MAX];
    scanf("%s", string);
    Insert(【2】);
    printf("%s", string);
    return 0;
}
void Insert(char srcStr[])
{
    char strTemp[MAX]; int i = 0, j = 0;
    strcpy(strTemp, srcStr);
    while (【3】)
    {
        srcStr[i++] = strTemp[j];
        【4】
        srcStr[i++] = ' ';
    }
    srcStr[i] = '\0';
}
~~~`,
          src: "辅导 实验8 程序填空(3) p63"
        },
        idea: {
          key: R`i 管写的位置（每轮走 2 步），j 管读的位置（每轮走 1 步）；读到 '\0' 停，最后补 '\0'。数组名作参数，改的就是 main 的 string。`,
          how: [R`用了 strcpy 就要 #include <string.h>`, R`实参写数组名，不带 [] 和类型`, R`循环条件：备份串没读完`, R`每轮读完一个字符 j++`],
          refs: [{ src: "辅导 p63", text: R`在string所保存字符串中的每个字符之间加一个空格` }]
        },
        first: R`【1】看到 strcpy，就补头文件`,
        blanks: [{ a: "#include <string.h>", why: R`strcpy 的头文件` }, { a: "string", why: R`数组名作实参，传首地址` }, { a: "strTemp[j] != '\\0'", why: R`备份串还没到结尾` }, { a: "j++;", why: R`读位置后移一个` }],
        steps: [R`输出 ‹a b c ›，最后一个 c 后面也有空格（gcc 实测）`],
        pitfall: R`【2】写成 ‹string[]› 或 ‹char string[]›；循环条件写成 ‹srcStr[j]›（边写边读原串会把内容覆盖）`,
        practice: "辅导 实验8 程序填空(3)（p63）"
      },
      {
        id: "t13", level: "期末", kind: "填空", output: "                             #\n                            ###\n                           #####\n                          #######\n                         #########\n                        ###########\n                       #############\n                        ###########\n                         #########\n                          #######\n                           #####\n                            ###\n                             #\n", name: "函数输出菱形（实验8 填空(4)）",
        signal: R`函数 a(i) 输出第 i 行：先 30-i 个空格，再若干个 #；main 先 i 从 1 到 7、再从 6 到 1 调用`,
        example: {
          q: R`补全程序，输出 13 行的菱形（最宽一行 13 个 #）：
~~~c
#include <stdio.h>
void a(int i)
{
    int j, k;
    for (j = 1; j <= 30 - i; j++) printf("%c", ' ');
    for (k = 1; k <= 【1】; k++) printf(【2】);
    printf("\n");
}
int main(void)
{
    int i;
    for (i = 1; i <= 7; i++) 【3】;
    for (i = 6; i >= 1; i--) 【4】;
    return 0;
}
~~~`,
          src: "辅导 实验8 程序填空(4) p63（原书图形是图片，看不到；这里用 # 组成菱形演示，原书可能是 * ⚠️未核验）"
        },
        idea: {
          key: R`图形题先列“行号 i → 空格数、符号数”的表：空格每行少 1，符号每行多 2，所以符号数是 2i-1。`,
          how: [R`空格 30-i 已给出`, R`符号数 2*i-1`, R`上半 7 行、下半 6 行，都是调用 a(i)`],
          refs: [{ src: "辅导 p63", text: R`以下程序的功能是输出如下所示的图形` }]
        },
        first: R`列表：i=1 一个，i=7 十三个`,
        blanks: [{ a: "2 * i - 1", why: R`第 i 行符号数` }, { a: R`"%c", '#'`, why: R`和上面输出空格的写法一致，也可写 ‹"#"›` }, { a: "a(i)", why: R`上半部分逐行调用` }, { a: "a(i)", why: R`下半部分 i 从 6 减到 1，同一个函数` }],
        steps: [R`上半 7 行符号 1、3、…、13，下半 6 行 11、9、…、1（gcc 实测）`],
        pitfall: R`符号数写成 2*i+1 或 i；下半部分以为要另写一个函数`,
        practice: "辅导 实验8 程序填空(4)（p63）；第6章图形输出"
      },
      {
        id: "t14", level: "期末", kind: "编程", input: "level abc poop x ab\n", output: "3\n", name: "函数判断回文串并计数（实验8 编程(2)）",
        signal: R`“编写一函数判断字符串是否为回文”：首尾两个下标往中间比`,
        example: { q: R`编写函数判断一个字符串是否为回文（顺读倒读一样，如 level、poop），主函数输入 5 个字符串，统计回文个数。输入 ‹level abc poop x ab› 输出 ‹3›。`, src: "辅导 实验8 编程题(2) p64" },
        idea: {
          key: R`第 i 个和倒数第 i 个比较（s[i] 和 s[n-1-i]），i 只到 n/2；有一对不等就返回 0，比完都相等返回 1。`,
          how: [R`函数头 ‹int ishuiwen(char s[])›`, R`n=strlen(s)，for i 从 0 到 n/2-1`, R`main 循环 5 次：scanf、调用、计数`],
          refs: [{ src: "辅导 p64", text: R`“回文”是指顺读和倒读都一样的字符串，例如，“level”和“poop”是回文` }]
        },
        first: R`先写判断函数的函数头和返回值约定：是回文返回 1`,
        steps: [R`答案：
~~~c
#include <stdio.h>
#include <string.h>
int ishuiwen(char s[])
{
    int i, n = strlen(s);
    for (i = 0; i < n / 2; i++)
        if (s[i] != s[n - 1 - i]) return 0;
    return 1;
}
int main(void)
{
    char s[80]; int i, count = 0;
    for (i = 0; i < 5; i++)
    {
        scanf("%s", s);
        if (ishuiwen(s)) count++;
    }
    printf("%d\n", count);
    return 0;
}
~~~`],
        score: [R`函数用数组名作形参`, R`下标 n-1-i 正确`, R`“不等就返回 0”在循环里，“返回 1”在循环后`, R`main 正确计数`],
        pitfall: R`在循环里写 ‹else return 1;›，只比了第一对就返回；下标写成 s[n-i] 越过最后一个字符`,
        practice: "辅导 实验8 编程题(2)（p64）；教材 例8-1 回文数（整数版）"
      },
      {
        id: "t15", level: "期末", kind: "编程", input: "10\n", output: "1010\n", name: "递归把十进制转二进制（实验8 编程(3)）",
        signal: R`十进制转 k 进制要“倒序输出余数”：递归先处理 n/k，再输出 n%k，正好倒过来`,
        example: { q: R`编写函数，把一个十进制正整数转换成二进制输出。输入 ‹10› 输出 ‹1010›。`, src: "辅导 实验8 编程题(3) p64" },
        idea: {
          key: R`和例8-26 按位输出整数同一个套路：先递归输出高位（n/2），回来再输出本位（n%2）。`,
          how: [R`出口：n/2 为 0 时不再递归`, R`递归调用在 printf 之前`, R`也可以用数组存余数再倒序输出（例8-29 的写法）`],
          refs: [{ src: "教材 p211", text: R`n/10是将n缩小10倍，为求n的十位数做准备，n%10是求n的个位数，如此循环（递归），可以将n的每位数字求出` }]
        },
        first: R`先想 10 的二进制：10%2=0，5%2=1，2%2=0，1%2=1，倒过来 1010`,
        steps: [R`答案：
~~~c
#include <stdio.h>
void tobin(int n)
{
    if (n / 2 != 0) tobin(n / 2);
    printf("%d", n % 2);
}
int main(void)
{
    int n;
    scanf("%d", &n);
    tobin(n);
    printf("\n");
    return 0;
}
~~~`],
        score: [R`有递归出口`, R`先递归后输出，顺序不能反`, R`main 调用并换行`],
        pitfall: R`把 printf 放在递归调用之前，输出成 0101`,
        practice: "辅导 实验8 编程题(3)（p64）；教材 例8-26（p211）"
      },
      {
        id: "t16", level: "期末", kind: "辨析", nocheck: "改错题，原程序故意有错", name: "字符串逆序函数改错（实验8 改错(2)）",
        signal: R`改错题里同时有 #define、函数声明、函数调用、交换三个地方的错`,
        example: {
          q: R`把字符串逆序输出。指出并改正错误：
~~~c
#include <stdio.h>
#include <string.h>
#define ARR_SIZE=80;
void Inverse(char str[])
int main(void)
{
    char str[ARR_SIZE];
    gets(str);
    Inverse(char str[]);
    puts(str);
}
void Inverse(char str[])
{
    int len, i = 0, j; char temp;
    len = strlen(str);
    for (j = len - 1; i < j; i++, j--)
    {
        temp = str[i];
        str[j] = str[i];
        str[j] = temp;
    }
}
~~~`,
          src: "辅导 实验8 改错(2) p61"
        },
        idea: {
          key: R`四处错：宏定义不用 = 和分号；函数声明末尾要分号；调用时实参只写数组名；交换三步要轮转。`,
          how: [R`‹#define ARR_SIZE 80›`, R`‹void Inverse(char str[]);›`, R`‹Inverse(str);›`, R`‹temp=str[i]; str[i]=str[j]; str[j]=temp;›`],
          refs: [{ src: "教材 p219", text: R`函数首部与函数体之间不能有分号（;），而函数声明是函数首部加分号（;）的表达形式` }]
        },
        first: R`先看 #define 行：宏定义不是赋值语句`,
        steps: [R`改正后：
~~~c
#include <stdio.h>
#include <string.h>
#define ARR_SIZE 80
void Inverse(char str[]);
int main(void)
{
    char str[ARR_SIZE];
    gets(str);
    Inverse(str);
    puts(str);
    return 0;
}
void Inverse(char str[])
{
    int len, i = 0, j; char temp;
    len = strlen(str);
    for (j = len - 1; i < j; i++, j--)
    {
        temp = str[i];
        str[i] = str[j];
        str[j] = temp;
    }
}
~~~
⚠️ gets 在 C11 已删除，gcc 会警告；考试按书写 gets，自己上机可改用 ‹fgets(str, ARR_SIZE, stdin)›。`],
        pitfall: R`只找到交换那一处；调用写成 ‹Inverse(str[])›`,
        practice: "辅导 实验8 改错(2)（p61）"
      },
      {
        id: "t17", level: "期末", kind: "辨析", nocheck: "改错题，原程序故意有错", name: "反序加正序连接改错（实验8 改错(3)）",
        signal: R`循环下标起点、字符串结束标志这类“边界”错误`,
        example: {
          q: R`sub 把 s 的反序和正序连接放进 t，如 s 为 ‹ABCD› 时 t 为 ‹DCBAABCD›。指出并改正错误：
~~~c
#include <stdio.h>
#include <string.h>
void sub(char s[], char t[])
{
    int i, d;
    d = strlen(s);
    for (i = 1; i < d; i++)
        t[i] = s[d - 1 - i];
    for (i = 0; i < d; i++)
        t[d + i] = s[i];
    t[2 * d] = '0';
}
int main(void)
{
    char s[100], t[100];
    scanf("%s", s);
    sub(s, t);
    printf("%s\n", t);
}
~~~`,
          src: "辅导 实验8 改错(3) p61"
        },
        idea: {
          key: R`两处错：第一个循环要从 i=0 开始，否则 t[0] 没赋值、反序少了最后一个字符；结束标志是 '\0' 不是字符 '0'。`,
          how: [R`‹for (i = 0; i < d; i++)›`, R`‹t[2 * d] = '\0';›`],
          refs: [{ src: "辅导 p61", text: R`例如，当 s 所指字符串的内容为“ABCD”时，t 所指数组中的内容为“DCBAABCD”` }]
        },
        first: R`代入 d=4 检查第一个循环：i=1 到 3 只写了 t[1]～t[3]`,
        steps: [R`改正：第一个 for 的 ‹i = 1› 改为 ‹i = 0›；‹'0'› 改为 ‹'\0'›。改后输入 ABCD 输出 DCBAABCD（gcc 实测）`],
        pitfall: R`把 '0' 看成 '\0' 放过去；只改了一处`,
        practice: "辅导 实验8 改错(3)（p61）"
      }
    ],

    pitfalls: [
      { wrong: R`以为递归写法一定比循环好`, why: R`递归可能重复计算很多次（fib、杨辉三角），n 大时非常慢`, right: R`数据量大或有重复子问题时用循环或数组`, test: R`用递归求 fib(45) 和用循环求，哪个快？`, ans: R`循环快得多`, link: "知识点 递归写法和循环写法的取舍" },
      { wrong: R`字符数组当字符串用时忘了放 '\0'，或写成 '0'`, why: R`strlen、printf("%s") 都靠 '\0' 找结尾`, right: R`手工拼字符串，最后一定写 ‹x[i]='\0';›`, test: R`‹t[2*d]='0';› 错在哪？`, ans: R`'0' 是字符零（48），结束标志是 '\0'（0）`, link: "题型 反序加正序连接改错（实验8 改错(3)）" },
      { wrong: R`函数调用时写成 ‹Inverse(char str[])› 或 ‹Inverse(str[])›`, why: R`调用时实参只写数组名，类型和 [] 只出现在定义和声明里`, right: R`‹Inverse(str);›`, test: R`把数组 a 传给 ‹void f(int x[], int n)›，调用怎么写？`, ans: R`‹f(a, n);›`, link: "知识点 本章特别注意（小结 7 条）" }
    ]
  });
})();
