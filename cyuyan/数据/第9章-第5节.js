/*
类型: 题型
标题: C语言 第9章 第5节 指针与字符串 —— 知识点和题型卡
科目: C语言
写入者: C语言科目项目
创建日期: 2026-12-07
状态: 完成

页码一律是印刷页。程序都用 gcc -std=c17 实测。
老师 PPT 的 9.4 节就是教材 9.5 节；PPT 例号比教材少一（PPT 例9-29 = 教材例9-30）。
gets 在 C11 已删除，gcc -std=c17 下用 scanf("%s") 代替（输入不含空格），卡片里注明。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "9.5",
    chapter: 9,
    title: "指针与字符串",
    pages: "教材 p249–254",
    sources: ["老师 PPT 第09章 p90–108（PPT 9.4 节）", "教材 9.5 p249–254（例9-25～9-32）", "教材 习题 编程4、11 p273", "辅导 习题解答 第9章 选择题2、5、13、15、16、19、24、28、44，读程序4、12、15 p134–147", "辅导 实验9 改错(1)(3)、填空(3)(4)、编程(2) p64–68"],
    updated: "2026-12-07",
    exam: R`总纲：字符指针处理字符串 4 套卷都考（3 套是读程序）——交换相邻字符、字符串连接、提取数字字符、求长度 ‹p-s›（2014 期末 选择25 就是 ‹fun("goodbye")› 返回 7）。2022 程序填空考子串计数（‹r=t›、‹*r=='\0'›）。选择题常问哪种字符串赋值错误（‹char a[10]; a="OK";›）。`,
    teacher: {
      ppt: "PPT 第 90–108 页（PPT 的 9.4 节）",
      items: [
        { t: R`字符串可以初始化给字符数组；^^字符串也可以赋给字符指针^^（即字符指针指向字符串）`, p: "PPT p91", go: "p1" },
        { t: R`^^1、用字符数组存放一个字符串，然后输出该字符串^^；^^2、用字符串指针指向一个字符串^^`, p: "PPT p92–93", go: "p1" },
        { t: R`^^说明：^^cpystr 一是复制，二是判断复制的字符是否为 '\0'；pa 和 pss、pb 和 pds 指向同一字符串`, p: "PPT p100", go: "p3" },
        { t: R`^^说明：^^可变与不可变的本质在于字符串常量与数组名首地址的不可变性、字符数组元素的变量特性；^^注意：^^‹cp=cstr;› 后原字符串常量再也引用不到`, p: "PPT p108", go: "p5" }
      ]
    },

    framework: {
      main: R`字符串有两种用法：放进字符数组 ‹char s[]="…"›，或让字符指针指向它 ‹char *p="…"›。指针里只放首字符的地址，%s 从这个地址输出到 '\0'。处理字符串的套路是 ‹while(*p) { …; p++; }›。字符指针和字符数组的区别：指针可以改指向、不能改常量内容；数组名不能改、元素可以改；指针要先指向有效空间再往里写。`,
      nodes: [
        { id: "A", go: "p1", col: 0, row: 0, kind: "map", label: "char s[]=\"…\"", sub: "整串放进数组" },
        { id: "P", go: "p1", col: 1, row: 0, kind: "map", label: "char *p=\"…\"", sub: "只放首地址" },
        { id: "W", go: "p2", col: 0, row: 1, kind: "func", label: "while(*p) p++;", sub: "遍历到 '\\0'" },
        { id: "F", go: "p3", col: 1, row: 1, kind: "func", label: "f(char *s)", sub: "字符指针作参数" },
        { id: "D", go: "p4", col: 2, row: 0, kind: "prop", label: "指针 vs 数组", sub: "赋值 · 可变性 · 先指向" }
      ],
      edges: [
        { from: "A", to: "W", label: "遍历" },
        { from: "P", to: "W", label: "遍历" },
        { from: "W", to: "F", label: "写成函数" },
        { from: "P", to: "D", label: "区别" }
      ],
      keys: [
        { q: R`‹char *ps="this is a book"; ps=ps+10; printf("%s",ps);› 输出什么？`, a: R`ps 指向 'b'，从这里输出到 '\0'：‹book›（教材 例9-27 p250）。` },
        { q: R`‹char a[10]; a="OK";› 为什么错？‹char *a; a="OK";› 呢？`, a: R`数组名是地址常量，不能赋值；指针变量可以，把字符串首地址赋给它（辅导 选择题13 答案 C）。` },
        { q: R`怎样用指针求字符串长度？`, a: R`‹char *p=s; while(*p!='\0') p++; return p-s;›——两指针相减就是字符个数（教材 习题 选择题16）。` }
      ]
    },

    points: [
      {
        group: "一、字符串的两种表示",
        items: [
          {
            id: "p1", th: "PPT p91–94", kind: "定义", name: "字符数组和字符指针", page: "教材 p249–250",
            body: R`① ^^用字符数组存放一个字符串^^：‹char string[]="I love China!";›，数组大小是字符数加 1（这里 14）。② ^^用字符串指针指向一个字符串^^：‹char *string="I love China!";›，==只是把字符串首字符的地址赋给指针==，绝不是把整个字符串放进指针。‹char *ps="C Language";› 等效于 ‹char *ps; ps="C Language";›。字符串指针和指向字符变量的指针定义一样，只是赋的值不同：‹char c,*p=&c;› 指向一个字符变量。`,
            notes: [R`字符串指针 ps 加 n 后指向第 n+1 个字符，‹printf("%s",ps)› 从这里输出到 '\0'（例9-27 输出 book）`],
            quiz: R`‹char *s="abc";› 中，s 里放的是什么？占几个字节（按教材）？`
          },
          {
            id: "p2", kind: "方法", name: "用指针遍历字符串", page: "教材 p251",
            body: R`遍历的标准写法：‹for(i=0;ps[i]!='\0';i++)›（指针也能用下标），或 ‹while(*p!='\0') { …; p++; }›，'\0' 的 ASCII 码是 0，可简写 ‹while(*p)›。==循环结束时 p 正好指向 '\0'==：所以 ‹p-s› 是长度；查找时“当前字符是 '\0'”就表示没找到（例9-28）。`,
            notes: [R`‹scanf("%s",ps);› 的前提是 ps 已经指向字符数组 st（例9-28 ‹char st[20],*ps=st;›）`],
            quiz: R`‹while(*p) p++;› 结束时 *p 是什么？`
          },
          {
            id: "p3", th: "PPT p99–102", kind: "方法", name: "字符指针作函数参数", page: "教材 p251–252",
            body: R`把字符数组名或字符指针传给 ‹char *› 形参，函数里就能读写主调函数的字符串。复制函数 ‹cpystr(char *pds,char *pss)› 的三种写法越来越短：① ‹while((*pds=*pss)!='\0'){pds++;pss++;}›；② ‹while((*pds++=*pss++)!='\0');›；③ ‹while(*pds++=*pss++);›——==先赋值，再判断赋的值是不是 0==，所以 '\0' 也被复制。`,
            notes: [R`printf 的格式串也可以是字符指针：‹char *PF="%d,%d\n"; printf(PF,a,b);›（例9-29）`],
            quiz: R`‹while(*pds++=*pss++);› 的循环体是什么？什么时候结束？`
          }
        ]
      },
      {
        group: "二、字符指针和字符数组的区别",
        items: [
          {
            id: "p4", kind: "结论", name: "存储和赋值方式不同", page: "教材 p252–253",
            body: R`① ==内存不同==：字符指针本身只占 2 或 4 字节（gcc 8 字节），存放首地址；字符数组由若干元素组成，存放整个字符串。② ==赋值方式不同==：指针可以 ‹char *ps; ps="C Language";›；数组只能在定义时初始化 ‹char s[]="C Language";›，!!不能写 ‹char s[20]; s="C Language";›!!，只能逐个元素赋值或用 strcpy。③ ==字符指针要先指向再使用==：!!‹char *cp; scanf("%s",cp);› 是错误的、危险的!!，应先 ‹cp=str;›。`,
            notes: [R`‹char str[10],*cp=str; scanf("%s",cp);› 合法，但输入不能超过 9 个字符（教材 p253）`],
            quiz: R`‹char a[10]; a="OK";› 和 ‹char *a; a="OK";› 哪个对？`
          },
          {
            id: "p5", th: "PPT p105–108", kind: "结论", name: "可变与不可变", page: "教材 p253–254",
            body: R`==字符指针的值（指向）可以改==，==字符数组名是固定地址，不能改==；==字符数组的元素可以改==，!!字符指针指向的字符串常量内容不能改!!。例9-32：‹char *cp="I love China!";› 后 ‹cp[7]='c';› 不合法，‹cp=cp+7;› 合法；‹cp=cstr;› 让 cp 指向数组后，‹cp[7]='c';› 就合法了。读取 ‹cp[7]›、‹*(cp+7)› 总是可以的。`,
            notes: [R`‹cp=cstr;› 之后原来那个字符串常量还在内存里，但没有指针指向它，再也引用不到（教材 p253）`],
            quiz: R`‹char *p="abc";› 能不能写 ‹p++;›？能不能写 ‹*p='x';›？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", th: "PPT p92–95", kind: "读程序", level: "期末", output: "I love China!\nI love China!\n14\nbook\n", name: "两种表示和 ps+n（例9-25～9-27）",
        signal: R`‹char *ps="…"; ps=ps+n; printf("%s",ps);›`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
int main(void)
{
    char string[] = "I love China!";
    char *str = "I love China!";
    char *ps = "this is a book"; int n = 10;
    printf("%s\n", string);
    printf("%s\n", str);
    printf("%d\n", (int)sizeof(string));
    ps = ps + n;
    printf("%s\n", ps);
    return 0;
}
~~~`,
          src: "教材 例9-25、9-26、9-27 p250"
        },
        idea: {
          key: R`%s 从给出的地址一直输出到 '\0'；ps+10 指向第 11 个字符 'b'。`,
          how: [R`数组 string 有 13 个字符 + '\0'，sizeof 是 14`, R`‹"this is a book"› 下标 10 是 'b'`],
          refs: [{ src: "教材 p250", text: R`当 ps = ps + 10 之后，ps 指向字符“b”，因此输出为 book` }]
        },
        first: R`前两行一样`,
        steps: [R`输出 ‹I love China!› 两行、‹14›、‹book›（gcc 实测）`],
        pitfall: R`数下标时漏数空格：t h i s ␣ i s ␣ a ␣ b，b 是第 10 号`,
        practice: "教材 例9-25～9-27（p250）；辅导 选择题5（p134）"
      },
      {
        id: "t2", th: "PPT p96", kind: "读程序", input: "book\n", output: "input a string:\nThere is a 'k' in the string.\n", name: "查找字符串里有没有 k（例9-28）",
        signal: R`循环找某个字符，找到就 break；循环后用 ‹ps[i]=='\0'› 判断没找到`,
        example: {
          q: R`输入 ‹book›，写出输出：
~~~c
#include <stdio.h>
int main(void)
{
    char st[20], *ps = st; int i;
    printf("input a string:\n");
    scanf("%s", ps);
    for (i = 0; ps[i] != '\0'; i++)
        if (ps[i] == 'k') { printf("There is a 'k' in the string.\n"); break; }
    if (ps[i] == '\0') printf("There is no 'k' in the string.\n");
    return 0;
}
~~~`,
          src: "教材 例9-28 p251"
        },
        idea: {
          key: R`找到就 break，此时 ps[i] 是 'k' 不是 '\0'，第二个 if 不成立；找不到时循环走到 '\0' 才停。`,
          how: [R`‹book› 的下标 3 是 'k'：输出找到`, R`若输入 ‹boo›：循环结束 ps[3]=='\0'，输出没找到`],
          refs: [{ src: "教材 p251", text: R`查找后的字符指针当前字符为'\0'表示未找到k字符` }]
        },
        first: R`先输出提示`,
        steps: [R`输出 ‹input a string:›、‹There is a 'k' in the string.›（gcc 实测）`],
        pitfall: R`去掉 break：找到后继续循环到 '\0'，两句都会输出`,
        practice: "教材 例9-28（p251）"
      },
      {
        id: "t3", th: "PPT p99–102", kind: "填空", level: "期末", output: "string a=CHINA\nstring b=CHINA\n", name: "不用 strcpy 复制字符串（例9-30、9-31）",
        signal: R`形参是两个字符指针，要求不能用 strcpy`,
        example: {
          q: R`补全 cpystr：
~~~c
#include <stdio.h>
void cpystr(char *pds, char *pss)
{
    while (【1】)
    {
        【2】;
        pss++;
    }
}
int main(void)
{
    char *pa = "CHINA", b[10], *pb;
    pb = b;
    cpystr(pb, pa);
    printf("string a=%s\nstring b=%s\n", pa, pb);
    return 0;
}
~~~`,
          src: "教材 例9-30 p251–252、例9-31 p252"
        },
        idea: {
          key: R`条件里同时做两件事：把 *pss 赋给 *pds，再判断赋的是不是 '\0'。`,
          how: [R`【1】‹(*pds=*pss)!='\0'›，括号不能少（!= 比 = 优先）`, R`【2】目标指针后移`, R`简化版：‹while(*pds++=*pss++);›`],
          refs: [{ src: "教材 p252", text: R`程序完成了两项工作：一是把 pss 指向的源字符串复制到 pds 所指向的目标字符串中，二是判断所复制的字符是否为'\0'` }]
        },
        blanks: [{ a: "(*pds = *pss) != '\\0'", why: "先赋值后判断，'\\0' 也会被复制；写 ‹*pds=*pss› 也可以" }, { a: "pds++", why: "也可写 ‹++pds›" }],
        first: R`【1】要带括号`,
        steps: [R`输出 ‹string a=CHINA›、‹string b=CHINA›（gcc 实测）`],
        pitfall: R`【1】写成 ‹*pds=*pss!='\0'›：先算 ‹*pss!='\0'›，赋给 *pds 的是 1`,
        practice: "教材 例9-30、9-31（p251–252）；辅导 读程序15（p143 起）"
      },
      {
        id: "t4", th: "PPT p107–108", kind: "读程序", output: "China!\nC C\nI love China!!\n", name: "可变与不可变（例9-32）",
        signal: R`同一个程序里字符指针先指向字符串常量、后指向字符数组，问哪些赋值合法`,
        example: {
          q: R`教材程序第 3 行 ‹cp[7]='c';› 不合法，已删去。写出输出：
~~~c
#include <stdio.h>
int main(void)
{
    char *cp = "I love China!", cstr[] = "I love China!!";
    cp = cp + 7;
    printf("%s\n", cp);
    cp = cp - 7;
    printf("%c %c\n", cp[7], *(cp + 7));
    cp = cstr;
    cp[7] = 'c'; cstr[7] = 'C';
    *(cp + 7) = 'c'; *(cstr + 7) = 'C';
    printf("%s\n", cstr);
    return 0;
}
~~~`,
          src: "教材 例9-32 p253"
        },
        idea: {
          key: R`指针可以移动；读常量可以，写常量不行；指向数组后就能写。最后一次赋值是 'C'。`,
          how: [R`cp+7 指向 'C'：输出 ‹China!›`, R`下标法、地址法读取：‹C C›`, R`cp 指向 cstr 后四次赋值，cstr[7] 最后是 'C'，没变`],
          refs: [{ src: "教材 p253", text: R`字符指针变量的值(即对字符的指向)是可以改变的,而字符数组名代表一个固定的地址值,是不可改变的` }]
        },
        first: R`第一行 ‹China!›`,
        steps: [R`输出 ‹China!›、‹C C›、‹I love China!!›（gcc 实测）`, R`教材印的结果第三行是 ‹I Love China!!!›，与程序不符，以 gcc 实测为准`],
        pitfall: R`以为 ‹cstr=cstr+7;› 也可以：数组名不能改`,
        practice: "教材 例9-32（p253）"
      },
      {
        id: "t5", kind: "辨析", level: "期末", nocheck: "判断题", name: "字符串赋值和字符指针（选择题2、5、13、15、19、24、28、44）",
        signal: R`选项是各种 ‹char a[]=…›、‹char *a=…›、‹a="…"›、‹strcpy(…)›，问哪个对或错`,
        example: { q: R`判断下列说法是否正确。`, src: "辅导 习题解答 第9章 选择题2、5、13、15、19、24、28、44 p134–139；教材 习题 选择题2、5、13、15、19 p268–270" },
        idea: {
          key: R`三条线：数组名不能赋值、不能 ++；指针要指向够大的可写空间；表达式是地址还是字符。`,
          how: [R`见到 ‹数组名=› 或 ‹++数组名›：错`, R`见到 ‹char a[];› 没长度也没初值：错`, R`见到 ‹ps+2›：是地址，不是字符`],
          refs: [{ src: "教材 p252", text: R`char string[20]; string={"C Language"}; //数组名看成是地址常量,不可赋值` }]
        },
        choices: [
          { s: R`‹char a[10]; a="OK";› 正确`, ok: false, why: R`数组名不能赋值（选择题13 答案 C）` },
          { s: R`‹char *a; a="OK";› 正确`, ok: true, why: R`把字符串首地址赋给指针` },
          { s: R`‹char *a="abcd";› 正确，‹char *a, a="abcd";› 也正确`, ok: false, why: R`后者把 a 定义了两次（选择题19 答案 A）` },
          { s: R`‹char *st="how are you"; char a[11],*p; strcpy(p=a+1,&st[4]);› 正确`, ok: true, why: R`从 a[1] 起放 ‹are you›，7 个字符加 '\0' 放得下（选择题2 答案 A）；‹strcpy(++a,st)›、‹char a[];› 都错` },
          { s: R`‹char s[]="ABCD"; printf("%s", s+1);› 输出 BCD`, ok: true, why: R`选择题5 答案 B` },
          { s: R`‹char str[]="Hello", *p=str;› 中 ‹*(p+5)› 是 '\0'`, ok: true, why: R`"Hello" 5 个字符，下标 5 是结束符（选择题24 答案 B）` },
          { s: R`‹char str[][10]={"China","Beijing"}, *p=&str[0][0];› 中 ‹printf("%s", p+10);› 输出 Beijing`, ok: true, why: R`每行 10 个字节，p+10 是 str[1][0]（选择题28 答案 B）` },
          { s: R`‹char s[20]="programming", *ps=s;› 中 ‹ps+2› 代表字符 o`, ok: false, why: R`‹ps+2› 是地址；‹s[2]›、‹ps[2]›、‹(ps+=2, *ps)› 才是 'o'（选择题44 答案 A）` },
          { s: R`‹char *s="abcde"; s+=2; printf("%ld\n",s);› 输出 cde`, ok: false, why: R`%ld 输出的是指针的值，即字符 c 的地址（选择题15 答案 C）` }
        ],
        first: R`先找数组名被赋值、被 ++ 的选项`,
        steps: [R`正确：第 2、4、5、6、7 项`],
        pitfall: R`把 ‹ps+2› 和 ‹ps[2]› 当成一回事`,
        practice: "辅导 选择题2、5、13、15、19、24、28、44"
      },
      {
        id: "t6", kind: "读程序", level: "期末", output: "abcDDfefDbD\n", name: "把指定字母改成大写（辅导 读程序4）",
        signal: R`‹while(*s){ if(*s==t) *s=…; s++; }›：字符指针逐个改字符`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
void ss(char *s, char t)
{
    while (*s)
    {
        if (*s == t) *s = t - 'a' + 'A';
        s++;
    }
}
int main(void)
{
    char str1[100] = "abcddfefdbd", c = 'd';
    ss(str1, c);
    printf("%s\n", str1);
    return 0;
}
~~~`,
          src: "辅导 习题解答 第9章 读程序4 p140；教材 习题 读程序4 p271"
        },
        idea: {
          key: R`‹t-'a'+'A'› 把小写 t 变成对应的大写；只改等于 'd' 的字符。`,
          how: [R`str1 中 4 个 d：下标 3、4、8、10`, R`全部改成 D`],
          refs: [{ src: "辅导 p140", text: R`参考答案：abcDDfefDbD` }]
        },
        first: R`数出所有 d`,
        steps: [R`输出 ‹abcDDfefDbD›（gcc 实测）`],
        pitfall: R`以为传进去的是副本，主函数的 str1 不会变：传的是数组首地址`,
        practice: "辅导 读程序4（p140）"
      },
      {
        id: "t7", kind: "读程序", level: "期末", output: "bcdefgha\n", name: "字符串循环左移一位（辅导 读程序12）",
        signal: R`‹p=s+1; t=*s; while(*p){*(p-1)=*p; p++;} *(p-1)=t;›`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
char *ss(char *s)
{
    char *p, t;
    p = s + 1; t = *s;
    while (*p) { *(p - 1) = *p; p++; }
    *(p - 1) = t;
    return s;
}
int main(void)
{
    char *p, str[10] = "abcdefgh";
    p = ss(str);
    printf("%s\n", p);
    return 0;
}
~~~`,
          src: "辅导 习题解答 第9章 读程序12 p143 起"
        },
        idea: {
          key: R`先存第一个字符，后面每个字符往前挪一位，最后把存的字符放到末尾；函数返回原来的首地址。`,
          how: [R`t='a'`, R`挪完是 b c d e f g h h`, R`循环结束 p 指向 '\0'，p-1 是最后一个字符，放 'a'`],
          refs: [{ src: "辅导", text: R`参考答案：bcdefgha` }]
        },
        first: R`t='a'`,
        steps: [R`输出 ‹bcdefgha›（gcc 实测）`],
        pitfall: R`把 'a' 放到 '\0' 的位置上，字符串就没有结束符了`,
        practice: "辅导 读程序12"
      },
      {
        id: "t8", kind: "读程序", level: "期末", input: "student\nteacher\n", output: "\nstudentteacher\n", name: "自己写字符串连接（辅导 读程序15）",
        signal: R`先 ‹while(*str1) str1++;› 走到末尾，再 ‹while(*str1++=*str2++);› 接上`,
        example: {
          q: R`输入 ‹student› 和 ‹teacher›，写出输出（原题用 gets，这里改成 scanf）：
~~~c
#include <stdio.h>
char *strcat2(char *str1, char *str2)
{
    char *t = str1;
    while (*str1) str1++;
    while (*str1++ = *str2++);
    return t;
}
int main(void)
{
    char s1[40], s2[20], *p1, *p2;
    scanf("%s", s1); scanf("%s", s2);
    p1 = s1; p2 = s2;
    printf("\n%s\n", strcat2(p1, p2));
    return 0;
}
~~~`,
          src: "辅导 习题解答 第9章 读程序15 p143 起；实验9 编程(3)"
        },
        idea: {
          key: R`t 先记住开头；str1 走到 '\0'，从那里开始复制 str2（连 '\0'）；返回 t。`,
          how: [R`连接后 s1 是 ‹studentteacher›`, R`printf 先输出一个空行`],
          refs: [{ src: "辅导", text: R`参考答案：student teacher（中间无空格）` }]
        },
        first: R`第一行是空行`,
        steps: [R`输出空行和 ‹studentteacher›（gcc 实测）`],
        pitfall: R`返回 str1：它已经走到末尾，输出空串`,
        practice: "辅导 读程序15；实验9 编程(3)（p68）"
      },
      {
        id: "t9", kind: "读程序", level: "期末", output: "7\n", name: "用两个指针相减求长度（2014 期末 选择25）",
        signal: R`‹char *p=s; while(*p!='\0') p++; return p-s;›`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
int fun(char *s)
{
    char *p = s;
    while (*p != '\0') p++;
    return p - s;
}
int main(void)
{
    printf("%d\n", fun("goodbye"));
    return 0;
}
~~~`,
          src: "教材 习题 选择题16 p270；辅导 选择题16 p135–136；2014 期末 选择25"
        },
        idea: {
          key: R`p 走到 '\0' 时，p 和 s 之间隔了 7 个字符。`,
          how: [R`g o o d b y e 共 7 个`],
          refs: [{ src: "教材 p238", text: R`两指针变量相减所得之差是两个指针所指数组元素之间相差的元素个数` }]
        },
        first: R`返回的是元素个数，不含 '\0'`,
        steps: [R`输出 ‹7›（选择题16 答案 D，gcc 实测）`],
        pitfall: R`算成 8（把 '\0' 也算上）`,
        practice: "教材 选择题16；2014 期末 选择25；总纲自测：手写“用指针统计字符串长度”"
      },
      {
        id: "t10", kind: "辨析", level: "期末", nocheck: "改错题", name: "求字符串长度的改错（实验9 改错1）",
        signal: R`函数 len 的形参和循环条件都有错`,
        example: {
          q: R`改正程序，使它返回字符串的实际长度：
~~~c
#include <stdio.h>
int len(char s)
{
    char *p = s;
    while (p != '\0') p++;
    return p - s;
}
int main(void)
{
    char str[80]; scanf("%s", str);
    printf("\"%s\" include %d characters.\n", str, len(str));
}
~~~`,
          src: "辅导 实验9 改错题(1) p64"
        },
        idea: {
          key: R`形参要接收地址：‹char *s›；循环看的是字符 ‹*p›，不是指针 p。`,
          how: [R`‹int len(char s)› 改为 ‹int len(char *s)›`, R`‹while(p!='\0')› 改为 ‹while(*p!='\0')›`, R`题目要求“可以包含空格”：‹scanf("%s",str)› 遇空格就停，要改成 ‹gets(str)›（C11 起用 ‹fgets(str,80,stdin)›，再去掉末尾换行）`],
          refs: [{ src: "辅导 p64", text: R`字符串中可以包含空格键、Tab键等，但回车结束符不计` }]
        },
        choices: [
          { s: R`‹char s› 应改为 ‹char *s›`, ok: true, why: R`实参 str 是地址` },
          { s: R`‹p!='\0'› 应改为 ‹*p!='\0'›`, ok: true, why: R`p 永远不等于 0，会一直走下去` },
          { s: R`‹return p-s;› 也要改成 ‹return p-s+1;›`, ok: false, why: R`p 停在 '\0'，p-s 正好是字符个数` },
          { s: R`‹scanf("%s",str)› 读不进空格，要改成读一整行`, ok: true, why: R`题目要求包含空格、Tab` }
        ],
        first: R`先看形参类型`,
        steps: [R`改正后：
~~~c
int len(char *s)
{
    char *p = s;
    while (*p != '\0') p++;
    return p - s;
}
~~~`],
        pitfall: R`只改形参不改循环条件`,
        practice: "辅导 实验9 改错(1)（p64）"
      },
      {
        id: "t11", kind: "辨析", nocheck: "改错题", name: "统计各字母出现次数的改错（实验9 改错3）",
        signal: R`‹ch=(*p)++;›、‹'a'<=ch<='z'›、‹gets(&str)›`,
        example: {
          q: R`改正程序中的错误（统计字符串中各字母出现的次数，不分大小写）：
~~~c
int i, a[26];
char ch, str[80], *p = str;
gets(&str);
for (i = 0; i < 26; i++) a[i] = 0;
while (*p)
{
    ch = (*p)++;
    ch = ch >= 'A' && ch <= 'Z' ? ch + 'a' - 'A' : ch;
    if ('a' <= ch <= 'z') a[ch - 'a']++;
}
~~~`,
          src: "辅导 实验9 改错题(3) p65"
        },
        idea: {
          key: R`三处错：gets 的参数、取字符后移指针、范围判断。`,
          how: [R`‹gets(&str)› 改为 ‹gets(str)›（或 ‹gets(p)›）`, R`‹ch=(*p)++;› 改为 ‹ch=*p++;›：取当前字符再后移`, R`‹'a'<=ch<='z'› 改为 ‹ch>='a'&&ch<='z'›`],
          refs: [{ src: "辅导 p65", text: R`移动指针统计不同字符出现的次数` }]
        },
        choices: [
          { s: R`‹ch=(*p)++;› 每次把当前字符加 1，p 不动，循环停不下来`, ok: true, why: R`要的是 ‹*p++›` },
          { s: R`‹'a'<=ch<='z'› 能正确判断小写字母`, ok: false, why: R`先算 ‹'a'<=ch› 得 0 或 1，再和 'z' 比，永远为真` },
          { s: R`‹gets(&str)› 应改为 ‹gets(str)›`, ok: true, why: R`数组名就是地址` }
        ],
        first: R`先看 ‹(*p)++› 和 ‹*p++› 的区别`,
        steps: [R`三处改正见上，其余不变`],
        pitfall: R`以为连写的比较 ‹a<=x<=b› 和数学一样`,
        practice: "辅导 实验9 改错(3)（p65）"
      },
      {
        id: "t12", kind: "填空", input: "3678\n", output: "3678\n", name: "数字串转成整数（实验9 填空3）",
        signal: R`逐个取数字字符 ‹*p-'0'›，按位数乘 10 的幂累加`,
        example: {
          q: R`选择填空（原题用 gets，这里改成 scanf）：
~~~c
#include <stdio.h>
#include <string.h>
int chnum(char *p)
{
    int num = 0, k, len, j;
    len = strlen(p);
    for (; 【1】; p++)
    {
        k = 【2】;
        j = (--len);
        while (【3】) { k = k * 10; }
        num = num + k;
    }
    return (num);
}
int main(void)
{
    char str[6];
    int n;
    scanf("%s", str);
    if (*str == '-') n = -chnum(str + 1);
    else n = chnum(str);
    printf("%d\n", n);
    return 0;
}
~~~
【1】A. ‹*p!='\0'› B. ‹*(++p)!='\0'› C. ‹*(p++)!='\0'› D. ‹len<>0›
【2】A. ‹*p› B. ‹*p+'0'› C. ‹*p-'0'› D. ‹*p-32›
【3】A. ‹--j› B. ‹j-->0› C. ‹-len› D. ‹len-->0›`,
          src: "辅导 实验9 程序填空(3) p66–67"
        },
        idea: {
          key: R`第一个字符是最高位：后面还有 len 位，就乘 len 次 10。`,
          how: [R`for 里已经有 p++，条件只判断不移动：A`, R`数字字符变数值：C`, R`j 是后面剩下的位数，乘 j 次：B`],
          refs: [{ src: "辅导 p67", text: R`将一个整数字符串转换为一个数，例如，字符串“3678”转换为数字 3678` }]
        },
        blanks: [{ a: "*p != '\\0'", why: "A：p++ 在 for 的第三部分" }, { a: "*p - '0'", why: "C：'3'-'0'=3" }, { a: "j-- > 0", why: "B：j=3 时乘 3 次 10" }],
        first: R`【1】选 A`,
        steps: [R`答案 A、C、B；输入 ‹3678› 输出 ‹3678›（gcc 实测）`],
        pitfall: R`【1】选 C：条件里又移了一次 p，会跳过字符`,
        practice: "辅导 实验9 填空(3)（p66–67）、编程(1)"
      },
      {
        id: "t13", kind: "填空", input: "abcdefg\n", output: "abc def g\n", name: "每 3 个字符后插一个空格（实验9 填空4）",
        signal: R`指针 p 读源串，下标 k 写目标串，i 计数，满足条件时多写一个空格`,
        example: {
          q: R`把 a 中字符复制到 b，每 3 个字符后加一个空格（原题用 gets，这里改成 scanf）：
~~~c
#include <stdio.h>
int main(void)
{
    int i, k = 0; char a[80], b[110], *p;
    p = a;
    scanf("%s", p);
    for (i = 1; 【1】; p++, k++, i++)
    {
        if (【2】) { b[k] = ' '; k++; }
        b[k] = *p;
    }
    b[k] = '\0';
    puts(b);
    return 0;
}
~~~`,
          src: "辅导 实验9 程序填空(4) p67"
        },
        idea: {
          key: R`i 是当前要复制的是第几个字符；第 4、7、10… 个字符前面要先放空格。`,
          how: [R`循环到 '\0' 为止`, R`‹i%3==1 && i!=1›：第 4、7 个前加空格`],
          refs: [{ src: "辅导 p67", text: R`字符串 a 为“abcdefg”，则字符串 b 为“abc def g”` }]
        },
        blanks: [{ a: "*p != '\\0'", why: "也可写 ‹*p›" }, { a: "i % 3 == 1 && i != 1", why: "也可写 ‹i>1 && (i-1)%3==0›" }],
        first: R`【1】‹*p!='\0'›`,
        steps: [R`输入 ‹abcdefg› 输出 ‹abc def g›（gcc 实测）`],
        pitfall: R`写成 ‹i%3==0›：空格加在第 3 个字符前面，变成 ‹ab cde fg›`,
        practice: "辅导 实验9 填空(4)（p67）"
      },
      {
        id: "t14", kind: "填空", level: "期末", output: "2\n", name: "数子串出现几次（总纲第 5 类）",
        signal: R`两个字符串 s、t，问 t 在 s 中出现几次；外层每次从 s 的下一个位置重新比`,
        example: {
          q: R`补全函数，统计 t 在 s 中出现的次数：
~~~c
#include <stdio.h>
int count(char *s, char *t)
{
    int n = 0; char *p, *r;
    while (*s)
    {
        p = s; 【1】;
        while (*r && *p == *r) { p++; r++; }
        if (【2】) n++;
        【3】;
    }
    return n;
}
int main(void)
{
    printf("%d\n", count("excellent students", "ent"));
    return 0;
}
~~~`,
          src: "复习总纲 第 5 类“子串计数”（2022 期末 程序填空同类）；教材 习题 编程4 p273"
        },
        idea: {
          key: R`每个起点 s 都让 p 从 s、r 从 t 同时往后比；r 走到 '\0' 说明 t 整个都对上了。`,
          how: [R`r 每次都要回到 t 的开头`, R`判断成功：‹*r=='\0'›`, R`起点后移一个字符`],
          refs: [{ src: "复习总纲", text: R`2022 程序填空 6 分，r=t、break、*r=='\0'` }]
        },
        blanks: [{ a: "r = t", why: "每个起点都从 t 的第一个字符比起" }, { a: "*r == '\\0'", why: "t 比完了才算出现一次" }, { a: "s++", why: "换下一个起点" }],
        first: R`【1】‹r=t›`,
        steps: [R`‹excellent› 一次、‹students› 一次，输出 ‹2›（gcc 实测）`],
        pitfall: R`【2】写成 ‹*p=='\0'›：那是 s 比完了，不是 t 比完了`,
        practice: "复习总纲 第 5 类；教材 编程4"
      },
      {
        id: "t15", kind: "编程", level: "期末", input: "computer\n3\n", output: "mputer\n", name: "从第 m 个字符开始复制（习题 编程4）",
        signal: R`写函数把字符串从第 m 个字符起复制成另一个字符串`,
        example: { q: R`输入一个字符串和 m，用指针编写函数把从第 m 个字符开始的全部字符复制到另一个字符串，并输出。`, src: "教材 习题 编程4 p273" },
        idea: {
          key: R`源指针先跳 m−1 个字符，再用复制字符串的写法。`,
          how: [R`‹p1+=m-1;›`, R`‹while(*p2++=*p1++);›`],
          refs: [{ src: "教材 p273", text: R`写一个函数，将此字符串中从 m 个字符开始的全部字符复制成为另一个字符串` }]
        },
        first: R`第 m 个字符的下标是 m−1`,
        steps: [R`程序：
~~~c
#include <stdio.h>
void copystr(char *p1, char *p2, int m)
{
    p1 = p1 + m - 1;
    while (*p2++ = *p1++);
}
int main(void)
{
    char a[81], b[81]; int m;
    scanf("%s", a);
    scanf("%d", &m);
    copystr(a, b, m);
    printf("%s\n", b);
    return 0;
}
~~~`, R`输入 ‹computer› 和 ‹3› 输出 ‹mputer›（gcc 实测）`],
        score: [R`形参用字符指针`, R`跳到第 m 个字符：加 m−1`, R`复制时连 '\0' 一起复制`],
        pitfall: R`写成 ‹p1+=m›：从第 m+1 个开始`,
        practice: "教材 习题 编程4（p273）"
      },
      {
        id: "t16", kind: "编程", input: "xyzabc\n", output: "abcdef\nxyzabc\n", name: "字符串简单加密和还原（实验9 编程2）",
        signal: R`用指针作参数，把每个小写字母换成后面第 3 个，x、y、z 回绕成 a、b、c`,
        example: { q: R`写两个函数：加密把小写字母变成其后第 3 个字母（x→a、y→b、z→c），解密还原。主函数输入字符串，输出加密结果和还原结果。`, src: "辅导 实验9 编程(2) p68" },
        idea: {
          key: R`‹(*s-'a'+3)%26+'a'› 处理回绕；解密是 ‹(*s-'a'+23)%26+'a'›（减 3 再加 26 防负数）。`,
          how: [R`while(*s) 逐个处理，只改小写字母`, R`函数直接改原数组`],
          refs: [{ src: "辅导 p68", text: R`把字符串中的小写字母变成其后面第3个字母，例如，a变为d……x、y、z则分别变成字母a、b、c` }]
        },
        first: R`先写出 x→a 的公式`,
        steps: [R`程序：
~~~c
#include <stdio.h>
void encode(char *s)
{
    while (*s)
    {
        if (*s >= 'a' && *s <= 'z') *s = (*s - 'a' + 3) % 26 + 'a';
        s++;
    }
}
void decode(char *s)
{
    while (*s)
    {
        if (*s >= 'a' && *s <= 'z') *s = (*s - 'a' + 23) % 26 + 'a';
        s++;
    }
}
int main(void)
{
    char str[81];
    scanf("%s", str);
    encode(str); printf("%s\n", str);
    decode(str); printf("%s\n", str);
    return 0;
}
~~~`, R`输入 ‹xyzabc› 输出 ‹abcdef›、‹xyzabc›（gcc 实测）`],
        score: [R`只改小写字母`, R`回绕正确（取余或分段判断）`, R`形参是字符指针，循环到 '\0'`],
        pitfall: R`直接 ‹*s+=3›：x 变成 '{'`,
        practice: "辅导 实验9 编程(2)（p68）"
      },
      {
        id: "t17", kind: "编程", input: "this6is78a9book\n", output: "thisisabook6789\n", name: "数字字符移到后面（习题 编程11）",
        signal: R`把字符串里的某类字符挑出来，按原顺序放到其余字符后面`,
        example: { q: R`输入字符串，用指针把其中的数字字符按原顺序移到其他字符之后。如 ‹this6is78a9book› 变成 ‹thisisabook6789›。`, src: "教材 习题 编程11 p273" },
        idea: {
          key: R`扫两遍：先把非数字依次写回原串前部，同时把数字存进临时数组；最后把临时数组接在后面。`,
          how: [R`读指针 p、写指针 q 都从 s 开始`, R`数字放进 d[]、用 n 计数，非数字 ‹*q++=*p›`, R`把 d 的 n 个数字接到 q 后面，补 '\0'`],
          refs: [{ src: "教材 p273", text: R`提取其中的数字字符，将其按序排列在其他字符之后` }]
        },
        first: R`想清楚“读”和“写”两个指针`,
        steps: [R`程序：
~~~c
#include <stdio.h>
void move(char *s)
{
    char d[81], *p = s, *q = s;
    int n = 0, i;
    while (*p)
    {
        if (*p >= '0' && *p <= '9') d[n++] = *p;
        else *q++ = *p;
        p++;
    }
    for (i = 0; i < n; i++) *q++ = d[i];
    *q = '\0';
}
int main(void)
{
    char s[81];
    scanf("%s", s);
    move(s);
    printf("%s\n", s);
    return 0;
}
~~~`, R`输入 ‹this6is78a9book› 输出 ‹thisisabook6789›（gcc 实测）`],
        score: [R`非数字保持原顺序写回前部`, R`数字保持原顺序接在后面`, R`末尾补 '\0'`],
        pitfall: R`d 没有结束标志，不能直接 strcat 或 %s；用数字个数 n 控制循环`,
        practice: "教材 习题 编程11（p273）"
      }
    ],

    pitfalls: [
      { wrong: R`‹char s[20]; s="C Language";›`, why: R`数组名是地址常量，不能赋值`, right: R`定义时初始化 ‹char s[20]="C Language";›，或 ‹strcpy(s,"C Language");›`, test: R`‹char *p; p="OK";› 合法吗？`, ans: R`合法，赋的是首地址`, link: "知识点 存储和赋值方式不同" },
      { wrong: R`‹char *cp; scanf("%s",cp);›`, why: R`cp 没指向任何空间，输入的字符串写到随机地址`, right: R`‹char str[10],*cp=str; scanf("%s",cp);›`, test: R`‹char *cp; gets(cp);› 有什么问题？`, ans: R`cp 未赋值`, link: "知识点 存储和赋值方式不同" },
      { wrong: R`‹char *p="abc"; p[0]='x';›`, why: R`字符串常量的内容不能修改`, right: R`要修改就用字符数组 ‹char p[]="abc";›`, test: R`‹char *p="abc"; p++;› 合法吗？`, ans: R`合法，改的是指向`, link: "知识点 可变与不可变" },
      { wrong: R`复制条件写 ‹*pds=*pss!='\0'›`, why: R`!= 优先级高于 =，赋进去的是比较结果 0 或 1`, right: R`‹(*pds=*pss)!='\0'› 或干脆 ‹*pds=*pss›`, test: R`‹while(*t++=*s++);› 会复制 '\0' 吗？`, ans: R`会`, link: "题型 不用 strcpy 复制字符串" },
      { wrong: R`用 ‹p-s+1› 算长度`, why: R`p 停在 '\0' 上，p-s 已经是字符个数`, right: R`‹return p-s;›`, test: R`‹fun("goodbye")› 返回几？`, ans: R`7`, link: "题型 用两个指针相减求长度" }
    ]
  });
})();
