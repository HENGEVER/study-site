/*
类型: 题型
标题: C语言 第8章 第3节 函数定义的一般形式 —— 知识点和题型卡
科目: C语言
写入者: C语言科目项目
创建日期: 2026-12-07
状态: 完成

页码一律是印刷页。程序都用 gcc -std=c17 实测。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "8.3",
    chapter: 8,
    title: "函数定义的一般形式",
    pages: "教材 p185–186",
    sources: ["老师 PPT 第08章 p11–20（PPT 8.2 节）", "教材 8.3 p185–186（例8-2）", "辅导 习题解答 第8章 选择题10、29 p126–128"],
    updated: "2026-12-07",
    exam: "选择题考「下列函数定义正确/不正确的是」（辅导 选择10、29，教材习题选择10）：形参每个都要写类型、函数头后面不能加分号、形参不能在函数体里重复定义。编程题和程序填空要求自己写函数头，‹int f(int a, b)› 这种写法直接扣分。",
    teacher: {
      ppt: "PPT 第 11–20 页（PPT 的 8.2 节）",
      items: [
        { t: R`无参函数：类型标识符 函数名()；^^函数名是由用户定义的标识符，函数名后有一个空括号，其中无参数，但括号不可少^^`, p: "PPT p11", go: "p1" },
        { t: R`红框：^^函数头^^ = 类型标识符 + 函数名(形参表)；^^函数体^^ = { 声明部分 语句 }`, p: "PPT p11", go: "p1" },
        { t: R`^^{ }中的内容称为函数体^^，声明部分放在函数体的开始`, p: "PPT p12", go: "p1" },
        { t: R`有参函数多了^^形式参数表列^^；^^注意：相同类型不可省略。^^`, p: "PPT p13", go: "p2" },
        { t: R`^^返回值函数中至少应有一个return语句^^`, p: "PPT p15", go: "p3" },
        { t: R`形参在未调用时不占内存；^^在发生函数调用时，函数max的形参被临时分配内存单元。^^（图：实参 2、3 复制给形参）`, p: "PPT p18–19", go: "t1" },
        { t: R`^^可以看出函数声明与函数定义中的函数头部分相同，但是末尾要加分号。^^`, p: "PPT p20", go: "p4" }
      ]
    },

    framework: {
      main: R`函数定义 = 函数头 + 函数体。函数头写“返回值类型 函数名(形参表)”，每个形参都要单独写类型；函数体在花括号里，先声明后语句，有返回值就至少要有一个 return。定义可以放在 main 前面，也可以放后面，放后面就要先声明。`,
      nodes: [
        { id: "H", go: "p1", col: 0, row: 0, kind: "map", label: "函数头", sub: "类型 名字(形参表)" },
        { id: "P", go: "p2", col: 1, row: 0, kind: "prop", label: "形参表", sub: "每个都写类型" },
        { id: "B", go: "p1", col: 0, row: 1, kind: "map", label: "函数体 { }", sub: "声明部分 + 语句" },
        { id: "R", go: "p3", col: 1, row: 1, kind: "func", label: "return", sub: "有返回值至少一个" },
        { id: "W", go: "p4", col: 2, row: 1, kind: "prop", label: "放在哪", sub: "后定义要先声明" }
      ],
      edges: [
        { from: "H", to: "P", label: "括号里" },
        { from: "H", to: "B", label: "紧接着，不加分号" },
        { from: "B", to: "R", label: "交回结果" },
        { from: "H", to: "W", label: "位置" }
      ],
      keys: [
        { q: R`‹int max(int a, b)› 错在哪？`, a: R`形参 b 没写类型，每个形参都要独立说明类型：‹int max(int a, int b)›（教材 p186 例8-2 注释）。` },
        { q: R`‹double fun(int x, int y);{ … }› 为什么不对？`, a: R`函数头和函数体之间不能有分号；带分号的是函数声明（教材 p219 小结「特别注意」(1)；辅导 选择29 选项 C）。` }
      ]
    },

    points: [
      {
        group: "一、函数定义的写法",
        items: [
          {
            id: "p1", th: "PPT p11–12", kind: "格式", name: "无参函数的定义", page: "教材 p185",
            body: R`形式：‹类型标识符 函数名() { 声明部分 语句 }›。类型标识符和函数名合称^^函数头^^，类型就是==返回值的类型==；^^函数名后有一个空括号，其中无参数，但括号不可少^^。^^{ }中的内容称为函数体^^，声明部分要放在第一个可执行语句前面。不需要返回值时类型写 ‹void›，如 ‹void Hello() { printf("Hello,world\n"); }›。`,
            notes: [],
            quiz: R`函数头由哪两部分组成？函数的类型指的是什么？`
          },
          {
            id: "p2", th: "PPT p13", kind: "格式", name: "有参函数的定义", page: "教材 p185–186",
            body: R`形式：‹类型标识符 函数名(形式参数表列) { … }›。形参是变量，各参数用逗号隔开，==每个形参都要写类型==：^^相同类型不可省略^^，‹int max(int a, int b)› 对，‹int max(int a, b)› 错。形参的值由主调函数在调用时传来。`,
            notes: [R`形参只能是变量（不能是常量或表达式），实参才可以是常量、变量、表达式（教材 p219 小结「特别注意」(2)）`],
            quiz: R`写出求两个 double 之和、返回 double 的函数头。`
          },
          {
            id: "p3", th: "PPT p15", kind: "规则", name: "有返回值的函数至少一个 return", page: "教材 p186",
            body: R`max 函数体里的 ‹return a;› 把 a 的值作为函数值交回主调函数。^^返回值函数中至少应有一个return语句^^；函数头和函数体之间==不能有分号==（加了分号就成了声明）。`,
            notes: [R`‹int max(){ int x=1,y=2,z; z=x>y?x:y; }› 没有 return，语法上仍算正确定义（返回值不确定），所以辅导 选择10 不正确的是 C 而不是 A`],
            quiz: R`函数头末尾加分号后面再跟 { }，会怎样？`
          },
          {
            id: "p4", th: "PPT p20", kind: "规则", name: "定义的位置和声明", page: "教材 p186",
            body: R`函数定义可以放在==任意位置==：main 前面或后面都行。放在 main 后面时，main 里调用前要先写==声明==；^^函数声明与函数定义中的函数头部分相同，但是末尾要加分号^^，如 ‹int max(int a, int b);›。定义在调用之前，声明可以省略（例8-2）。`,
            notes: [],
            quiz: R`函数定义和函数声明，哪个有函数体？哪个末尾有分号？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", th: "PPT p18–20", level: "期末", kind: "编程", input: "3 8\n", output: "maximum=8\n", name: "写一个求两数最大值的函数（例8-2）",
        signal: R`要求“用函数实现”某个小功能：先写函数头（返回类型、名字、带类型的形参），函数里 return 结果，main 输入、调用、输出`,
        example: { q: R`编写函数 max 求两个整数中的大数，main 输入两个整数，调用 max 输出最大数（输入 ‹3 8› 输出 ‹maximum=8›）。`, src: "教材 例8-2 p186" },
        idea: {
          key: R`函数只管“算”，输入输出留在 main；调用写成 ‹z=max(x,y);›，实参 x、y 的值传给形参 a、b。`,
          how: [R`函数头：‹int max(int a, int b)›`, R`函数体：比较后 return 较大的`, R`main：scanf 两个数，调用，printf`],
          refs: [{ src: "教材 p186", text: R`程序第 10 行为调用 max 函数，并把 x、y 中的值传送给 max 的形参 a、b。max 函数执行的结果 (a 或 b) 将返回给变量 z` }]
        },
        first: R`先写函数头 ‹int max(int a, int b)›，两个形参都要写 int`,
        steps: [R`答案：
~~~c
#include <stdio.h>
int max(int a, int b)
{
    if (a > b) return a;
    else return b;
}
int main(void)
{
    int x, y, z;
    scanf("%d%d", &x, &y);
    z = max(x, y);
    printf("maximum=%d\n", z);
    return 0;
}
~~~`],
        score: [R`函数头返回类型、形参类型齐全`, R`每条路径都有 return`, R`main 里调用并用上返回值`],
        pitfall: R`写成 ‹int max(int a, b)›；在函数里又 scanf 一遍；或者在 max 里 printf 后不 return`,
        practice: "教材 例8-2（p186）；教材 第8章 编程题1（三个数的最大最小值，p224）"
      },
      {
        id: "t2", level: "期末", kind: "辨析", nocheck: "判断题", name: "下列函数定义正确吗",
        signal: R`四个选项都是一小段函数定义，问哪个正确或哪个不正确`,
        example: { q: R`判断下列函数定义是否正确（语法上）。`, src: "辅导 习题解答 第8章 选择题10、29 p126–128；教材 习题 选择题10 p221" },
        idea: {
          key: R`按顺序查四处：函数头每个形参有没有类型；函数头后有没有分号；形参有没有在函数体里重复定义；用到的变量有没有定义。`,
          how: [R`‹(x,y)›、‹(int x, y)› 缺类型 → 错`, R`‹)›后面跟 ‹;› 再跟 ‹{›→ 错`, R`函数体里 ‹int x,y;› 和形参同名 → 重复定义，错`, R`用了没定义的 z → 错`],
          refs: [{ src: "教材 p219", text: R`函数首部与函数体之间不能有分号（;），而函数声明是函数首部加分号（;）的表达形式，函数形参需要以“类型 参数名”形式逐个在函数名右边括号内定义` }]
        },
        choices: [
          { s: R`‹double fun(int x, int y) { z = x + y; return z; }›`, ok: false, why: R`z 没有定义` },
          { s: R`‹fun(int x, y) { int z; return z; }›`, ok: false, why: R`y 没有类型` },
          { s: R`‹double fun(int x, int y); { int z; z = x + y; return z; }›`, ok: false, why: R`函数头后面多了分号` },
          { s: R`‹double fun(int x, int y) { double z; z = x + y; return z; }›`, ok: true, why: R`辅导 选择29 答案 D` },
          { s: R`‹int max(x, y) { int x = 1, y = 2, z; z = x > y ? x : y; return (z); }›`, ok: false, why: R`形参没写类型，又在函数体里重新定义 x、y（辅导 选择10 答案 C）` },
          { s: R`‹void max() { }›`, ok: true, why: R`空函数也是合法定义` },
          { s: R`‹int max(int x, int y) { int x, y; … }›`, ok: false, why: R`形参 x、y 和函数体里的局部变量同名，重复定义（gcc 报 redeclared）` }
        ],
        first: R`先看函数头括号里每个形参前有没有类型`,
        steps: [R`正确：第 4、6 项；其余错误`],
        pitfall: R`以为没有 return 的 int 函数定义是语法错误（它能编译，只是返回值不确定）`,
        practice: "辅导 习题解答 第8章 选择题10、29（p126–128）"
      }
    ],

    pitfalls: [
      { wrong: R`‹int max(int a, b)›`, why: R`相同类型也不能省略，每个形参都要写类型`, right: R`‹int max(int a, int b)›`, test: R`‹float avg(float x, y, z)› 怎么改？`, ans: R`‹float avg(float x, float y, float z)›`, link: "知识点 有参函数的定义" },
      { wrong: R`‹int max(int a, int b); { … }›`, why: R`函数头后加分号就变成声明，后面的花括号成了孤立的语句块，编译错`, right: R`定义不加分号；声明才加分号`, test: R`定义和声明，哪个末尾有分号？`, ans: R`声明`, link: "知识点 定义的位置和声明" },
      { wrong: R`在函数体里再定义一个和形参同名的变量`, why: R`形参已经是函数里的局部变量，同一作用域不能重名`, right: R`直接使用形参，需要别的变量换个名字`, test: R`‹int f(int n) { int n = 0; … }› 能编译吗？`, ans: R`不能，n 重复定义`, link: "知识点 有参函数的定义" }
    ]
  });
})();
