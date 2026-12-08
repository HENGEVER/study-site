/*
类型: 题型
标题: C语言 第8章 第6节 函数的嵌套调用 —— 知识点和题型卡
科目: C语言
写入者: C语言科目项目
创建日期: 2026-12-07
状态: 完成

页码一律是印刷页。程序都用 gcc -std=c17 实测。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "8.6",
    chapter: 8,
    title: "嵌套调用",
    pages: "教材 p191–192",
    sources: ["老师 PPT 第08章 p37–41（PPT 8.5 节）", "教材 8.6 p191–192（例8-5，图8-2）", "教材 8.13 例8-22 p209", "辅导 习题解答 第8章 选择题33 p130"],
    updated: "2026-12-07",
    exam: "选择题考「函数不能嵌套定义、可以嵌套调用」（辅导 选择18）；读程序考函数调用作实参的嵌套求值（辅导 选择33 ‹f(f(a,a*a),f(a+a,a/3))›）。嵌套调用本身很少单独出大题，但程序填空、编程里一个函数调另一个（判断素数函数被求和函数调用）很常见。",
    teacher: {
      ppt: "PPT 第 37–41 页（PPT 的 8.5 节）",
      items: [
        { t: R`^^Ｃ语言中不允许作嵌套的函数定义^^，各函数平行；但允许在一个函数的定义中调用另一个函数，这就是^^函数的嵌套调用^^`, p: "PPT p37", go: "p1" },
        { t: R`^^图表示了两层嵌套的情形^^：b 执行完返回 a 的断点^^（即调用点）^^继续执行`, p: "PPT p39", go: "p2" },
        { t: R`例8-5（PPT 编号例8-4）红框：^^fun2 函数声明^^、^^fun2 函数调用^^、^^fun2 函数定义^^`, p: "PPT p40", go: "t1" },
        { t: R`说明：fun1 和 fun2 均为^^长整型^^，都在主函数之前定义，不必在 main 里声明`, p: "PPT p41", go: "t1" }
      ]
    },

    framework: {
      main: R`函数不能套着定义，但可以套着调用：main 调 a，a 里又调 b。执行时一层层进去，最里层的函数先执行完，带着返回值回到上一层的调用点（断点）接着往下做。推结果时从最里面的调用算起。`,
      nodes: [
        { id: "M", go: "p2", col: 0, row: 0, kind: "map", label: "main", sub: "调用 a" },
        { id: "A", go: "p2", col: 1, row: 0, kind: "func", label: "a 函数", sub: "调用 b" },
        { id: "B", go: "p2", col: 2, row: 0, kind: "func", label: "b 函数", sub: "执行完先返回" },
        { id: "N", go: "p1", col: 1, row: 1, kind: "prop", label: "不能嵌套定义", sub: "函数都平行" }
      ],
      edges: [
        { from: "M", to: "A", label: "进入" },
        { from: "A", to: "B", label: "进入" },
        { from: "B", to: "A", label: "返回断点" },
        { from: "A", to: "N", label: "规则" }
      ],
      keys: [
        { q: R`例8-5 里 fun1 调用 fun2，为什么 fun1 里要写 ‹long fun2(int);›？`, a: R`fun2 定义在 fun1 后面，fun1 调用前要先声明（教材 p191）。` },
        { q: R`‹max2num(max2num(a,b), max2num(c,d))› 先算哪个？`, a: R`先算里面两个实参调用，得到两个较大数，再调用外层 max2num（教材 p209 例8-22）。` }
      ]
    },

    points: [
      {
        group: "一、嵌套调用",
        items: [
          {
            id: "p1", th: "PPT p37", kind: "规则", name: "不能嵌套定义，可以嵌套调用", page: "教材 p191",
            body: R`^^Ｃ语言中不允许作嵌套的函数定义^^，各函数平行，没有“上一级、下一级”函数；但允许在一个函数的定义中==调用==另一个函数，即在被调函数中又调用其他函数，这就是^^函数的嵌套调用^^。`,
            notes: [],
            quiz: R`下面哪句对：“函数可以嵌套定义”还是“函数可以嵌套调用”？`
          },
          {
            id: "p2", th: "PPT p39", kind: "过程", name: "嵌套调用的执行过程", page: "教材 p191",
            body: R`图8-2 ^^两层嵌套^^：执行 main 中调用 a 的语句时转去执行 a；a 中调用 b 时又转去执行 b；b 执行完返回 a 的==断点（调用点）==继续执行；a 执行完返回 main 的断点继续执行。==先进后出==：最后调用的最先返回。`,
            notes: [R`函数调用作实参时也是嵌套：‹f(f(2,4), f(4,0))› 先算两个内层调用，再调用外层`],
            quiz: R`main→a→b，三个函数谁最先执行完？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", th: "PPT p40–41", level: "期末", kind: "读程序", output: "s=362904\n", name: "平方的阶乘之和（例8-5）",
        signal: R`一个函数算一部分（平方），再调用另一个函数算另一部分（阶乘），main 循环累加`,
        example: {
          q: R`计算 ‹s = (2²)! + (3²)!›，写出输出：
~~~c
#include <stdio.h>
long fun1(int p)
{
    int k;
    long r;
    long fun2(int);
    k = p * p;
    r = fun2(k);
    return r;
}
long fun2(int q)
{
    long c = 1;
    int i;
    for (i = 1; i <= q; i++) c = c * i;
    return c;
}
int main(void)
{
    int i;
    long s = 0;
    for (i = 2; i <= 3; i++) s = s + fun1(i);
    printf("s=%ld\n", s);
    return 0;
}
~~~`,
          src: "教材 例8-5 p191–192"
        },
        idea: {
          key: R`main → fun1 求平方 → fun2 求阶乘，结果一层层带回。`,
          how: [R`i=2：fun1(2)，k=4，fun2(4)=24，返回 24`, R`i=3：fun1(3)，k=9，fun2(9)=362880`, R`s=24+362880=362904`],
          refs: [{ src: "教材 p192", text: R`在 fun1 中又发生对函数 fun2 的调用，这时是把 i² 的值作为实参去调用 fun2，在 fun2 中完成求 i²！的计算。fun2 执行完毕把 c 值返回给 fun1，再由 fun1 返回主函数实现累加` }]
        },
        first: R`i=2 时 fun1 算出 k=4`,
        trace: { cols: ["i", "fun1 的 k", "fun2 返回", "s"], rows: [["2", "4", "24", "24"], ["3", "9", "362880", "362904"]] },
        steps: [R`输出 ‹s=362904›（gcc 实测）`],
        pitfall: R`以为 2²!+3²! 是 (2+3)² 的阶乘，或者用 int 存 9! 担心溢出（9!=362880 在 int 范围内，但教材用 long 更稳）`,
        practice: "教材 例8-5（p191–192）"
      },
      {
        id: "t2", level: "期末", kind: "读程序", input: "3,8,1,6\n", output: "max=8\nmin=1\n", name: "函数调用作实参求 4 个数的最值（例8-22）",
        signal: R`‹max2(max2(a,b), max2(c,d))› 这种一个调用套在另一个调用的括号里`,
        example: {
          q: R`输入 ‹3,8,1,6›，写出输出：
~~~c
#include <stdio.h>
int max2num(int x, int y) { return (x > y) ? x : y; }
int min2num(int x, int y) { return (x < y) ? x : y; }
int main(void)
{
    int a, b, c, d, max, min;
    scanf("%d,%d,%d,%d", &a, &b, &c, &d);
    max = max2num(max2num(a, b), max2num(c, d));
    printf("max=%d\n", max);
    min = min2num(min2num(a, b), min2num(c, d));
    printf("min=%d\n", min);
    return 0;
}
~~~`,
          src: "教材 例8-22 p209（scanf 格式简化）"
        },
        idea: {
          key: R`先算内层两个调用，结果作为外层调用的实参。`,
          how: [R`max2num(3,8)=8，max2num(1,6)=6，max2num(8,6)=8`, R`min2num(3,8)=3，min2num(1,6)=1，min2num(3,1)=1`],
          refs: [{ src: "教材 p209", text: R`编写两个求两个数间最大数与最小数的函数，并嵌套调用函数来实现本题目` }]
        },
        first: R`内层：max2num(3,8)=8`,
        steps: [R`输出 ‹max=8›、‹min=1›（gcc 实测）`],
        pitfall: R`scanf 格式里写了逗号，输入时却用空格分隔，后面三个数读不进去`,
        practice: "教材 例8-22（p209）；教材 第8章 编程题1（p224）"
      },
      {
        id: "t3", level: "期末", kind: "读程序", output: "0\n", name: "调用作实参的嵌套求值（辅导 选择33）",
        signal: R`‹f(f(…), f(…))›，实参里有整除、自乘`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
int f(int x, int y) { return x * y; }
int main(void)
{
    int a = 2;
    a = f(f(a, a * a), f(a + a, a / 3));
    printf("%d\n", a);
    return 0;
}
~~~`,
          src: "辅导 习题解答 第8章 选择题33 p130"
        },
        idea: {
          key: R`先算两个内层调用的实参：‹a*a=4›，‹a+a=4›，‹a/3=0›（整除）。`,
          how: [R`f(2,4)=8`, R`f(4,0)=0`, R`f(8,0)=0`],
          refs: [{ src: "教材 p189", text: R`函数实参——函数作为另一个函数调用的实际参数出现。这种情况是把该函数的返回值作为实参进行传送` }]
        },
        first: R`‹a/3› 整除得 0`,
        steps: [R`输出 ‹0›（gcc 实测；辅导答案 A）`],
        pitfall: R`把 2/3 当成 0.67，或者以为内层先把 a 改了`,
        practice: "辅导 习题解答 第8章 选择题33（p130）"
      }
    ],

    pitfalls: [
      { wrong: R`在 fun1 的函数体里写 fun2 的定义`, why: R`函数不能嵌套定义`, right: R`fun2 写在 fun1 外面，fun1 里只调用（定义在后就先声明）`, test: R`fun2 定义在 fun1 后面，fun1 要调用它，需要做什么？`, ans: R`在 fun1 前或 fun1 里声明 fun2`, link: "知识点 不能嵌套定义，可以嵌套调用" }
    ]
  });
})();
