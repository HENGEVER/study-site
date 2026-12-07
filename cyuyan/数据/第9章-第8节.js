/*
类型: 题型
标题: C语言 第9章 第8节 应用实例 —— 知识点和题型卡
科目: C语言
写入者: C语言科目项目
创建日期: 2026-12-07
状态: 完成

页码一律是印刷页。程序都用 gcc -std=c17 实测。
老师 PPT 的 9.7 节（p144–150）就是教材 9.8 节，这几页没有标红。
例9-44（Windows 毫秒表，要 windows.h）不做卡。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "9.8",
    chapter: 9,
    title: "应用实例",
    pages: "教材 p263–266",
    sources: ["老师 PPT 第09章 p144–150（PPT 9.7 节，无标红）", "教材 9.8 p263–266（例9-43～9-48）"],
    updated: "2026-12-07",
    exam: R`总纲：本节是综合例题，往年卷没有单独考过。但里面的写法期末常见：递归反向输出字符串（读程序）、字符指针遍历计数（读程序或填空）、折半查找（程序填空）。例9-43 的 printf 求值顺序是未定义行为，只要知道“不要这样写”。`,
    teacher: {
      ppt: "PPT 第 144–150 页（PPT 的 9.7 节），没有标红",
      items: []
    },

    framework: {
      main: R`本节把前面的指针写法用到完整程序里：字符串作参数后用下标或指针逐个走到 '\0'（例9-45、9-46），数组作参数后在函数里折半查找（例9-47），二维数组用行指针 ‹int (*A)[5]› 传给函数、再用指针参数 ‹*x=i› 带回两个结果（例9-48）。`,
      nodes: [
        { id: "S", go: "p1", col: 0, row: 0, kind: "map", label: "char s[] / char *s", sub: "走到 '\\0' 停" },
        { id: "R", go: "t1", col: 1, row: 0, kind: "func", label: "递归反向输出", sub: "例9-45" },
        { id: "C", go: "t2", col: 2, row: 0, kind: "func", label: "*s++==c 计数", sub: "例9-46" },
        { id: "B", go: "p2", col: 0, row: 1, kind: "func", label: "折半查找 bins", sub: "例9-47" },
        { id: "A", go: "p3", col: 1, row: 1, kind: "prop", label: "int (*A)[5] 和 int *x", sub: "例9-48 鞍点" },
        { id: "U", go: "p4", col: 2, row: 1, kind: "prop", label: "一句里多次改 p", sub: "例9-43 未定义" }
      ],
      edges: [
        { from: "S", to: "R", label: "下标版" },
        { from: "S", to: "C", label: "指针版" },
        { from: "B", to: "A", label: "数组作参数" }
      ],
      keys: [
        { q: R`例9-45 为什么先正向输出、后反向输出？`, a: R`递归调用前打印 s[no]，递归返回后再打印一次 s[no]；返回是从最后一个字符往回走（教材 p264）。` },
        { q: R`折半查找的前提是什么？`, a: R`数组已经排好序（教材 p265）。` },
        { q: R`‹printf("%d %d ",(*(++p))++,*p++);› 结果是多少？`, a: R`不确定：同一句里两次改 p，编译器不同结果不同（教材列出 VC++2010 和 VC++6.0 结果不一样，p264）。` }
      ]
    },

    points: [
      {
        group: "一、字符串和数组作函数参数",
        items: [
          {
            id: "p1", kind: "方法", name: "逐个走到 '\\0' 的两种写法", page: "教材 p264–265",
            body: R`字符串传给函数后，函数里有两种走法：==下标版== ‹if(s[no]) {… s[no] …; f(s,no+1);}›（例9-45 递归），==指针版== ‹while(*s) if(*s++==c) count++;›（例9-46）。指针版里 ‹*s++› 先取 *s 比较，再让 s 后移；==循环条件 ‹*s› 遇到 '\0' 为假就停==。`,
            notes: [R`例9-46 原书用 ‹fflush(stdin)› 清缓冲区，C 标准没规定它对输入流的效果（⚠️未核验：gcc/Linux 下不起作用），这里改成 ‹getchar();› 吃掉回车`],
            quiz: R`‹while(*s) if(*s++==c) count++;› 中 s 每轮一定后移吗？`
          },
          {
            id: "p2", kind: "方法", name: "折半查找", page: "教材 p265–266",
            body: R`前提：==数组已排序==。设 low=0、high=n-1，循环 ‹while(low<=high)›：‹mid=(low+high)/2›；x 比 a[mid] 大就 ‹low=mid+1›，小就 ‹high=mid-1›，相等就返回 mid；循环结束还没找到返回 -1。形参 ‹int a[]› 和 ‹int *a› 等价。`,
            notes: [],
            quiz: R`循环条件写成 ‹low<high› 会漏掉什么情况？`
          }
        ]
      },
      {
        group: "二、二维数组和指针参数",
        items: [
          {
            id: "p3", kind: "方法", name: "行指针作形参，指针参数带回结果", page: "教材 p266",
            body: R`例9-48 形参 ‹int (*A)[5]› 接收二维数组名，函数里照样写 ‹A[i][j]›；==要带回行号、列号两个结果==，就用指针参数 ‹int *x, int *y›，函数里 ‹*x=i; *y=max;›，主函数传 ‹&x, &y›；返回值 1/0 表示有没有鞍点。`,
            notes: [R`原书主函数调用写成了 ‹seachPoint›（少一个 r），和定义的 ‹searchPoint› 不一致，编译不过；网页卡片已改正`],
            quiz: R`为什么不直接 return 行号和列号？`
          },
          {
            id: "p4", kind: "结论", name: "一句里多次修改同一个变量", page: "教材 p263–264",
            body: R`例9-43 ‹printf("%d %d ",(*(++p))++,*p++);› 两个实参都改 p，C 没规定实参的求值顺序，==结果因编译器而异==：教材列出 VC++2010 和 Win-TC 是 3 1 4，VC++6.0 是 2 1 3；gcc 也输出 3 1 4，并警告 ‹operation on 'p' may be undefined›。!!考试和写程序都不要这样写!!。`,
            notes: [],
            quiz: R`这句程序的输出是 C 语言规定好的吗？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", kind: "读程序", level: "期末", output: "This is a C program..margorp C a si sihT", name: "递归正向再反向输出（例9-45）",
        signal: R`递归函数里，递归调用前后各有一个 ‹printf("%c",s[no])›`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
#include <string.h>
void reversedisplay(char s[], int no);
int main(void)
{
    int index = 0;
    char string[81];
    strcpy(string, "This is a C program.");
    reversedisplay(string, index);
    return 0;
}
void reversedisplay(char s[], int no)
{
    if (s[no])
    {
        printf("%c", s[no]);
        reversedisplay(s, no + 1);
        printf("%c", s[no]);
    }
}
~~~`,
          src: "教材 例9-45 p264–265"
        },
        idea: {
          key: R`调用前的 printf 按 no 从小到大执行，调用后的 printf 等内层全部返回才执行，顺序从大到小。`,
          how: [R`往里走：依次打印 T h i s … .`, R`到 s[no]=='\0' 时 if 不成立，开始返回`, R`往外退：依次打印 . m a r g o r p … T`],
          refs: [{ src: "教材 p264", text: R`其结果在屏幕上应输出“This is a C program..margorp C a si sihT”` }]
        },
        trace: {
          cols: ["层", "no", "s[no]", "进入时打印", "返回时打印"],
          rows: [["1", "0", "T", "T", "T（最后）"], ["2", "1", "h", "h", "h"], ["…", "…", "…", "…", "…"], ["20", "19", ".", ".", ".（最先）"], ["21", "20", "'\\0'", "不打印", "不打印"]]
        },
        first: R`中间是两个句点挨着`,
        steps: [R`输出 ‹This is a C program..margorp C a si sihT›（gcc 实测）`],
        pitfall: R`以为只输出反向串，漏了递归前那个 printf`,
        practice: "教材 例9-45（p264）；对照第7章递归"
      },
      {
        id: "t2", kind: "读程序", level: "期末", input: "programming\ng\n", output: "Input string: Input character: n=2\n", name: "字符指针遍历计数（例9-46）",
        signal: R`‹while(*s) if(*s++==c) count++;›`,
        example: {
          q: R`输入 ‹programming› 回车，再输入 ‹g› 回车，写出输出（原书 ‹fflush(stdin)› 改成了 ‹getchar()›）：
~~~c
#include <stdio.h>
int chrn(char *s, char c);
int main(void)
{
    char str[40], ch; int n;
    printf("Input string: ");
    scanf("%s", str);
    getchar();
    printf("Input character: ");
    ch = getchar();
    n = chrn(str, ch);
    printf("n=%d\n", n);
    return 0;
}
int chrn(char *s, char c)
{
    int count = 0;
    while (*s)
        if (*s++ == c) count++;
    return (count);
}
~~~`,
          src: "教材 例9-46 p265"
        },
        idea: {
          key: R`‹*s++› 先取当前字符比较，比完 s 后移；遇到 '\0' 结束。`,
          how: [R`programming 里 g 出现在第 4、11 个字符`, R`count=2`],
          refs: [{ src: "教材 p265", text: R`while(*s) /* 当遇到'\0'字符时结束循环 */ if(*s++==c)count++;` }]
        },
        first: R`中间那个 ‹getchar();› 吃掉第一行的回车，否则 ch 读到的是 '\n'`,
        steps: [R`屏幕上看到的程序输出是 ‹Input string: Input character: n=2›（gcc 实测；键盘输入不算程序输出）`],
        pitfall: R`去掉 ‹getchar();›：ch 读到换行符，n=0`,
        practice: "教材 例9-46（p265）"
      },
      {
        id: "t3", kind: "填空", level: "期末", input: "23\n", output: "5, 23", name: "折半查找（例9-47）",
        signal: R`升序数组、‹low›、‹high›、‹mid›，找到返回下标，找不到返回 -1`,
        example: {
          q: R`补全 bins（数组已升序）：
