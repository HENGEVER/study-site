/*
类型: 题型
标题: C语言 第9章 第4节 指针与数组 —— 知识点和题型卡
科目: C语言
写入者: C语言科目项目
创建日期: 2026-12-07
状态: 完成

页码一律是印刷页。程序都用 gcc -std=c17 实测（64 位）。
老师 PPT 的 9.3 节就是教材 9.4 节；PPT 例号比教材少一（PPT 例9-16 = 教材例9-17）。
教材例题的 main、sort 没写返回类型或写 void main，这里统一改成 int main(void)、void 函数并补 return 0。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "9.4",
    chapter: 9,
    title: "指针与数组",
    pages: "教材 p239–249",
    sources: ["老师 PPT 第09章 p56–89（PPT 9.3 节）", "教材 9.4 p239–249（例9-10～9-24、参考知识 qsort）", "辅导 习题解答 第9章 选择题4、7、10、12、17、18、23、26、32、41、43、45，读程序2、5 p135–141", "辅导 实验9 改错(2)、填空(2) p65–66"],
    updated: "2026-12-07",
    exam: "选择题最多的一节：‹p[2]›、‹*(p+x)› 求值（2014 选择22、23）；‹*(++a)› 不合法（2014 选择24）；‹*(s+3)› 才是 a[3]（2015 选择27）；二维数组指针 ‹(*p)[3]›（2022 选择17，总纲“常考”）。填空：指针版选择排序（2014 填空4，就是实验9 填空2）。总纲：‹a[i]==*(a+i)==p[i]==*(p+i)› 是 PPT 标红。",
    teacher: {
      ppt: "PPT 第 56–89 页（PPT 的 9.3 节）",
      items: [
        { t: R`^^指针与数组有着紧密的关系^^`, p: "PPT p56", go: "p1" },
        { t: R`p、a、&a[0] 均指向同一单元，应该说明的是 p 是变量，而 ^^a,&a[0]都是常量^^；数组指针变量的说明形式 ^^类型说明符 *指针变量名;^^`, p: "PPT p60", go: "p1" },
        { t: R`下标法：用 ^^a[i] 或 p[i] 形式访问数组元素^^；指针法：^^采用 *(a+i) 或 *(p+i) 形式^^`, p: "PPT p62", go: "p2" },
        { t: R`反序存放：将 ^^a[(n-1)/2] 与 a[n-1-(n-1)/2] 对换^^ 为止`, p: "PPT p71", go: "t6" },
        { t: R`^^说明：^^函数 sort 用数组名作形参，也可改成指针变量 ‹sort(int *x,int n)›，其他一律不改`, p: "PPT p79", go: "p5" },
        { t: R`^^由此可得出：a+i,a[i],*(a+i),&a[i][0]是等同的^^`, p: "PPT p84", go: "p7" },
        { t: R`^^a[i],&a[i],*(a+i),a+i 和 &a[i][0] 也都是等同的^^；^^由 a[i]=*(a+i) 得 a[i]+j=*(a+i)+j……该元素的值等于 *(*(a+i)+j)^^`, p: "PPT p85", go: "p8" }
      ]
    },

    framework: {
      main: R`数组名是首地址常量。p=a 之后，p+i、a+i 都是 a[i] 的地址，*(p+i)、*(a+i)、p[i]、a[i] 都是 a[i]。p 可以 ++，a 不行。数组名作函数实参传的是首地址，形参写 int x[] 或 int *x 都一样。二维数组 a[3][4]：a+i 是第 i 行的行地址，a[i]（即 *(a+i)）是第 i 行第 0 列的列地址，*(*(a+i)+j) 是 a[i][j]；指向一行的指针写 int (*p)[4]。`,
      nodes: [
        { id: "A", go: "p1", col: 0, row: 0, kind: "map", label: "p = a", sub: "a 是常量 · p 是变量" },
        { id: "E", go: "p2", col: 1, row: 0, kind: "prop", label: "a[i] = *(a+i)", sub: "= p[i] = *(p+i)" },
        { id: "M", go: "p3", col: 2, row: 0, kind: "func", label: "*p++", sub: "先取值后移指针" },
        { id: "F", go: "p5", col: 1, row: 1, kind: "func", label: "f(int *x,int n)", sub: "实参传首地址" },
        { id: "T", go: "p7", col: 0, row: 1, kind: "map", label: "二维 a[3][4]", sub: "行地址 a+i · 列地址 a[i]" },
        { id: "R", go: "p9", col: 0, row: 2, kind: "prop", label: "int (*p)[4]", sub: "行指针，p+1 跳一行" }
      ],
      edges: [
        { from: "A", to: "E", label: "访问元素" },
        { from: "E", to: "M", label: "移动指针" },
        { from: "A", to: "F", label: "作参数" },
        { from: "A", to: "T", label: "推广" },
        { from: "T", to: "R", label: "指向一行" }
      ],
      keys: [
        { q: R`‹int a[]={2,3,4,5,6}, *p=a+1;› 中 p[2] 是几？`, a: R`p 指向 a[1]，p[2] 就是 *(p+2)=a[3]=5（2014 期末 选择22，辅导 选择题4）。` },
        { q: R`‹a++› 和 ‹p++› 哪个合法？`, a: R`p++ 合法；a 是数组名、地址常量，a++ 错误（教材 p241）。` },
        { q: R`二维数组 a 中，a+1 和 a[0]+1 都是地址，有什么不同？`, a: R`a+1 是第 1 行的行地址，跨一整行；a[0]+1 是 a[0][1] 的地址，跨一个元素（教材 p248）。` },
        { q: R`‹int (*p)[4];› 和 ‹int *p[4];› 有什么不同？`, a: R`前者是一个指针，指向含 4 个 int 的一行；后者是 4 个指针组成的数组（教材 p249、p258）。` }
      ]
    },

    points: [
      {
        group: "一、指向数组元素的指针",
        items: [
          {
            id: "p1", th: "PPT p56–60", kind: "定义", name: "数组名是首地址常量", page: "教材 p239–240",
            body: R`数组名代表数组的首地址，也就是 a[0] 的地址，所以 ‹p=&a[0];› 和 ‹p=a;› 等价，定义时也可写 ‹int *p=a;›。p、a、&a[0] 指向同一单元，但 ==p 是变量，^^a,&a[0]都是常量^^==。指向数组的指针变量的定义和指向普通变量的一样：^^类型说明符 *指针变量名;^^，类型说明符是数组元素的类型。`,
            notes: [R`数组名可以看成一个常量指针（教材 p239）`],
            quiz: R`‹int a[9], *p;› 之后能写 ‹a=p;› 吗？能写 ‹p=a;› 吗？`
          },
          {
            id: "p2", th: "PPT p61–62", kind: "规则", name: "下标法和指针法", page: "教材 p240",
            body: R`p 指向 a[0] 时：‹p+i›、‹a+i› 都是 ==a[i] 的地址==；‹*(p+i)›、‹*(a+i)› 都是 ==a[i]==；指针变量也能带下标，‹p[i]› 就是 ‹*(p+i)›。所以访问元素有两种方法：^^下标法 a[i] 或 p[i]^^、^^指针法 *(a+i) 或 *(p+i)^^。p+1 指向下一个元素，地址实际增加一个元素的字节数。`,
            notes: [R`四个例题（例9-10～9-13）就是同一件事的四种写法：a[i]、*(a+i)、*(p+i)、*p++`],
            quiz: R`p 指向 a[1]，‹p[2]› 是哪个元素？`
          },
          {
            id: "p3", kind: "规则", name: "*p++、*(++p)、(*p)++", page: "教材 p241",
            body: R`① ‹p++› 合法，!!‹a++› 错误!!（a 是地址常量）。② 要注意指针变量的==当前值==：循环里用 ‹*p++› 赋完值后 p 已经指到数组后面，再输出前必须 ‹p=a;› 重置（例9-14、9-15）。③ ‹*p++› 等价于 ‹*(p++)›：==先取 *p，再让 p 后移==；‹*(++p)› 先移后取；‹(*p)++› 是==元素值加 1==，p 不动。④ p 指向 a[i] 时，‹*(p--)› 相当于 ‹a[i--]›，‹*(++p)› 相当于 ‹a[++i]›，‹*(--p)› 相当于 ‹a[--i]›。`,
            notes: [R`指针可以指到数组后面，系统不报错，但这样用很危险（教材 p241）`],
            quiz: R`‹int a[]={10,20,30}, *p=a, v=*p++;› 之后 v 和 *p 各是几？`
          }
        ]
      },
      {
        group: "二、数组名、指针作函数参数",
        items: [
          {
            id: "p4", kind: "结论", name: "传数组名就是传首地址", page: "教材 p241–242",
            body: R`数组名作实参，传给形参的是==数组的首地址==；形参得到地址后就指向同一个数组，好像同一件东西有两个名字。所以==函数里改形参数组的元素，主调函数的数组也被改了==。形参 ‹int arr[]› 实际上就是指针变量，写成 ‹int *arr› 完全一样；也正因如此，函数里的 ‹sizeof(arr)› 是指针大小，元素个数要另传 n。`,
            notes: [R`例9-16：‹aver(float *pa)› 里用 ‹*pa++› 累加 5 个成绩`],
            quiz: R`2015 期末 选择20：数组名作实参，实际传给形参的是什么？`
          },
          {
            id: "p5", th: "PPT p76–79", kind: "结论", name: "实参和形参的四种搭配", page: "教材 p244–245",
            body: R`想在函数里改实参数组的元素，有四种写法，效果一样：① 形参、实参都用数组名；② 实参数组名、形参指针 ‹f(int *x,int n)›；③ 实参、形参都用指针；④ 实参指针、形参数组名。==p、a、x 指的是同一组数据==，函数里改了，返回后一直有效。用指针作实参时，!!指针必须先有确定值!!（先 ‹p=a;›）。`,
            notes: [R`例9-21：输出时 p 已经移动过，调用 inv 前要再写 ‹p=arr;›`],
            quiz: R`实参用指针 p 调用 ‹inv(p,10)› 前，为什么要先写 ‹p=arr;›？`
          },
          {
            id: "p6", kind: "方法", name: "用指针在函数里处理数组", page: "教材 p242–246",
            body: R`常见写法：① 反序：‹i=x; j=x+n-1;›，‹for(;i<=p;i++,j--)› 交换 ‹*i›、‹*j›（p=x+(n-1)/2）；② 求最值：‹array_end=array+n;›，‹for(p=array+1;p<array_end;p++)› 比较 ‹*p›；③ 排序：形参写 ‹int x[]› 或 ‹int *x›，函数体用 ‹x[j]› 照写。一个函数只能 return 一个值，例9-19 用==全局变量 max、min== 带回两个结果。`,
            notes: [R`参考知识：库函数 qsort、bsearch（stdlib.h）也能排序、二分查找（教材 p246–247）`],
            quiz: R`反序时 j 的初值为什么是 x+n-1 而不是 x+n？`
          }
        ]
      },
      {
        group: "三、指向二维数组的指针",
        items: [
          {
            id: "p7", th: "PPT p81–84", kind: "结论", name: "行地址 a+i 和列地址 a[i]", page: "教材 p247–248",
            body: R`‹int a[3][4];› 看成 3 个一维数组 a[0]、a[1]、a[2]。a 是第 0 行首地址，==a+1 是第 1 行首地址==（地址加 4×4=16 字节）。a[i] 是第 i 个一维数组的数组名，即第 i 行第 0 列元素的地址。^^a+i,a[i],*(a+i),&a[i][0] 是等同的^^（值相同）。但性质不同：==a+i 是行地址，a[i]、*(a+i)、&a[i][0] 是列地址==。`,
            notes: [R`&a[i] 和 a[i] 也等同：二维数组中不存在“元素 a[i]”，&a[i] 是一种地址计算方法，表示第 i 行首地址（教材 p248）`],
            quiz: R`‹int a[3][4];›（int 占 4 字节）首地址 1000，a+2 和 a[0]+2 各是多少？`
          },
          {
            id: "p8", th: "PPT p85", kind: "规则", name: "a[i][j] 的指针写法", page: "教材 p248–249",
            body: R`^^由 a[i]=*(a+i) 得 a[i]+j=*(a+i)+j^^，它是 a[i][j] 的地址，所以 ‹a[i][j]›、‹*(a[i]+j)›、‹*(*(a+i)+j)› ==三种写法等价==。四条规律：① ==*(行地址) 得列地址==；② &(列地址) 得行地址；③ ==*(列地址) 得元素值==；④ &(元素) 得元素地址（列地址）。判断一个表达式是地址还是元素，就数它前面做了几次 *。`,
            notes: [R`‹*(a+i)[j]› 不是 a[i][j]：[] 优先级比 * 高，它是 ‹*((a+i)[j])›（辅导 选择题45 答案 B）`],
            quiz: R`‹*(a+1)+2› 是地址还是值？‹*(*(a+1)+2)› 呢？`
          },
          {
            id: "p9", th: "PPT p87–89", kind: "定义", name: "行指针 int (*p)[4]", page: "教材 p249",
            body: R`指向二维数组一行的指针变量：^^类型说明符 (*指针变量名)[长度]^^，长度是==二维数组的列数==。‹int (*p)[4]; p=a;› 后 p+i 指向第 i 行，‹*(*(p+i)+j)› 或 ‹p[i][j]› 就是 a[i][j]。!!‹(*p)› 的括号不能少!!，‹int *p[4]› 是指针数组（9.7）。也可以用==列指针== ‹int *q=a[0];›，按一维逐个访问：‹*(q+4*i+j)›。`,
            notes: [R`行地址赋给行指针，列地址赋给列指针；教材 ‹q=a;› 类型不配（gcc 警告），应写 ‹q=a[0];›`],
            quiz: R`‹int a[3][4], (*p)[4]=a;› 中 p+1 跳过几个 int？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", th: "PPT p64", kind: "读程序", output: "a[0]=0\na[1]=1\na[2]=2\na[3]=3\na[4]=4\n", name: "用 *p++ 逐个赋值输出（例9-10～9-13）",
        signal: R`循环里 ‹*p=i;› 后马上 ‹printf(…, i++, *p++)›`,
        example: {
          q: R`写出程序的输出（原题 10 个元素，这里改成 5 个）：
~~~c
#include <stdio.h>
int main(void)
{
    int a[5], i, *p = a;
    for (i = 0; i < 5;)
    {
        *p = i;
        printf("a[%d]=%d\n", i++, *p++);
    }
    return 0;
}
~~~`,
          src: "教材 例9-13 p240（例9-10～9-12 是下标法、数组名法、指针变量法，结果相同）"
        },
        idea: {
          key: R`‹*p++› 先取出 p 当前指的元素，再让 p 指向下一个；每轮 p 和 i 同步前进。`,
          how: [R`i=0：a[0]=0，输出 a[0]=0，p 移到 a[1]`, R`依此类推到 a[4]`],
          refs: [{ src: "教材 p240", text: R`*p = i; printf("a[%d]=%d\n", i++, *p++);` }]
        },
        first: R`第一行 ‹a[0]=0›`,
        steps: [R`输出 a[0]=0 到 a[4]=4 共 5 行（gcc 实测）`],
        pitfall: R`以为 ‹*p++› 是把元素值加 1`,
        practice: "教材 例9-10～9-13（p240）；习题 编程10（p273）"
      },
      {
        id: "t2", th: "PPT p62", kind: "辨析", level: "期末", nocheck: "判断题", name: "一维数组元素的几种写法（选择题4、7、12、23、41）",
        signal: R`选项列出 ‹p[i]›、‹*(p+i)›、‹*(a+i)›、‹*(++a)›、‹&p[i]› 等，问哪个等于某个元素或地址`,
        example: { q: R`判断下列说法是否正确。`, src: "辅导 习题解答 第9章 选择题4、7、12、23、41 p135–139；2014 期末 选择22～24；2015 期末 选择27" },
        idea: {
          key: R`先定 p 指向哪个元素，再把每个写法化成“第几个元素”或“第几个元素的地址”；数组名不能被改。`,
          how: [R`‹p[k]› = ‹*(p+k)›：从 p 当前位置往后数 k 个`, R`带 & 的、不带 * 的 ‹p+k›：地址`, R`‹++a›、‹a++›、‹a=…›：错误`],
          refs: [{ src: "教材 p240", text: R`指向数组的指针变量也可以带下标，如 p[i] 与 *(p+i) 等价` }]
        },
        choices: [
          { s: R`‹int a[]={2,3,4,5,6}, *p=a+1;› 则 p[2] 的值是 5`, ok: true, why: R`p 指向 a[1]，p[2] 是 a[3]（选择题4 答案 D，2014 期末 选择22）` },
          { s: R`‹int a[]={2,4,6,8,10}, y=1, x, *p=&a[1];› 执行 ‹for(x=0;x<3;x++) y+=*(p+x);› 后 y 是 19`, ok: true, why: R`1+4+6+8=19（选择题7 答案 C，2014 期末 选择23）` },
          { s: R`‹int a[]={1,2,3,4}, *p=a;› 则 ‹*(++a)› 的值是 2`, ok: false, why: R`a 是常量，不能 ++，编译出错（选择题12 答案 A，2014 期末 选择24）` },
          { s: R`‹int a[]={1,2,3,4,5}, *p=a, i;› 中 ‹&p[i]› 是 a[i] 的地址`, ok: true, why: R`‹&(a+i)›、‹a++›、‹&p› 都不对（选择题23 答案 D）` },
          { s: R`‹double a[10], *s=a;› 中能代表 a[3] 的是 ‹*s+3›`, ok: false, why: R`‹*s+3› 是 a[0]+3；正确的是 ‹*(s+3)›（选择题41 答案 B，2015 期末 选择27）` },
          { s: R`‹int a[10];› 中 a 是一个变量`, ok: false, why: R`a 是地址常量（选择题34 答案 D）` }
        ],
        first: R`第 1 项先确认 p 指向 a[1]`,
        steps: [R`正确：第 1、2、4 项`],
        pitfall: R`把 ‹p[2]› 一律当作 a[2]，不看 p 指向哪里`,
        practice: "辅导 选择题4、7、12、23、34、41（p135–139）"
      },
      {
        id: "t3", kind: "读程序", level: "期末", output: "10 20\n20 30\n31 31\n11 20 31 40\n", name: "*p++、*++p、(*p)++ 连着算",
        signal: R`同一个指针连续做 ‹*p++›、‹*++p›、‹(*p)++›，最后输出数组`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
int main(void)
{
    int a[4] = {10, 20, 30, 40}, *p = a, x;
    x = (*p)++;
    printf("%d %d\n", x, *++p);
    x = *p++;
    printf("%d %d\n", x, *p);
    x = ++*p;
    printf("%d %d\n", x, *p);
    printf("%d %d %d %d\n", a[0], a[1], a[2], a[3]);
    return 0;
}
~~~`,
          src: "教材 9.4.2 p241（*p++、*(++p)、(*p)++ 四条规则）"
        },
        idea: {
          key: R`每一步先写清“p 指向谁”和“改没改元素”。‹(*p)++›、‹++*p› 改元素；‹*p++›、‹*++p› 移指针。`,
          how: [R`‹x=(*p)++›：x=10，a[0] 变 11，p 不动`, R`‹*++p›：p 移到 a[1]，值 20`, R`‹x=*p++›：x=20，p 移到 a[2]，‹*p›=30`, R`‹x=++*p›：a[2] 变 31，x=31`],
          refs: [{ src: "教材 p241", text: R`*(p++) 与 *(++p) 作用不同。若 p 的初值为 a，则 *(p++) 等价 a[0]，*(++p) 等价 a[1]。(*p)++ 表示 p 所指向的元素值加 1` }]
        },
        trace: { cols: ["语句", "x", "p 指向", "数组"], rows: [["x=(*p)++", "10", "a[0]", "11 20 30 40"], ["*++p", "10", "a[1]", "11 20 30 40"], ["x=*p++", "20", "a[2]", "11 20 30 40"], ["x=++*p", "31", "a[2]", "11 20 31 40"]] },
        first: R`第一行 ‹10 20›`,
        steps: [R`输出 ‹10 20›、‹20 30›、‹31 31›、‹11 20 31 40›（gcc 实测）`],
        pitfall: R`以为 ‹(*p)++› 之后 p 也移动了`,
        practice: "教材 p241；2014 期末 选择23"
      },
      {
        id: "t4", th: "PPT p65–66", kind: "辨析", nocheck: "改错题", name: "忘了把指针拨回数组开头（例9-14、9-15）",
        signal: R`同一个指针先用 ‹*p++› 赋值一遍，紧接着又用 ‹*p++› 输出`,
        example: {
          q: R`找出程序的错误并改正：
~~~c
#include <stdio.h>
int main(void)
{
    int *p, i, a[10]; p = a;
    for (i = 0; i < 10; i++) *p++ = i;
    for (i = 0; i < 10; i++) printf("a[%d]=%d\n", i, *p++);
    return 0;
}
~~~`,
          src: "教材 例9-14、例9-15 p241"
        },
        idea: {
          key: R`第一个循环结束时 p 已经指到 a[9] 后面，第二个循环输出的是数组外的内存。`,
          how: [R`跟踪 p：循环 10 次，p 从 a 移到 a+10`, R`第二个循环从 a+10 开始读，越界`, R`改正：两个循环之间加 ‹p=a;›`],
          refs: [{ src: "教材 p241", text: R`p = a; // 重置初值不可少，再次指向数组首址，后续才能逐个输出` }]
        },
        choices: [
          { s: R`程序能正确输出 a[0]=0 到 a[9]=9`, ok: false, why: R`第二个循环读的是 a[10] 以后的内存，结果不确定` },
          { s: R`系统会报“数组越界”的错误`, ok: false, why: R`C 不检查越界，系统并不认为非法，只是结果不可预料（教材 p241）` },
          { s: R`在两个 for 之间加 ‹p=a;› 就能改正`, ok: true, why: R`例9-15 的改法` }
        ],
        first: R`第一个循环结束时 p 指向哪里？`,
        steps: [R`改正：
~~~c
for (i = 0; i < 10; i++) *p++ = i;
p = a;
for (i = 0; i < 10; i++) printf("a[%d]=%d\n", i, *p++);
~~~`],
        pitfall: R`以为 ‹*p++=i› 只改元素、不动 p`,
        practice: "教材 例9-14、9-15（p241）"
      },
      {
        id: "t5", th: "PPT p70", kind: "读程序", input: "80 90 70 60 100\n", output: "\ninput 5 scores: \naverage score is 80.00", name: "指针作参数求平均成绩（例9-16）",
        signal: R`实参是指向数组的指针 sp，形参 ‹float *pa›，函数里 ‹s=s+*pa++›`,
        example: {
          q: R`输入 ‹80 90 70 60 100›，写出输出：
~~~c
#include <stdio.h>
float aver(float *pa);
int main(void)
{
    float sco[5], av, *sp; int i; sp = sco;
    printf("\ninput 5 scores: \n");
    for (i = 0; i < 5; i++) scanf("%f", &sco[i]);
    av = aver(sp);
    printf("average score is %5.2f", av);
    return 0;
}
float aver(float *pa)
{
    int i; float av, s = 0;
    for (i = 0; i < 5; i++) s = s + *pa++;
    av = s / 5;
    return av;
}
~~~`,
          src: "教材 例9-16 p242"
        },
        idea: {
          key: R`sp 指向 sco[0]，传给 pa；‹*pa++› 依次取 5 个成绩累加。`,
          how: [R`和是 400，平均 80`, R`%5.2f 输出 ‹80.00›`],
          refs: [{ src: "教材 p242", text: R`函数 aver 计算 pa 指向开始的数组的 5 个元素的平均值` }]
        },
        first: R`第一行是空行（提示串以 \n 开头）`,
        steps: [R`输出空行、‹input 5 scores: ›、‹average score is 80.00›（gcc 实测）`],
        pitfall: R`以为 pa++ 会让主函数的 sp 也移动`,
        practice: "教材 例9-16（p242）"
      },
      {
        id: "t6", th: "PPT p71–72", kind: "填空", level: "期末", output: "The original array:\n3,7,9,11,0,6,7,5,4,2,\nThe array has been inverted:\n2,4,5,7,6,0,11,9,7,3,\n", name: "用指针把数组反序存放（例9-17、9-18、9-21）",
        signal: R`两个指针一头一尾，交换后一个往后、一个往前`,
        example: {
          q: R`补全 inv 函数：
~~~c
#include <stdio.h>
void inv(int *x, int n)
{
    int *p, temp, *i, *j, m = (n - 1) / 2;
    i = x; j = 【1】; p = 【2】;
    for (; i <= p; i++, j--) { temp = *i; 【3】; *j = temp; }
}
int main(void)
{
    int i, a[10] = {3, 7, 9, 11, 0, 6, 7, 5, 4, 2};
    printf("The original array:\n");
    for (i = 0; i < 10; i++) printf("%d,", a[i]); printf("\n");
    inv(a, 10);
    printf("The array has been inverted:\n");
    for (i = 0; i < 10; i++) printf("%d,", a[i]); printf("\n");
    return 0;
}
~~~`,
          src: "教材 例9-17（数组名形参）、例9-18（指针形参）p242–243；例9-21（实参也用指针）p245"
        },
        idea: {
          key: R`i 指第一个、j 指最后一个，交换后相向移动，到中间 ‹x+(n-1)/2› 为止。`,
          how: [R`最后一个元素是 ‹x+n-1›`, R`停止位置 p 是 ‹x+m›`, R`交换三句中间一句 ‹*i=*j›`],
          refs: [{ src: "教材 p242", text: R`将 a[0] 与 a[n-1] 对换，再将 a[1] 与 a[n-2] 对换……直到将 a[(n-1)/2] 与 a[n-1-(n-1)/2] 对换` }]
        },
        blanks: [{ a: "x + n - 1", why: "最后一个元素的地址，不是 x+n" }, { a: "x + m", why: "m=(n-1)/2，中间位置" }, { a: "*i = *j", why: "交换的是元素值" }],
        first: R`第 1 空 ‹x+n-1›`,
        steps: [R`反序后 ‹2,4,5,7,6,0,11,9,7,3,›（gcc 实测）`],
        pitfall: R`第 1 空写 ‹x+n›：指到数组后面，交换越界`,
        practice: "教材 例9-17、9-18、9-21（p242–245）"
      },
      {
        id: "t7", th: "PPT p73–75", kind: "读程序", input: "3 7 9 11 0 6 7 5 4 2\n", output: "enter 10 integer numbers: \n\nmax=11, min=0\n", name: "指针遍历求最大最小值（例9-19、9-20）",
        signal: R`‹array_end=array+n;› ‹for(p=array+1;p<array_end;p++)›，结果放在全局变量`,
        example: {
          q: R`输入 ‹3 7 9 11 0 6 7 5 4 2›，写出输出：
~~~c
#include <stdio.h>
int max, min;
void max_min_value(int *array, int n)
{
    int *p, *array_end;
    array_end = array + n;
    max = min = *array;
    for (p = array + 1; p < array_end; p++)
        if (*p > max) max = *p;
        else if (*p < min) min = *p;
}
int main(void)
{
    int i, number[10], *p;
    p = number;
    printf("enter 10 integer numbers: \n");
    for (i = 0; i < 10; i++, p++) scanf("%d", p);
    p = number;
    max_min_value(p, 10);
    printf("\nmax=%d, min=%d\n", max, min);
    return 0;
}
~~~`,
          src: "教材 例9-19（数组名形参）p243、例9-20（指针形参、实参）p244"
        },
        idea: {
          key: R`‹*array› 就是 array[0]，先当最大最小；p 从第 2 个走到 ‹array_end› 前一个。`,
          how: [R`max、min 是全局变量，函数里改了主函数能直接用`, R`输入时 ‹scanf("%d",p)› 不用 &，p 本身就是地址`, R`输入完 p 移到了末尾，所以调用前 ‹p=number;›`],
          refs: [{ src: "教材 p243", text: R`*array 相当于 *(&array[0])==array[0]` }]
        },
        first: R`第一行是提示`,
        steps: [R`输出提示行、空行、‹max=11, min=0›（gcc 实测）`],
        pitfall: R`scanf 写成 ‹scanf("%d",&p)›：&p 是指针变量自己的地址`,
        practice: "教材 例9-19、9-20（p243–244）"
      },
      {
        id: "t8", th: "PPT p79", kind: "编程", level: "期末", output: "The original array:\n3,7,9,11,0,6,7,5,4,2,\n11 9 7 7 6 5 4 3 2 0 \n", name: "函数用选择法排序（例9-22）",
        signal: R`要求“编写函数完成排序”，实参是数组名或指向数组的指针`,
        example: { q: R`用选择法对 ‹{3,7,9,11,0,6,7,5,4,2}› 从大到小排序，排序写成函数 ‹sort(int *x,int n)›，主函数用指针输出。`, src: "教材 例9-22 p246" },
        idea: {
          key: R`形参写 ‹int x[]› 或 ‹int *x›，函数体照常用 ‹x[j]›；每趟找最大元素下标 k，和第 i 个交换。`,
          how: [R`外层 i 从 0 到 n-2`, R`k=i，内层 j 从 i+1 到 n-1，‹x[j]>x[k]› 时 k=j`, R`‹k!=i› 时交换 x[i]、x[k]`],
          refs: [{ src: "教材 p246", text: R`函数 sort 用数组名作为形参，也可改用指针变量，这时函数的首部可以改为 sort (int * x, int n)，其他可一律不改` }]
        },
        first: R`先写函数头 ‹void sort(int *x, int n)›`,
        steps: [R`程序：
~~~c
#include <stdio.h>
void sort(int *x, int n)
{
    int i, j, k, t;
    for (i = 0; i < n - 1; i++)
    {
        k = i;
        for (j = i + 1; j < n; j++) if (x[j] > x[k]) k = j;
        if (k != i) { t = x[i]; x[i] = x[k]; x[k] = t; }
    }
}
int main(void)
{
    int *p, i, a[10] = {3, 7, 9, 11, 0, 6, 7, 5, 4, 2};
    printf("The original array:\n");
    for (i = 0; i < 10; i++) printf("%d,", a[i]); printf("\n");
    p = a; sort(p, 10);
    for (p = a, i = 0; i < 10; i++) { printf("%d ", *p); p++; }
    printf("\n");
    return 0;
}
~~~`, R`输出 ‹11 9 7 7 6 5 4 3 2 0›（gcc 实测）`],
        score: [R`函数头形参是指针或数组，且另传 n`, R`内层从 i+1 开始，记录下标 k 而不是值`, R`一趟只交换一次`, R`主函数输出前让 p 回到 a`],
        pitfall: R`在内层循环里一发现更大就交换：那是另一种写法，不是“选择法”`,
        practice: "教材 例9-22（p246）"
      },
      {
        id: "t9", kind: "填空", level: "期末", input: "5 3 8 1 9 2 7 4\n", output: "Input the numbers:    1    2    3    4    5    7    8    9", name: "指针版选择排序（实验9 填空2、2014 期末 填空4）",
        signal: R`输入用 ‹scanf("%d",p+i)›，比较、交换全写成 ‹*(p+j)›`,
        example: {
          q: R`从键盘输入 8 个整数，用指针以选择法按从小到大排序。补全程序：
~~~c
#include <stdio.h>
int main(void)
{
    int a[8], *p, i, j, k, t;
    【1】;
    printf("Input the numbers:");
    for (i = 0; i < 8; i++) scanf("%d", p + i);
    for (i = 0; 【2】; i++)
    {
        for (j = i; j < 8; j++)
            if (j == i || *(p + j) < t) { t = *(p + j); k = j; }
        if (k != i)
        {
            t = *(p + k);
            【3】;
            【4】;
        }
    }
    for (i = 0; i < 8; i++) printf("%5d", *(p + i));
    return 0;
}
~~~`,
          src: "辅导 实验9 程序填空(2) p66；2014 期末 填空(4)【8】～【10】"
        },
        idea: {
          key: R`t 在内层循环里记“当前最小值”，k 记它的下标；‹j==i› 时先把第 i 个当最小。交换时 t 已经存好了 ‹*(p+k)›。`,
          how: [R`p 必须先指向 a`, R`8 个数排 7 趟：‹i<7›`, R`交换：‹*(p+k)=*(p+i); *(p+i)=t;›`],
          refs: [{ src: "辅导 p66", text: R`以下程序的功能是从键盘输入8个整数，使用指针以选择法对其按从小到大的顺序进行排序` }]
        },
        blanks: [{ a: "p = a", why: "scanf 用 p+i，p 要先指向数组" }, { a: "i < 7", why: "n 个数排 n-1 趟（写 i<8 也能对，最后一趟空转）" }, { a: "*(p + k) = *(p + i)", why: "t 里已经是 *(p+k)，先把第 i 个放到 k 处" }, { a: "*(p + i) = t", why: "最小值放到第 i 个" }],
        first: R`第 1 空 ‹p=a›`,
        steps: [R`输出 ‹Input the numbers:› 后跟 1 2 3 4 5 7 8 9（各占 5 列，gcc 实测）`, R`2014 期末卷只挖了【8】‹p=a›、【9】‹*(p+k)=*(p+i)›、【10】输出里的 ‹p+i›`],
        pitfall: R`第 3、4 空顺序写反：先 ‹*(p+i)=t› 就把第 i 个覆盖了`,
        practice: "辅导 实验9 填空(2)（p66）；2014 期末 填空(4)"
      },
      {
        id: "t10", kind: "辨析", nocheck: "改错题", name: "交换最大数和最小数（实验9 改错2）",
        signal: R`函数里用指针 max、min 找到最大最小元素，再交换`,
        example: {
          q: R`改正 jhmaxmin 中的错误（主函数调用 ‹jhmaxmin(a,8);›，a 有 8 个元素）：
~~~c
void jhmaxmin(int p, n)
{
    int t, *max, *min, *end, *q;
    end = p + n;
    max = min = p;
    for (q = p + 1; q < end; q++)
    {
        if (*q > *max) max = q;
        if (*q < max) min = q;
    }
    t = max; max = min; min = t;
}
~~~`,
          src: "辅导 实验9 改错题(2) p65"
        },
        idea: {
          key: R`三处错：形参类型、和 *min 比较、最后交换的是元素值。`,
          how: [R`函数头：‹void jhmaxmin(int *p, int n)›（n 也要写类型）`, R`‹if(*q<*min) min=q;›`, R`交换：‹t=*max; *max=*min; *min=t;›`],
          refs: [{ src: "辅导 p65", text: R`最大数与最小数的互换操作通过函数调用来实现，指针 max 和 min 分别指向最大数和最小数` }]
        },
        choices: [
          { s: R`‹int p, n› 应改为 ‹int *p, int n›`, ok: true, why: R`p 接收数组首地址，必须是指针；每个形参都要写类型` },
          { s: R`‹if(*q<max)› 应改为 ‹if(*q<*min)›`, ok: true, why: R`要和当前最小值比较，而且两边都要是 int` },
          { s: R`最后一行改成 ‹t=*max; *max=*min; *min=t;›`, ok: true, why: R`原来只交换了两个局部指针，数组没变` },
          { s: R`主函数里的声明 ‹void jhmaxmin();› 也必须改`, ok: false, why: R`老式声明不写参数也能编译；最好写成 ‹void jhmaxmin(int *p, int n);›` }
        ],
        first: R`先看函数头`,
        steps: [R`改后数组 ‹10 5 4 0 12 18 20 46› 变成 ‹10 5 4 46 12 18 20 0›（gcc 实测）`],
        pitfall: R`最后一行只交换 max、min 两个指针，等于什么都没做`,
        practice: "辅导 实验9 改错(2)（p65）"
      },
      {
        id: "t11", kind: "读程序", level: "期末", output: "    1    5    3\n    3    9    7\n", name: "把奇数前移（辅导 读程序2）",
        signal: R`‹*(x+j++)=*(x+i)›：两个下标一快一慢，满足条件的往前放`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
int fun(int *x, int n)
{
    int i, j;
    for (i = j = 0; i < n; i++)
        if (*(x + i) % 2) *(x + j++) = *(x + i);
    return j;
}
int main(void)
{
    int a[10] = {1, 5, 2, 3, 8, 3, 9, 7, 4, 10}, n, i;
    n = fun(a, 10);
    for (i = 0; i < n; i++)
    {
        printf("%5d", a[i]);
        if ((i + 1) % 3 == 0) printf("\n");
    }
    return 0;
}
~~~`,
          src: "辅导 习题解答 第9章 读程序2 p140；教材 习题 读程序2 p271"
        },
        idea: {
          key: R`i 扫描所有元素，j 记录下一个奇数放的位置；返回 j 就是奇数个数。`,
          how: [R`奇数依次是 1 5 3 3 9 7，共 6 个`, R`每输出 3 个换行`],
          refs: [{ src: "辅导 p140", text: R`参考答案：153 / 397` }]
        },
        first: R`n=6`,
        steps: [R`输出两行：‹    1    5    3› 和 ‹    3    9    7›（gcc 实测）`],
        pitfall: R`把偶数也输出：后面 a[6]～a[9] 没被覆盖，但只输出前 n 个`,
        practice: "辅导 读程序2（p140）"
      },
      {
        id: "t12", kind: "读程序", output: "53\n", name: "指针形参的递归求和（辅导 读程序5）",
        signal: R`‹fun(t,n-1)+t[n-1]›：递归求数组前 n 个元素的和`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
int fun(int *t, int n)
{
    int m;
    if (n == 1) return t[0];
    m = fun(t, n - 1) + t[n - 1];
    return m;
}
int main(void)
{
    int a[] = {11, 4, 6, 3, 8, 2, 3, 5, 9, 2};
    printf("%d\n", fun(a, 10));
    return 0;
}
~~~`,
          src: "辅导 习题解答 第9章 读程序5 p141；教材 习题 读程序5 p271"
        },
        idea: {
          key: R`fun(t,n) = 前 n−1 个的和 + 第 n 个，出口 fun(t,1)=t[0]，所以就是全部元素之和。`,
          how: [R`11+4+6+3+8+2+3+5+9+2`],
          refs: [{ src: "教材 p271", text: R`if(n==1) return t[0]; else if(n>=2){m=fun(t,n-1)+t[n-1];return m;}` }]
        },
        first: R`看出口：n==1 返回 t[0]`,
        steps: [R`输出 ‹53›（gcc 实测）`],
        pitfall: R`2014 期末 读程序6 是 ‹t[n-1]+fun(t,n-2)›（隔一个取一个），别和这题混`,
        practice: "辅导 读程序5（p141）"
      },
      {
        id: "t13", th: "PPT p86", kind: "读程序", level: "期末", output: "9 9 8 8\n6 6\n16 4\n", name: "二维数组的元素和地址（例9-23、9-29）",
        signal: R`程序里出现 ‹*(a+i)›、‹*(*(a+i)+j)›、‹a[i]+j›、‹a+1›`,
        example: {
          q: R`写出程序的输出（教材直接打印地址，结果因机器而异；这里打印元素值和地址差）：
~~~c
#include <stdio.h>
int main(void)
{
    int a[3][4] = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11};
    printf("%d %d %d %d\n", *(a[2] + 1), *(*(a + 2) + 1), **(a + 2), *a[2]);
    printf("%d %d\n", *(*(a + 1) + 2), a[1][2]);
    printf("%d %d\n", (int)((char *)(a + 1) - (char *)a), (int)((char *)(a[0] + 1) - (char *)a[0]));
    return 0;
}
~~~`,
          src: "教材 例9-23 p248、例9-29 p251"
        },
        idea: {
          key: R`‹*(a+i)› 即 a[i]（列地址），再 + j、再 * 才是元素；行地址 +1 跨一行 16 字节，列地址 +1 跨一个 int 4 字节。`,
          how: [R`‹*(a[2]+1)›、‹*(*(a+2)+1)› 都是 a[2][1]=9`, R`‹**(a+2)›、‹*a[2]› 都是 a[2][0]=8`, R`‹*(*(a+1)+2)› 是 a[1][2]=6`, R`a+1 比 a 大 16 字节，a[0]+1 比 a[0] 大 4 字节`],
          refs: [{ src: "教材 p249", text: R`(1) * (行地址) == 列地址。(2) & (列地址) == 行地址。(3) * (列地址) == 地址中的元素值` }]
        },
        first: R`第一行 ‹9 9 8 8›`,
        steps: [R`输出 ‹9 9 8 8›、‹6 6›、‹16 4›（gcc 实测）`, R`教材 VC++ 结果：a、*a、a[0]、&a[0]、&a[0][0] 五个值相同（都是首地址），a+1 那一行比它大 16`],
        pitfall: R`以为 ‹*(a+2)› 是元素：它只做了一次 *，还是地址（列地址）`,
        practice: "教材 例9-23（p248）、例9-29（p251）"
      },
      {
        id: "t14", th: "PPT p84–85", kind: "辨析", level: "期末", nocheck: "判断题", name: "二维数组的指针表示（选择题10、17、18、26、32、43、45）",
        signal: R`‹int a[][3]…, (*p)[3]=a;› 后问哪个表达式是元素、哪个是地址、值是多少`,
        example: { q: R`判断下列说法是否正确。`, src: "辅导 习题解答 第9章 选择题10、17、18、26、32、43、45 p136–139；教材 习题 选择题10、17、18 p269–270" },
        idea: {
          key: R`数“几次 *”（‹[]› 也算一次）：二维数组名或行指针要做两次才到元素，一次是列地址，零次是行地址。`,
          how: [R`‹p[i][j]›、‹*(*(p+i)+j)›、‹(*(p+i))[j]›：元素`, R`‹*(p+i)›、‹p[i]›、‹p[i]+j›：列地址`, R`‹p+i›：行地址`],
          refs: [{ src: "教材 p248", text: R`由于 *(a+i)+j 是二维数组 a 的 i 行 j 列元素的首地址，所以，该元素的值等于 *(*(a+i)+j)` }]
        },
        choices: [
          { s: R`‹int a[][3]={1,…,12}, (*p)[3]=a;› 则 ‹*(*(p+1)+2)› 的值是 6`, ok: true, why: R`即 a[1][2]（选择题10 答案 C）` },
          { s: R`同上，‹p[i]+j› 能访问 a 数组元素`, ok: false, why: R`只做了一次 *，是 a[i][j] 的地址（选择题17 答案 D）` },
          { s: R`‹int a[4][3]=…, (*prt)[3]=a, *p=a[0];› 中 ‹*(*(a+1)+2)› 表示 a[1][2]`, ok: true, why: R`选择题18 答案 D；用 p 要写 ‹*(p+5)›` },
          { s: R`‹int a[3][4], (*p)[4]; p=a;› 则 ‹*(p+1)› 等价于 ‹&a[1][0]›`, ok: true, why: R`*(行地址)=列地址（选择题26 答案 C）` },
          { s: R`‹int c[4][5], (*p)[5]; p=c;› 中 ‹*(p+3)› 能正确引用 c 的元素`, ok: false, why: R`是第 3 行的列地址；能引用元素的是 ‹*(p[0]+2)›（选择题32 答案 D）` },
          { s: R`‹int w[3][4]={{0,1},{2,4},{5,8}}; int (*p)[4]=w;› 则 ‹p[1][1]› 的值是 4`, ok: true, why: R`w[1]={2,4,0,0}（选择题43 答案 D）` },
          { s: R`‹int a[4][10];› 中 ‹*(a+i)[j]› 就是 a[i][j]`, ok: false, why: R`[] 比 * 优先，它是 ‹*(*(a+i+j))›；其余三种 ‹*(&a[0][0]+10*i+j)›、‹*(*(a+i)+j)›、‹*(a[i]+j)› 都对（选择题45 答案 B）` }
        ],
        first: R`每个选项先数 * 和 [] 的个数`,
        steps: [R`正确：第 1、3、4、6 项`],
        pitfall: R`把 ‹*(p+1)› 当成元素`,
        practice: "辅导 选择题10、17、18、26、32、43、45（p136–139）"
      },
      {
        id: "t15", th: "PPT p87–89", kind: "读程序", output: " 0  1  2  3 \n 4  5  6  7 \n 8  9 10 11 \n\n 0  1  2  3 \n 4  5  6  7 \n 8  9 10 11 \n", name: "行指针和列指针输出二维数组（例9-24）",
        signal: R`同时定义 ‹int (*p)[4]› 和 ‹int *q›，分别用 ‹*(*(p+i)+j)› 和 ‹*(q+4*i+j)› 输出`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
int main(void)
{
    int a[3][4] = {0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11};
    int i, j, (*p)[4], *q;
    p = a;
    for (i = 0; i < 3; i++)
    { for (j = 0; j < 4; j++) printf("%2d ", *(*(p + i) + j)); printf("\n"); }
    printf("\n");
    q = a[0];
    for (i = 0; i < 3; i++)
    { for (j = 0; j < 4; j++) printf("%2d ", *(q + 4 * i + j)); printf("\n"); }
    return 0;
}
~~~`,
          src: "教材 例9-24 p249"
        },
        idea: {
          key: R`p 是行指针，p+i 指第 i 行；q 是列指针，按一维把 12 个元素数过去，第 i 行第 j 个是 ‹q+4*i+j›。`,
          how: [R`两种方法都按行输出 3 行 4 列`, R`中间多一个空行`],
          refs: [{ src: "教材 p249", text: R`p 为行指针，q 为列指针` }]
        },
        first: R`第一行 ‹ 0  1  2  3›`,
        steps: [R`两遍 3×4 矩阵，中间空一行（gcc 实测）`, R`教材写 ‹q=a;›（gcc 报类型不配警告），注释里给的 ‹q=a[0];› 才规范；第二个 printf 教材印成 ‹%zd›，是排版错误`],
        pitfall: R`把 ‹int (*p)[4]› 写成 ‹int *p[4]›`,
        practice: "教材 例9-24（p249）"
      },
      {
        id: "t16", tag: "拓", level: "拔高", kind: "读程序", output: "descending order:11 9 7 7 6 5 4 3 2 0 \nascending order:0 2 3 4 5 6 7 7 9 11 \n6 is in the array[5].\n", name: "库函数 qsort 排序、bsearch 查找（参考知识）",
        signal: R`调用 ‹qsort(a, n, sizeof(a[0]), 比较函数)›、‹bsearch(&key, a, n, sizeof(a[0]), 比较函数)›`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
#include <stdlib.h>
int cmpasc(const void *a, const void *b) { return *(int *)a - *(int *)b; }
int cmpdesc(const void *a, const void *b) { return *(int *)b - *(int *)a; }
int main(void)
{
    int i, a[10] = {3, 7, 9, 11, 0, 6, 7, 5, 4, 2}, *p, key = 6;
    qsort(a, 10, sizeof(a[0]), cmpdesc);
    printf("descending order:");
    for (p = a, i = 0; i < 10; i++) { printf("%d ", *p); p++; }
    qsort(a, 10, sizeof(a[0]), cmpasc);
    printf("\nascending order:");
    for (p = a, i = 0; i < 10; i++) { printf("%d ", *p); p++; }
    p = (int *)bsearch(&key, a, 10, sizeof(a[0]), cmpasc);
    if (p) printf("\n%d is in the array[%d].\n", key, (int)(p - &a[0]));
    else printf("\n%d isn't in the array.\n", key);
    return 0;
}
~~~`,
          src: "教材 9.4.3 参考知识 p246–247"
        },
        idea: {
          key: R`比较函数返回负数表示第一个在前；cmpdesc 把 b−a，就成了降序。bsearch 要求数组已升序，找到返回元素地址，‹p-&a[0]› 就是下标。`,
          how: [R`降序：11 9 7 7 6 5 4 3 2 0`, R`升序：0 2 3 4 5 6 7 7 9 11`, R`6 在升序数组下标 5`],
          refs: [{ src: "教材 p247", text: R`库函数 qsort、bsearch 在头文件 stdlib.h 中定义` }]
        },
        first: R`第一行是降序`,
        steps: [R`输出三行（gcc 实测；教材还先输出了原数组）`],
        pitfall: R`没排好序就调用 bsearch`,
        practice: "教材 参考知识（p246–247）"
      }
    ],

    pitfalls: [
      { wrong: R`‹int a[10]; a++;› 或 ‹*(++a)›`, why: R`数组名是地址常量，不能自增、不能赋值`, right: R`用指针变量：‹int *p=a; p++;›`, test: R`‹int a[]={1,2,3,4},*p=a;› 中 ‹*(++p)› 的值？`, ans: R`2`, link: "知识点 数组名是首地址常量" },
      { wrong: R`用 ‹*p++› 赋值后紧接着用 ‹*p++› 输出`, why: R`p 已经移到数组后面`, right: R`两次遍历之间 ‹p=a;›`, test: R`例9-14 的第二个循环从哪里开始读？`, ans: R`a[10] 的位置（数组外）`, link: "题型 忘了把指针拨回数组开头" },
      { wrong: R`‹double a[10],*s=a;› 中用 ‹*s+3› 表示 a[3]`, why: R`* 比 + 优先，‹*s+3› 是 a[0]+3`, right: R`‹*(s+3)› 或 ‹s[3]›`, test: R`‹*p+1› 和 ‹*(p+1)› 哪个是下一个元素？`, ans: R`‹*(p+1)›`, link: "知识点 下标法和指针法" },
      { wrong: R`认为二维数组中 ‹*(a+1)› 是元素 a[1][0]`, why: R`*(行地址) 只得到列地址`, right: R`元素要两次：‹**(a+1)› 或 ‹*(*(a+1)+0)›`, test: R`‹int a[3][4];› 中 ‹*(a+2)+3› 是什么？`, ans: R`a[2][3] 的地址`, link: "知识点 a[i][j] 的指针写法" },
      { wrong: R`行指针写成 ‹int *p[4];›`, why: R`没有括号就是指针数组`, right: R`‹int (*p)[4];›`, test: R`指向 ‹int a[5][6]› 的行指针怎么定义？`, ans: R`‹int (*p)[6]=a;›`, link: "知识点 行指针 int (*p)[4]" }
    ]
  });
})();
