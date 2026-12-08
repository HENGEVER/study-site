/*
类型: 题型
标题: C语言 第8章 第11节 内部函数和外部函数 —— 知识点和题型卡
科目: C语言
写入者: C语言科目项目
创建日期: 2026-12-07
状态: 完成

页码一律是印刷页。程序都用 gcc -std=c17 实测。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "8.11",
    chapter: 8,
    title: "内部函数和外部函数",
    pages: "教材 p207",
    sources: ["老师 PPT 第08章 p148–149（PPT 8.10 节）", "教材 8.11 p207", "辅导 习题解答 第8章 选择题5、38 p125–129"],
    updated: "2026-12-07",
    exam: "期末卷没有单独考过这一节，只在选择题里出现：函数默认的存储类型是 extern（辅导 选择38 答案 C）；“有调用关系的函数必须放在同一个源文件”是错的（辅导 选择5 D 项）。和 8.10 的 static 全局变量对照着记。",
    teacher: {
      ppt: "PPT 第 148–149 页（PPT 的 8.10 节）",
      items: [
        { t: R`如果一个函数只能被本源文件中的其他函数所调用，而不能被同一程序其他源文件中的函数调用，这种函数称为^^本源文件内部函数或静态函数^^`, p: "PPT p148", go: "p1" },
        { t: R`如果一个函数可以^^为其他源文件程序调用^^，则称为外部函数`, p: "PPT p149", go: "p2" }
      ]
    },

    framework: {
      main: R`函数也分“能不能被别的源文件调用”：前面加 static 是内部函数，只在本文件里能用；加 extern 或什么都不加是外部函数，别的文件声明一下就能调用。这和 static 全局变量、extern 全局变量是同一个思路。`,
      nodes: [
        { id: "F", go: "p1", col: 1, row: 0, kind: "map", label: "函数的作用范围", sub: "看定义前的关键字" },
        { id: "S", go: "p1", col: 0, row: 1, kind: "prop", label: "static 内部函数", sub: "只在本源文件" },
        { id: "E", go: "p2", col: 2, row: 1, kind: "prop", label: "extern 外部函数", sub: "默认 · 别的文件也能调" }
      ],
      edges: [
        { from: "F", to: "S", label: "加 static" },
        { from: "F", to: "E", label: "不加 / 加 extern" }
      ],
      keys: [
        { q: R`定义函数时什么关键字都不写，它是内部函数还是外部函数？`, a: R`外部函数。省略 extern 默认为外部函数（教材 p207；辅导 选择38 答案 C）。` },
        { q: R`两个源文件里能不能各有一个同名的函数？`, a: R`都定义成 static 内部函数就可以，各管各的文件，不会重名冲突（教材 p207）。` }
      ]
    },

    points: [
      {
        group: "一、内部函数和外部函数",
        items: [
          {
            id: "p1", th: "PPT p148", kind: "定义", name: "内部函数（静态函数）", page: "教材 p207",
            body: R`只能被^^本源文件^^中的其他函数调用、不能被同一程序其他源文件调用的函数，叫^^内部函数或静态函数^^。定义形式：‹static 类型标识符 函数名(形参表)›，例如 ‹static int fun(int a, int b)›。好处：==不同源文件里可以有同名的内部函数==，多人分工写程序不怕重名，也更隐秘安全。和 8.10 的 static 全局变量是一个道理。`,
            notes: [R`对照记：static 加在局部变量上是“延长寿命”，加在全局变量和函数上是“限制在本文件”（教材 p207）`],
            quiz: R`‹static void show(void)› 能被另一个 .c 文件里的 main 调用吗？`
          },
          {
            id: "p2", th: "PPT p149", kind: "定义", name: "外部函数", page: "教材 p207",
            body: R`能^^为其他源文件程序调用^^的函数叫外部函数。定义形式：‹extern 类型标识符 函数名(形参表)›。==定义时省略 extern，默认就是外部函数==，所以平时写的函数都是外部函数。别的源文件要调用它，先写一句函数声明（可以带 extern）。`,
            notes: [],
            quiz: R`C 语言中函数默认的存储类型是 auto、static、extern 还是无存储类型？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", level: "期末", kind: "辨析", nocheck: "判断题", name: "函数的存储类型和多文件",
        signal: R`选项出现“函数默认的存储类型”“必须放在同一个源文件”“static 函数”`,
        example: { q: R`判断下列说法是否正确。`, src: "辅导 习题解答 第8章 选择题5、38 p125–129；教材 8.11 p207" },
        idea: {
          key: R`函数默认 extern；加 static 才限制在本文件；一个程序可以由多个源文件组成。`,
          how: [R`“默认存储类型”问函数就答 extern，问局部变量才答 auto`, R`“必须在同一文件”一律错`, R`static 函数允许不同文件里重名`],
          refs: [{ src: "教材 p207", text: R`如果在定义函数时省略 extern，则默认为外部函数` }]
        },
        choices: [
          { s: R`C 语言中，函数的默认存储类型是 extern`, ok: true, why: R`辅导 选择38 答案 C` },
          { s: R`C 语言中，函数的默认存储类型是 auto`, ok: false, why: R`auto 是局部变量的默认存储类型（辅导 选择15），不是函数的` },
          { s: R`程序中有调用关系的所有函数必须放在同一个源程序文件中`, ok: false, why: R`外部函数可以被其他源文件调用（辅导 选择5 D 项错）` },
          { s: R`用 static 定义的函数只能被本源文件中的函数调用`, ok: true, why: R`这就是内部函数（教材 p207）` },
          { s: R`两个源文件中不能出现同名函数`, ok: false, why: R`都定义成 static 内部函数时允许同名` }
        ],
        first: R`先分清问的是“函数”还是“局部变量”的默认存储类型`,
        steps: [R`正确：第 1、4 项；其余错误`],
        pitfall: R`把局部变量默认 auto 套到函数上`,
        practice: "辅导 习题解答 第8章 选择题5、38（p125–129）"
      }
    ],

    pitfalls: [
      { wrong: R`以为函数默认是 auto 或 static`, why: R`auto 是局部变量的默认类别；函数省略关键字时默认 extern`, right: R`函数：默认 extern，加 static 变内部函数`, test: R`‹int f(int x){...}› 是内部函数还是外部函数？`, ans: R`外部函数`, link: "知识点 外部函数" },
      { wrong: R`以为 static 加在函数上是“让函数一直存在”`, why: R`函数本来就一直在；static 对函数的作用是限制作用范围在本文件`, right: R`static 局部变量管寿命，static 全局变量和 static 函数管范围`, test: R`static 加在函数前起什么作用？`, ans: R`让它只能被本源文件调用`, link: "知识点 内部函数（静态函数）" }
    ]
  });
})();