~~~c
#include <stdio.h>
#define N 10
int bins(int a[], int n, int x);
int main(void)
{
    int a[N] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91}, x, pos;
    scanf("%d", &x);
    pos = bins(a, N, x);
    if (pos != -1)
        printf("%d, %d", pos, x);
    else
        printf("Not found");
    return 0;
}
int bins(int a[], int n, int x)
{
    int low, high, mid;
    low = 0;
    high = 【1】;
    while (【2】)
    {
        mid = (low + high) / 2;
        if (x > a[mid]) 【3】;
        else if (x < a[mid]) 【4】;
        else return (mid);
    }
    return (-1);
}
~~~`,
          src: "教材 例9-47 p265–266（原书数组初值没印出，这里补了 10 个数）"
        },
        idea: {
          key: R`每次和中点比，把区间缩到一半；mid 已经比过，所以新端点是 mid±1。`,
          how: [R`【1】最后一个下标 n-1`, R`【2】区间非空 low<=high`, R`【3】x 在右半：low=mid+1`, R`【4】x 在左半：high=mid-1`],
          refs: [{ src: "教材 p266", text: R`while(low<=high) { mid=(low+high)/2; if(x>a[mid]) low=mid+1; else if(x<a[mid]) high=mid-1; else return(mid); } return(-1);` }]
        },
        trace: {
          cols: ["轮", "low", "high", "mid", "a[mid]", "比较"],
          rows: [["1", "0", "9", "4", "16", "23>16，low=5"], ["2", "5", "9", "7", "56", "23<56，high=6"], ["3", "5", "6", "5", "23", "相等，返回 5"]]
        },
        blanks: [{ a: "n - 1", why: "下标从 0 到 n-1" }, { a: "low <= high", why: "写成 < 会漏掉只剩一个元素的情况" }, { a: "low = mid + 1", why: "a[mid] 已比过" }, { a: "high = mid - 1", why: "a[mid] 已比过" }],
        first: R`先写 ‹high=n-1›`,
        steps: [R`输入 23 输出 ‹5, 23›；输入 7 输出 ‹Not found›（gcc 实测）`],
        pitfall: R`写成 ‹low=mid›：区间可能缩不动，死循环`,
        practice: "教材 例9-47（p265–266）"
      },
      {
        id: "t4", kind: "读程序", level: "拔高", output: "(1,5)\n", name: "找鞍点（例9-48）",
        signal: R`形参 ‹int (*A)[5]›、‹int *x, int *y›，先找行最大，再判断是不是列最小`,
        example: {
          q: R`矩阵改成程序里给定（原书从键盘读 5×5），写出输出：
