/*
类型: 题型
标题: C语言 第8章 第7节 函数的递归调用 —— 知识点和题型卡
科目: C语言
写入者: C语言科目项目
创建日期: 2026-12-07
状态: 完成

页码一律是印刷页。程序都用 gcc -std=c17 实测。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "8.7",
    chapter: 8,
    title: "递归调用",
    pages: "教材 p192–195",
    sources: ["老师 PPT 第08章 p42–88（PPT 8.6 节）", "教材 8.7 p192–195（例8-6、例8-7，图8-3）", "教材 8.13 例8-26 p211", "辅导 习题解答 第8章 选择题9、14，读程序7 p125–132", "辅导 实验8 改错(1) p60"],
    updated: "2026-12-07",
    exam: "递归是第 8 章最大的得分点：4 套近年卷的读程序都有递归（‹num(n-2)+num(n-1)› 类、二分递归打印、fib）；程序填空考过递归求 xⁿ（2020）、递归逆序输出字符串（QXZ）；2014 读程序6 是数组上的递归求和。选择题考直接、间接递归都允许（辅导 选择9、14）。",
    teacher: {
      ppt: "PPT 第 42–88 页（PPT 的 8.6 节）",
      items: [
        { t: R`^^一个函数在它的函数体内调用它自身称为递归调用^^；^^在递归调用中，主调函数又是被调函数^^`, p: "PPT p42", go: "p1" },
        { t: R`防止无休止递归：^^常用的办法是加条件判断，满足某种条件后就不再作递归调用，然后逐层返回^^`, p: "PPT p42", go: "p2" },
        { t: R`图：^^直接调用本函数^^、^^间接调用本函数^^，^^应使用 if 语句控制结束调用^^`, p: "PPT p43", go: "p1" },
        { t: R`例8-6（PPT 编号例8-5）递归求 n!：^^注意整数溢出^^`, p: "PPT p44", go: "t1" },
        { t: R`^^如果n<0,n==0或n=1时都将结束函数的执行，否则就递归调用func函数自身^^`, p: "PPT p45", go: "t1" },
        { t: R`^^递推法^^比^^递归法^^更容易理解和实现，但有些问题只能用递归，典型是 Hanoi 塔`, p: "PPT p47", go: "p4" },
        { t: R`func(5) 的调用和返回过程（红色箭头：先逐级调用，再逐级返回）`, p: "PPT p48", go: "p3" },
        { t: R`Hanoi 塔：^^move^^(n-1,x,z,y)；输出 x→z；^^move^^(n-1,y,x,z)；动画演示 3 个盘子^^将2个盘子从A移到B^^、^^将1个盘子从A移到C^^、^^将2个盘子从B移到C^^`, p: "PPT p53、p55–88", go: "t3" }
      ]
    },

    framework: {
      main: R`递归 = 函数自己调用自己 + 一个不再调用的出口。写递归先写出口（n==0 或 n==1 时直接返回），再把规模缩小一步交给自己（n*f(n-1)）。执行分两段：先一层层往下调用（参数越来越小），到出口后再一层层往回返回、计算。读程序时画“调用栈表”，往下写参数，往上填返回值。`,
      nodes: [
        { id: "D", go: "p1", col: 0, row: 0, kind: "map", label: "递归调用", sub: "直接 / 间接" },
        { id: "E", go: "p2", col: 1, row: 0, kind: "prop", label: "出口", sub: "if 判断，不再调用" },
        { id: "S", go: "p3", col: 0, row: 1, kind: "func", label: "逐级调用", sub: "参数变小，压栈" },
        { id: "B", go: "p3", col: 1, row: 1, kind: "func", label: "逐级返回", sub: "从最里层往外算" },
        { id: "H", go: "p5", col: 2, row: 1, kind: "map", label: "Hanoi 塔", sub: "n-1 个、1 个、n-1 个" }
      ],
      edges: [
        { from: "D", to: "E", label: "必须有" },
        { from: "D", to: "S", label: "执行" },
        { from: "S", to: "B", label: "到出口后" },
        { from: "B", to: "H", label: "典型" }
      ],
      keys: [
        { q: R`递归函数没有出口会怎样？`, a: R`无休止地调用自身，最终栈溢出程序崩溃（教材 p192）。` },
        { q: R`‹void p(int n){ if(n>0){ p(n-1); printf("%d",n); } }›，p(3) 输出什么？`, a: R`123。先递归到 p(0) 返回，再在返回途中依次输出 1、2、3（⚠️未核验：自编小例，原理同例8-26）。` }
      ]
    },

    points: [
      {
        group: "一、递归的概念",
        items: [
          {
            id: "p1", th: "PPT p42–43", kind: "定义", name: "递归调用", page: "教材 p192",
            body: R`^^一个函数在它的函数体内调用它自身称为递归调用^^，这种函数叫递归函数；^^在递归调用中，主调函数又是被调函数^^，每调用一次进入新的一层。f 调 f 是==直接递归==；f1 调 f2、f2 又调 f1 是==间接递归==，C 语言==都允许==。`,
            notes: [R`辅导 选择9 答案 A「既允许直接递归调用，也允许间接递归调用」；选择14 funa 调 funb、funb 又调 funa 是间接递归（答案 B）`],
            quiz: R`funa 调用 funb，funb 又调用 funa，叫什么调用？`
          },
          {
            id: "p2", th: "PPT p42–43", kind: "规则", name: "递归必须有出口", page: "教材 p192",
            body: R`只写 ‹z=f(y);› 的函数会无休止地调用自身。^^常用的办法是加条件判断，满足某种条件后就不再作递归调用，然后逐层返回^^。写递归的套路：==先写出口（最小情况直接 return），再写“规模减一”的递归式==，如 ‹n!=1 (n=0,1)；n!=n×(n-1)! (n>1)›。`,
            notes: [R`辅导 实验8 改错(1) 和期末复习总纲的易错点：‹int fact(int n){ return n*fact(n-1); }› 没有出口，无限递归`],
            quiz: R`写出递归求 xⁿ 的出口和递归式。`
          },
          {
            id: "p3", th: "PPT p45、p48", kind: "过程", name: "先逐级调用，再逐级返回", page: "教材 p192–193",
            body: R`以 func(5) 求 5! 为例（图8-3）：func(5) 要算 ‹5*func(4)›，先调用 func(4)……一直到 func(1) 满足出口返回 1；然后 ==逐层返回==：func(2)=2×1=2，func(3)=6，func(4)=24，func(5)=120。每一层的形参 n 是==各自独立的局部变量==，返回时用的是本层的 n。`,
            notes: [R`读程序技巧：画一张表，往下一行写一次调用的参数，到出口后从下往上填返回值；输出语句在递归调用之前就“下去时输出”，在之后就“回来时输出”`],
            quiz: R`func(5) 一共调用了 func 几次（含 func(5) 自己）？`
          },
          {
            id: "p4", th: "PPT p47", kind: "比较", name: "递推和递归", page: "教材 p193",
            body: R`n! 也可以用^^递推法^^：从 1 乘到 n，一个循环搞定，==递推比递归更容易理解和实现==，也更快、更省内存。递归写起来短，但调用次数可能爆炸（例8-25 递归求 fib(40) 很慢，例8-21 求一个杨辉三角元素调用 139 次）。有些问题（Hanoi 塔）用递归最自然。`,
            notes: [],
            quiz: R`为什么 n 较大时递归求斐波那契数比循环慢得多？`
          },
          {
            id: "p5", th: "PPT p53、p87–88", kind: "方法", name: "Hanoi 塔的三步", page: "教材 p193–195",
            body: R`把 n 个盘子从 x 借助 y 移到 z：==① 把上面 n-1 个从 x 借助 z 移到 y；② 把最下面 1 个从 x 移到 z；③ 把 n-1 个从 y 借助 x 移到 z==。①③ 是规模 n-1 的同一问题，n==1 时直接移动是出口。n 个盘子共移动 ==2ⁿ-1== 次。`,
            notes: [R`2ⁿ-1 次是推导（每加一个盘子次数翻倍再加 1），教材 n=4 的输出正好 15 步 ⚠️未核验`],
            quiz: R`3 个盘子要移动几次？第一步把哪个盘子移到哪？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", th: "PPT p44–48", level: "期末", kind: "读程序", input: "5\n", output: "5!=120\n", name: "递归求 n!（例8-6）",
        signal: R`函数里 ‹if(n==0||n==1) f=1; else f=n*func(n-1);›，问某个 n 的结果或调用过程`,
        example: {
          q: R`输入 ‹5›，写出输出（删去了输入提示）：
~~~c
#include <stdio.h>
long func(int n)
{
    long f = -1;
    if (n < 0) printf("n<0, input error");
    else if (n == 0 || n == 1) f = 1;
    else f = n * func(n - 1);
    return f;
}
int main(void)
{
    int n;
    long y;
    scanf("%d", &n);
    y = func(n);
    printf("%d!=%ld\n", n, y);
    return 0;
}
~~~`,
          src: "教材 例8-6 p192–193"
        },
        idea: {
          key: R`往下调用到 func(1) 返回 1，再往回乘。`,
          how: [R`func(5)=5*func(4)`, R`func(4)=4*func(3)，func(3)=3*func(2)，func(2)=2*func(1)`, R`func(1)=1 → 2 → 6 → 24 → 120`],
          refs: [{ src: "教材 p193", text: R`进行4次递归调用后，func函数形参取得的值变为1，故不再继续递归调用而开始逐层返回主调函数` }]
        },
        first: R`func(5) 不满足出口，要先算 func(4)`,
        trace: { cols: ["调用", "n", "返回值"], rows: [["func(5)", "5", "5×24=120"], ["func(4)", "4", "4×6=24"], ["func(3)", "3", "3×2=6"], ["func(2)", "2", "2×1=2"], ["func(1)", "1", "1（出口）"]] },
        steps: [R`输出 ‹5!=120›（gcc 实测）`],
        pitfall: R`以为 func(1) 也要再调用 func(0)；或者 n 较大（如 13）时 int/long 溢出`,
        practice: "教材 例8-6（p192–193）；教材 第8章 编程题13（p224）"
      },
      {
        id: "t2", level: "期末", kind: "填空", output: "8.000000 1.000000\n", name: "递归求 x 的 y 次幂（辅导 读程序7，2020 卷）",
        signal: R`题目说“用递归”求幂、阶乘、累加：一空填出口条件，一空填缩小一步的递归式`,
        example: {
          q: R`补全递归函数，使程序输出 ‹8.000000 1.000000›：
~~~c
#include <stdio.h>
double fun(double x, int y)
{
    if (【1】) return 1.0;
    else return 【2】;
}
int main(void)
{
    printf("%f %f\n", fun(2, 3), fun(5, 0));
    return 0;
}
~~~`,
          src: "辅导 习题解答 第8章 读程序7 p132；期末复习总纲 母题8"
        },
        idea: {
          key: R`xʸ = x × xʸ⁻¹，y=0 时等于 1。`,
          how: [R`【1】出口：y 减到 0 就返回 1`, R`【2】x 乘以“少一次方”的结果`],
          refs: [{ src: "辅导 p132", text: R`if (y==0) return 1.0; else return x * fun(x, y-1);` }]
        },
        first: R`出口：‹y==0›`,
        blanks: [{ a: "y == 0", why: R`x⁰=1，y 每次减 1，最后一定到 0` }, { a: "x * fun(x, y - 1)", why: R`规模缩小一步：y 减 1，x 不变` }],
        steps: [R`fun(2,3)=2×2×2×1=8；fun(5,0) 直接返回 1（gcc 实测）`],
        pitfall: R`【2】写成 ‹x * fun(x-1, y)›（改错了参数），或出口写 ‹y==1› 导致 fun(5,0) 无限递归`,
        practice: "辅导 习题解答 第8章 读程序7（p132）；教材 第8章 编程题13（p224）"
      },
      {
        id: "t3", th: "PPT p53–88", level: "期末", kind: "读程序", input: "3\n", output: "a->c a->b c->b a->c b->a b->c a->c \n", name: "Hanoi 塔（例8-7）",
        signal: R`递归函数有两次自调用，中间夹一句输出：‹move(n-1,x,z,y); printf(…); move(n-1,y,x,z);›`,
        example: {
          q: R`输入 ‹3›，写出输出（原例每步后不留空格，这里加了空格便于看）：
~~~c
#include <stdio.h>
void move(int n, int x, int y, int z)
{
    if (n == 1)
        printf("%c->%c ", x, z);
    else
    {
        move(n - 1, x, z, y);
        printf("%c->%c ", x, z);
        move(n - 1, y, x, z);
    }
}
int main(void)
{
    int h;
    scanf("%d", &h);
    move(h, 'a', 'b', 'c');
    printf("\n");
    return 0;
}
~~~`,
          src: "教材 例8-7 p193–195（n=4 时教材给出 15 步）"
        },
        idea: {
          key: R`move(3,a,b,c) = move(2,a,c,b) + “a->c” + move(2,b,a,c)；每个 move(2,…) 再拆成 3 步。`,
          how: [R`move(2,a,c,b)：a->c、a->b、c->b（把 2 个从 a 借 c 移到 b）`, R`中间：a->c（最大的盘子）`, R`move(2,b,a,c)：b->a、b->c、a->c`],
          refs: [{ src: "教材 p194", text: R`当 n 大于等于 2 时, 移动的过程可分解为以下 3 个步骤。第一步, 把 A 上的 n-1 个圆盘移到 B 上。第二步, 把 A 上的一个圆盘移到 C 上。第三步，把B上的 n-1 个圆盘移到C上` }]
        },
        first: R`第一步是 move(1,a,b,c)：a->c`,
        trace: { cols: ["调用", "展开"], rows: [["move(3,a,b,c)", "move(2,a,c,b)；a->c；move(2,b,a,c)"], ["move(2,a,c,b)", "a->c；a->b；c->b"], ["move(2,b,a,c)", "b->a；b->c；a->c"]] },
        steps: [R`共 7 步：‹a->c a->b c->b a->c b->a b->c a->c›（gcc 实测）`],
        pitfall: R`move(n-1,x,z,y) 里 y、z 换了位置没跟上，把第一步写成 a->b`,
        practice: "教材 例8-7（p193–195）"
      },
      {
        id: "t4", level: "期末", kind: "读程序", input: "-258\n", output: "-258\n", name: "递归把整数按位输出（例8-26）",
        signal: R`递归调用写在输出语句前面：‹if(n/10!=0) f(n/10); putchar(n%10+'0');›，结果是正序输出`,
        example: {
          q: R`输入 ‹-258›，写出输出（删去了提示文字）：
~~~c
#include <stdio.h>
void convert(int n)
{
    int i;
    if ((i = n / 10) != 0)
        convert(i);
    putchar(n % 10 + '0');
}
int main(void)
{
    int number;
    scanf("%d", &number);
    if (number < 0)
    {
        putchar('-');
        number = -number;
    }
    convert(number);
    printf("\n");
    return 0;
}
~~~`,
          src: "教材 例8-26 p211"
        },
        idea: {
          key: R`先递归到最高位，返回途中依次输出：先 2、再 5、再 8。`,
          how: [R`负数先输出 '-'，再变成 258`, R`convert(258) 先调 convert(25)，convert(25) 先调 convert(2)`, R`convert(2)：2/10=0 不再递归，输出 '2'；返回后 convert(25) 输出 '5'，convert(258) 输出 '8'`],
          refs: [{ src: "教材 p211", text: R`每位数字转换成字符时，只需要将数字加上字符“0”即可` }]
        },
        first: R`先输出负号 '-'`,
        trace: { cols: ["调用", "i=n/10", "返回时输出"], rows: [["convert(258)", "25", "'8'（最后）"], ["convert(25)", "2", "'5'"], ["convert(2)", "0（出口）", "'2'（最先）"]] },
        steps: [R`输出 ‹-258›（gcc 实测）；把 putchar 移到递归调用前面，就会输出 ‹-852›`],
        pitfall: R`以为“先算个位”就先输出个位，得到 852`,
        practice: "教材 例8-26（p211）；辅导 实验8 编程(3)（p64）"
      },
      {
        id: "t5", level: "期末", kind: "填空", output: "olleh\n", name: "递归逆序输出字符串（QXZ 卷）",
        signal: R`要逆序输出字符串或数字且要求用递归：先递归处理“后面的部分”，回来时再输出当前字符`,
        example: {
          q: R`补全函数，使程序输出 ‹olleh›：
~~~c
#include <stdio.h>
void rev(char s[], int i)
{
    if (【1】) return;
    【2】;
    putchar(s[i]);
}
int main(void)
{
    char s[] = "hello";
    rev(s, 0);
    printf("\n");
    return 0;
}
~~~`,
          src: "2020-2021-1 QXZ 期末卷 递归逆序输出字符串（改成数组下标写法，指针写法见第 9 章）"
        },
        idea: {
          key: R`出口是走到字符串结尾 '\0'；先把第 i 个之后的部分逆序输出，再输出第 i 个。`,
          how: [R`rev(s,0) → rev(s,1) → … → rev(s,5) 遇到 '\0' 返回`, R`返回途中依次输出 s[4]、s[3]、…、s[0]`],
          refs: [{ src: "期末复习总纲 母题8", text: R`void rev(char *s) { if (*s == '\0') return; rev(s + 1); putchar(*s); }` }]
        },
        first: R`【1】出口：‹s[i]=='\0'›`,
        blanks: [{ a: "s[i] == '\\0'", why: R`走到结束标志就不再递归` }, { a: "rev(s, i + 1)", why: R`先处理后面的字符，回来再输出自己，就是逆序` }],
        steps: [R`输出 ‹olleh›（gcc 实测）；把 putchar 放到递归调用前面就是正序输出 ‹hello›`],
        pitfall: R`【2】写成 ‹rev(s, i)›（参数没变小，无限递归）`,
        practice: "辅导 实验8 改错(2)（逆序字符串，p61）"
      },
      {
        id: "t6", level: "期末", kind: "读程序", output: "36\n", name: "数组上的递归求和（2014 读程序6）",
        signal: R`递归函数的参数是数组和个数 n，每次 ‹t[n-1]+fun(t,n-2)› 之类让 n 变小`,
        example: {
          q: R`写出程序的输出（原卷形参写作 ‹int *t›，和 ‹int t[]› 等价）：
~~~c
#include <stdio.h>
int fun(int t[], int n)
{
    int m;
    if (n == 1) return t[0];
    else if (n >= 2)
    {
        m = t[n - 1] + fun(t, n - 2);
        return m;
    }
    return 0;
}
int main(void)
{
    int a[] = {11, 4, 5, 4, 7, 2, 3, 12, 9, 2, 1};
    printf("%d\n", fun(a, 11));
    return 0;
}
~~~`,
          src: "2014 期末 读程序6（补了最后的 return 0，原卷 n 为奇数时用不到）"
        },
        idea: {
          key: R`n 每次减 2：11、9、7、5、3、1，取的是 t[10]、t[8]、t[6]、t[4]、t[2]，到 n=1 返回 t[0]。`,
          how: [R`t[10]=1，t[8]=9，t[6]=3，t[4]=7，t[2]=5，t[0]=11`, R`和：1+9+3+7+5+11=36`],
          refs: [{ src: "教材 p192", text: R`由于每次递归调用的实参为 n-1，即把 n-1 的值赋予形参 n` }]
        },
        first: R`fun(a,11) = a[10] + fun(a,9) = 1 + …`,
        trace: { cols: ["n", "取的元素", "返回"], rows: [["11", "t[10]=1", "1+35=36"], ["9", "t[8]=9", "9+26=35"], ["7", "t[6]=3", "3+23=26"], ["5", "t[4]=7", "7+16=23"], ["3", "t[2]=5", "5+11=16"], ["1", "出口 t[0]=11", "11"]] },
        steps: [R`输出 ‹36›（gcc 实测）`],
        pitfall: R`把下标当成从 1 数，取成 t[11]、t[9]……；或者以为 n 每次减 1`,
        practice: "2014 期末 读程序6"
      },
      {
        id: "t7", level: "期末", kind: "辨析", nocheck: "改错题，原程序故意有错", name: "递归和 static 求阶乘改错（辅导 实验8 改错(1)）",
        signal: R`求阶乘的函数里有 static 变量或递归，主函数又乘了一遍，问错在哪`,
        example: {
          q: R`辅导实验8 改错(1)：求 n 的阶乘。指出并改正错误：
~~~c
#include <stdio.h>
int fun(int n)
{
    static int p = 1;
    p = p * n;
    return p;
}
int main(void)
{
    int n, i, f = 0;
    scanf("%d", &n);
    for (i = 1; i <= n; i++) f = f * fun(i);
    printf("%d!=%d\n", n, f);
}
~~~`,
          src: "辅导 实验8 改错(1) p60"
        },
        idea: {
          key: R`static 的 p 已经把 1×2×…×i 累乘好了，fun(i) 返回的就是 i!；main 里只要取最后一次的返回值。`,
          how: [R`错 1：f 初值 0，乘什么都是 0`, R`错 2：fun(i) 已是 i!，再乘起来就成了 1!×2!×…×n!`, R`改法：‹f = fun(i);›（或者 f=1 且 fun 不用 static）`],
          refs: [{ src: "教材 p204", text: R`静态局部变量在编译时赋初值，即只赋初值一次` }]
        },
        first: R`f=0 是第一处错`,
        steps: [R`改正后：
~~~c
#include <stdio.h>
int fun(int n)
{
    static int p = 1;
    p = p * n;
    return p;
}
int main(void)
{
    int n, i, f = 1;
    scanf("%d", &n);
    for (i = 1; i <= n; i++) f = fun(i);
    printf("%d!=%d\n", n, f);
    return 0;
}
~~~`, R`输入 5 输出 ‹5!=120›（gcc 实测）；递归写法见题型 1`],
        pitfall: R`只改 f=1 不改 ‹f=f*fun(i)›，结果变成 1!×2!×3!×4!×5!=34560`,
        practice: "辅导 实验8 改错(1)（p60）"
      }
    ],

    pitfalls: [
      { wrong: R`递归函数没写出口：‹int fact(int n){ return n*fact(n-1); }›`, why: R`没有不再调用的分支，无限递归直到栈溢出`, right: R`‹if(n<=1) return 1; return n*fact(n-1);›`, test: R`写递归时第一句通常写什么？`, ans: R`出口：最小规模直接 return`, link: "知识点 递归必须有出口" },
      { wrong: R`递归调用的参数没变小：‹rev(s, i)›`, why: R`每次参数一样，永远到不了出口`, right: R`每次让规模变小：‹rev(s, i+1)›、‹f(n-1)›`, test: R`‹int g(int n){ if(n==0) return 0; return g(n+1); }› g(3) 会怎样？`, ans: R`n 越来越大，永远到不了 0，无限递归`, link: "知识点 递归必须有出口" },
      { wrong: R`读程序时把“递归调用后面的输出”当成往下调用时就输出`, why: R`调用语句后面的代码要等内层全部返回后才执行，所以顺序是倒过来的`, right: R`画调用表：调用前的语句往下执行，调用后的语句往上执行`, test: R`例8-26 把 putchar 放到 convert(i) 前面，输入 258 输出什么？`, ans: R`852`, link: "知识点 先逐级调用，再逐级返回" }
    ]
  });
})();
