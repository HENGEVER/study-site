/*
类型: 题型
标题: C语言 第8章 第1节 本章引例 —— 知识点和题型卡
科目: C语言
写入者: C语言科目项目
创建日期: 2026-12-07
状态: 完成

页码一律是印刷页。程序都用 gcc -std=c17 实测。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "8.1",
    chapter: 8,
    title: "本章引例",
    pages: "教材 p182–184",
    sources: ["老师 PPT 第08章 p1–2（本章开头）", "教材 8.1 p182–184（例8-1）"],
    updated: "2026-12-07",
    exam: "引例本身不考，但它拆出来的几个小函数是期末常客：求倒序数 ‹j=j*10+m%10›（数位分解，2020 程序填空、2022 程序填空都用到）、判断素数的函数（QXZ 填空「大于 m 的最小素数」、2020 填空完数和素数）。",
    teacher: {
      ppt: "PPT 第 1–2 页（本章开头）",
      items: [
        { t: R`^^函数是C源程序的基本单位^^，通过对函数的调用实现特定的功能`, p: "PPT p1", go: "p1" },
        { t: R`C 语言中的函数相当于其他高级语言的^^子程序^^`, p: "PPT p1", go: "p1" }
      ]
    },

    framework: {
      main: R`把一个大任务拆成几个只做一件事的小函数：reverse 求倒序数，ishuiwen 判回文，isprime 判素数，findhuiwen_prime 把区间里同时满足两者的数放进数组，main 只负责输入、调用、输出。本章学的就是这些函数怎么定义、怎么传参数、怎么返回结果。`,
      nodes: [
        { id: "M", go: "p1", col: 0, row: 0, kind: "map", label: "main", sub: "输入区间、调用、输出" },
        { id: "F", go: "p2", col: 1, row: 0, kind: "func", label: "findhuiwen_prime", sub: "结果放进数组 b[]" },
        { id: "H", go: "t2", col: 2, row: 0, kind: "func", label: "ishuiwen", sub: "调用 reverse" },
        { id: "P", go: "t1", col: 2, row: 1, kind: "func", label: "isprime", sub: "能整除就返回 0" },
        { id: "O", go: "t1", col: 0, row: 1, kind: "func", label: "outputwprime", sub: "每 5 个一行" }
      ],
      edges: [
        { from: "M", to: "F", label: "调用" },
        { from: "F", to: "H", label: "调用" },
        { from: "F", to: "P", label: "调用" },
        { from: "M", to: "O", label: "调用" }
      ],
      keys: [
        { q: R`为什么 findhuiwen_prime 能把找到的多个数“带回” main？`, a: R`形参是数组 ‹long b[]›，实参传的是数组名（首地址），函数往 b 里写就是往 main 的数组 a 里写；返回值只带回个数 k（教材 p182，详见 8.8）。` },
        { q: R`outputwprime 定义在 main 后面，main 里为什么要写 ‹void outputwprime(long b[],int n);›？`, a: R`这是函数声明：被调函数定义在主调函数之后，要先声明才能调用（教材 p182 注释，详见 8.5）。` }
      ]
    },

    points: [
      {
        group: "一、为什么要用函数",
        items: [
          {
            id: "p1", th: "PPT p1", kind: "定义", name: "函数是 C 程序的基本单位", page: "教材 p182",
            body: R`C 源程序由函数组成，==至少有一个主函数 main==，实用程序往往由多个函数组成。^^函数是C源程序的基本单位^^，相当于其他语言的^^子程序^^。把重复用、能独立的功能写成函数，main 就只剩“输入—调用—输出”几行，这就是==模块化==的思想。`,
            notes: [R`本章重难点：函数参数和函数值、调用流程、嵌套调用、递归调用和回溯、数组作参数、变量的存储类别和作用域（教材 p182）`],
            quiz: R`例8-1 一共自定义了几个函数？各干什么？`
          },
          {
            id: "p2", kind: "方法", name: "用返回值和数组参数带回结果", page: "教材 p182–183",
            body: R`一个函数==只能 return 一个值==。例8-1 要带回“一串回文素数 + 个数”，做法是：个数用 ‹return k;› 带回，具体的数写进==数组形参== ‹b[]›（数组名传的是首地址，函数里写 b 就是写 main 里的 a）。判断类函数约定“是返回 1，不是返回 0”，调用处直接写在 if 条件里：‹if(ishuiwen(i) && isprime(i))›。`,
            notes: [],
            quiz: R`isprime 为什么在 for 循环里 ‹return 0;›，循环外 ‹return 1;›？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", level: "期末", kind: "读程序", input: "2-200\n", output: "10:\n     2      3      5      7     11 \n   101    131    151    181    191 \n", name: "找区间内的回文素数（例8-1）",
        signal: R`程序由几个判断函数组成，main 里在循环中 ‹if(f1(i) && f2(i))› 调用，把满足条件的数存进数组`,
        example: {
          q: R`输入 ‹2-200›，写出程序的输出（原例的提示文字已删去）：
~~~c
#include <stdio.h>
#define N 100
long reverse(long i)
{
    long m, j = 0;
    m = i;
    while (m)
    {
        j = j * 10 + m % 10;
        m = m / 10;
    }
    return j;
}
long ishuiwen(long n)
{
    long m;
    m = reverse(n);
    if (m == n) return 1;
    else return 0;
}
long isprime(long m)
{
    long i;
    for (i = 2; i < m; i++)
        if (m % i == 0) return 0;
    return 1;
}
int findhuiwen_prime(int ib, int ie, long b[])
{
    int i, k = 0;
    for (i = ib; i <= ie; i++)
        if (ishuiwen(i) && isprime(i))
            if (k < N) b[k++] = i;
    return k;
}
int main(void)
{
    int ibegin, iend, num, i;
    long a[N] = {0};
    void outputwprime(long b[], int n);
    scanf("%d-%d", &ibegin, &iend);
    num = findhuiwen_prime(ibegin, iend, a);
    printf("%d:\n", num);
    outputwprime(a, num);
    return 0;
}
void outputwprime(long b[], int n)
{
    int i;
    for (i = 0; i < n; i++)
    {
        printf("%6ld ", b[i]);
        if ((i + 1) % 5 == 0) printf("\n");
    }
}
~~~`,
          src: "教材 例8-1 p182–183（删去提示文字和超过 N 个的处理）"
        },
        idea: {
          key: R`一个数既要倒过来不变，又要只有 1 和自身两个因子。2～200 里先列回文数，再挑素数。`,
          how: [R`一位数 2～9 都是回文：素数 2、3、5、7`, R`两位回文 11、22、…、99：只有 11 是素数`, R`三位回文 101～191（首末都是 1）：101、111、121、131、141、151、161、171、181、191 中素数是 101、131、151、181、191`, R`共 10 个，每 5 个一行，‹%6ld› 右对齐占 6 位再加一个空格`],
          refs: [{ src: "教材 p182", text: R`本例先编写判断素数、判断回文数等的自定义函数，然后在findhuiwen_prime()函数里循环有序地对各个数调用判断函数判断，是回文素数的放置在数组中，再通过数组参数返回到主函数` }]
        },
        first: R`先找一位数：2、3、5、7 都是回文素数`,
        trace: { cols: ["区段", "回文数", "其中素数"], rows: [["2～9", "2～9", "2 3 5 7"], ["10～99", "11 22 … 99", "11"], ["100～200", "101 111 … 191", "101 131 151 181 191"]] },
        steps: [R`num=10，第一行输出 ‹10:›，后两行各 5 个（gcc 实测）`],
        pitfall: R`把 111、121 当素数（111=3×37，121=11×11）；或者忘了 ‹(i+1)%5==0› 是第 5、10 个后换行`,
        practice: "教材 例8-1（p182–183）"
      },
      {
        id: "t2", level: "期末", kind: "填空", output: "4321 1\n", name: "求一个数的倒序数（例8-1 的 reverse）",
        signal: R`要把整数倒过来、判断回文数、求各位数字之和：每次 ‹%10› 取个位、‹/10› 去掉个位`,
        example: {
          q: R`补全函数，使程序输出 ‹4321 1›：
~~~c
#include <stdio.h>
long reverse(long i)
{
    long m = i, j = 0;
    while (m)
    {
        j = 【1】;
        m = 【2】;
    }
    return j;
}
int main(void)
{
    printf("%ld %d\n", reverse(1234), reverse(12321) == 12321);
    return 0;
}
~~~`,
          src: "教材 例8-1 p182 reverse 函数"
        },
        idea: {
          key: R`取出的个位要放到 j 的末尾，所以先把 j 左移一位（乘 10）再加上个位。`,
          how: [R`m=1234：j=0*10+4=4，m=123`, R`j=4*10+3=43，m=12；j=432，m=1；j=4321，m=0 结束`],
          refs: [{ src: "教材 p182", text: R`j = j * 10 + m % 10; // 将余数放置到已有 j 的个位` }]
        },
        first: R`第一轮：个位是 ‹m%10›，j 变成 4`,
        blanks: [{ a: "j * 10 + m % 10", why: R`把 m 的个位接到 j 末尾` }, { a: "m / 10", why: R`去掉 m 的个位，m 为 0 时循环结束` }],
        steps: [R`12321 倒过来还是 12321，所以第二个输出 1（是回文数）`],
        pitfall: R`写成 ‹j=j+m%10*10›，或者先 ‹m=m/10› 再取个位，丢掉了原来的个位`,
        practice: "教材 第8章 编程题10（逆序函数判回文数，p224）"
      }
    ],

    pitfalls: [
      { wrong: R`以为函数可以用 return 一次带回好几个结果`, why: R`每次调用只执行一个 return，只能带回一个值`, right: R`多个结果：一个用返回值，其余写进数组形参（本章）或用指针形参（第 9 章）`, test: R`例8-1 里“回文素数的个数”和“每个回文素数”分别怎么带回 main？`, ans: R`个数用 return k；每个数写进数组形参 b[]，也就是 main 的 a[]`, link: "知识点 用返回值和数组参数带回结果" }
    ]
  });
})();