~~~c
#include <stdio.h>
int searchPoint(int *x, int *y, int (*A)[5], int m, int n)
{
    int max, i, j, k, flag;
    for (i = 0; i < m; i++)
    {
        max = 0; flag = 1;
        for (j = 1; j < n; j++)
            if (A[i][j] > A[i][max]) max = j;
        for (k = 0; k < n; k++)
            if (A[i][max] == A[i][k] && max != k) { flag = 0; break; }
        if (flag == 1)
            for (k = 0; k < m; k++)
                if (A[k][max] <= A[i][max] && k != i) { flag = 0; break; }
        if (flag == 1) { *x = i; *y = max; return 1; }
    }
    return 0;
}
int main(void)
{
    int A[3][5] = {{1, 2, 3, 4, 5}, {2, 4, 6, 8, 10}, {3, 6, 9, 12, 15}};
    int x, y;
    if (searchPoint(&x, &y, A, 3, 5))
        printf("(%d,%d)\n", x + 1, y + 1);
    else
        printf("none\n");
    return 0;
}
~~~`,
          src: "教材 例9-48 p266（改编）"
        },
        idea: {
          key: R`鞍点：行中最大、列中最小。逐行找最大值的列号 max，再看这一列别的行有没有更小或相等的。`,
          how: [R`第 0 行最大是 A[0][4]=5，没有重复`, R`第 4 列是 5、10、15，5 最小`, R`*x=0、*y=4，输出时各加 1`],
          refs: [{ src: "教材 p266", text: R`先找出某行的唯一最大元素，然后将该元素在同列中比较，如果是同列中最小，那么该元素就是矩阵的鞍点` }]
        },
        first: R`第 0 行就找到了`,
        steps: [R`输出 ‹(1,5)›（gcc 实测）`],
        pitfall: R`忘了输出时 x+1、y+1，写成 (0,4)`,
        practice: "教材 例9-48（p266）"
      },
      {
        id: "t5", kind: "辨析", level: "拔高", nocheck: "判断题", name: "printf 实参求值顺序（例9-43）",
        signal: R`同一个 printf（或同一个表达式）里对同一个变量有两次 ‹++›、‹--› 或赋值`,
        example: { q: R`判断下列说法是否正确。
~~~c
int a[5] = {1, 2, 3, 4, 5}; int *p = a;
printf("%d %d ", (*(++p))++, *p++);
printf("%d\n", a[2]);
~~~`, src: "教材 例9-43 p263–264；参阅 4.6 节" },
        idea: {
          key: R`C 没有规定函数实参的求值顺序；一句里两次修改 p 属于未定义行为。`,
          how: [R`教材：VC++2010 输出 3 1 4，VC++6.0 输出 2 1 3`, R`gcc 输出 3 1 4，并给出 -Wsequence-point 警告`],
          refs: [{ src: "教材 p264", text: R`VC++2010 3 1 4 ; VC++6.0 2 1 3; Win-TC 3 1 4` }]
        },
        choices: [
          { s: R`这段程序在所有编译器上都输出 ‹3 1 4›`, ok: false, why: R`VC++6.0 输出 ‹2 1 3›` },
          { s: R`printf 的实参一定从左往右求值`, ok: false, why: R`C 标准没规定顺序` },
          { s: R`要得到确定的结果，应把对 p 的修改拆成几条语句`, ok: true, why: R`每条语句只改一次 p，结果就确定` }
        ],
        first: R`看到一句里两次改同一个变量就警惕`,
        steps: [R`正确：第 3 项`],
        pitfall: R`拿某一个编译器的结果当标准答案`,
        practice: "教材 例9-43（p263）"
      }
    ],

    pitfalls: [
      { wrong: R`例9-45 只写出反向串 ‹.margorp C a si sihT›`, why: R`漏看递归调用前的那个 printf`, right: R`调用前打印一遍（正向），返回后再打印一遍（反向）`, test: R`把第一个 printf 删掉，输出是什么？`, ans: R`只有反向串 ‹.margorp C a si sihT›`, link: "题型 递归正向再反向输出" },
      { wrong: R`折半查找写 ‹while(low<high)›`, why: R`只剩一个元素（low==high）时不再比较，可能漏找`, right: R`‹while(low<=high)›`, test: R`在 {5} 里找 5，用 ‹low<high› 结果是什么？`, ans: R`返回 -1，没找到`, link: "知识点 折半查找" },
      { wrong: R`连续两次输入之间不处理回车`, why: R`‹scanf("%s",…)› 把回车留在缓冲区，下一个 getchar 读到 '\n'`, right: R`中间加 ‹getchar();› 吃掉回车`, test: R`例9-46 去掉中间的 ‹getchar();› 输出几？`, ans: R`n=0`, link: "题型 字符指针遍历计数" }
    ]
  });
})();
