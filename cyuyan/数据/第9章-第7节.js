/*
类型: 题型
标题: C语言 第9章 第7节 多级指针 —— 知识点和题型卡
科目: C语言
写入者: C语言科目项目
创建日期: 2026-12-07
状态: 完成

页码一律是印刷页。程序都用 gcc -std=c17 实测。
老师 PPT 的 9.6 节就是教材 9.7 节；PPT 例号比教材少一（PPT 例9-35 = 教材例9-36）。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "9.7",
    chapter: 9,
    title: "多级指针",
    pages: "教材 p257–263",
    sources: ["老师 PPT 第09章 p121–143（PPT 9.6 节）", "教材 9.7 p257–263（例9-36～9-42、表9-1、表9-2）", "教材 习题 编程7 p273", "辅导 习题解答 第9章 选择题9、14、35、39，读程序8、11 p134–147"],
    updated: "2026-12-07",
    exam: R`总纲：二级指针、main 参数 4 套卷没考，属于“偶尔”；但 ‹int (*p)[3]› 和 ‹int *p[3]› 的区别是 PPT 第 126–127 张标红，选择题爱考（辅导 选择题14 ‹char *ps[2]› 是什么）。字符串指针数组（星期名、国名排序）常出现在读程序里。`,
    teacher: {
      ppt: "PPT 第 121–143 页（PPT 的 9.6 节）",
      items: [
        { t: R`指针数组说明的一般形式：^^类型说明符 *数组名[数组长度]^^（红线）`, p: "PPT p122", go: "p1" },
        { t: R`例9-36 说明：^^*pa[i] 表示 i 行 0 列元素值^^；^^pc[i] 表示 0 行 i 列的值^^；^^*(pc+i) 表示 0 行 i 列的值^^`, p: "PPT p124", go: "p2" },
        { t: R`参考知识：^^*(行指针)^^ 等于 ^^列指针^^，如 ^^*(pa+i)^^；^^&(列指针)^^ 等于 ^^行指针^^；*(列指针) 等于元素值，如 ^^*(pc+i)^^（PPT 原文用 == 表示“等于”）`, p: "PPT p125", go: "p2" },
        { t: R`^^注意：^^指针数组和二维数组指针变量都能表示二维数组，但意义不同；^^在一般形式中“*指针数组名”两边不能有括号^^`, p: "PPT p126", go: "p3" },
        { t: R`^^int *pc[3];^^ 表示 ^^pc^^ ^^是一个指针数组^^；^^注意：^^name[0]、name[1]… 中存放的是字符串首地址，而并非具体字符串`, p: "PPT p127", go: "p4" },
        { t: R`^^如果一个指针变量存放的又是另一个指针变量的地址，则称这个指针变量为指向指针的指针变量。^^直接指向叫^^单级间址^^，通过指向指针的指针访问叫^^二级间址^^`, p: "PPT p133", go: "p5" },
        { t: R`main 的函数头：^^main (argc,argv)^^，加上形参说明写成 ^^main (int argc,char *argv[])^^`, p: "PPT p138", go: "p7" },
        { t: R`命令行：^^可执行文件名 参数 参数……;^^；例9-42 每循环^^一次 argc 值减 1^^`, p: "PPT p139、p143", go: "p7" }
      ]
    },

    framework: {
      main: R`元素是指针的数组叫指针数组 ‹int *pa[3]›，常用来指向二维数组的各行或一组字符串；它和行指针 ‹int (*p)[3]› 只差一对括号，意义完全不同。存放指针变量地址的指针叫指向指针的指针 ‹char **p›，‹*p› 是它指向的那个指针，‹**p› 才是最终的数据。main 也可以带参数 ‹int main(int argc, char *argv[])›，从命令行接收字符串。`,
      nodes: [
        { id: "A", go: "p1", col: 0, row: 0, kind: "map", label: "int *pa[3]", sub: "3 个指针组成的数组" },
        { id: "R", go: "p3", col: 1, row: 0, kind: "prop", label: "≠ int (*p)[3]", sub: "一个行指针" },
        { id: "S", go: "p4", col: 0, row: 1, kind: "map", label: "char *name[]", sub: "每个元素指一个字符串" },
        { id: "P", go: "p5", col: 1, row: 1, kind: "func", label: "char **p = name", sub: "*p 是字符串，**p 是首字符" },
        { id: "M", go: "p7", col: 2, row: 1, kind: "func", label: "main(argc, argv)", sub: "argv 是字符串指针数组" }
      ],
      edges: [
        { from: "A", to: "R", label: "别混" },
        { from: "A", to: "S", label: "指向字符串" },
        { from: "S", to: "P", label: "指向元素" },
        { from: "S", to: "M", label: "同一结构" }
      ],
      keys: [
        { q: R`‹char *ps[2]={"abc","1234"};› 中 ps 是什么？‹ps[1][2]› 是什么？`, a: R`ps 是有 2 个元素的指针数组，存两个字符串的地址；ps[1][2] 是 '3'（辅导 选择题14）。` },
        { q: R`排序一组字符串时，为什么用指针数组更快？`, a: R`只交换指针数组元素里的地址，不用 strcpy 搬动字符串本身（教材 例9-38 p260）。` },
        { q: R`命令行 ‹E24 BASIC FoxPro FORTRAN› 时 argc 是几？`, a: R`4，文件名本身也算一个参数（教材 p263）。` }
      ]
    },

    points: [
      {
        group: "一、指针数组",
        items: [
          {
            id: "p1", th: "PPT p122", kind: "定义", name: "指针数组的定义", page: "教材 p257",
            body: R`元素值都是指针的数组叫指针数组，是一组有序的指针，所有元素指向相同的数据类型。一般形式：^^类型说明符 *数组名[数组长度]^^，类型说明符是==元素所指变量的类型==。‹int *pa[3];› 表示 pa 有 3 个元素，每个元素都是指向 int 的指针。`,
            notes: [],
            quiz: R`‹char *p[10];› 有几个元素？每个元素是什么？`
          },
          {
            id: "p2", th: "PPT p123–125", kind: "方法", name: "用指针数组指向二维数组的各行", page: "教材 p257–258",
            body: R`‹int a[3][3]; int *pa[3]={a[0],a[1],a[2]};› 让每个元素指向一行的首元素。于是 ^^*pa[i] 表示 i 行 0 列元素值^^，‹pa[i][j]› 就是 a[i][j]。对比列指针 ‹int *pc=a[0];›：^^pc[i]、*(pc+i) 表示 0 行 i 列的值^^；行指针 ‹int (*pr)[3]=a;› 每加 1 移一行，‹pr[i][j]› 也是 a[i][j]。`,
            notes: [R`表9-1、9-2：行地址 a、a+i、&a[i]；列地址 a[i]、a[i]+j、&a[i][j]、*a、*(a+i)、*(a+i)+j；行地址赋给行指针，列地址赋给列指针（教材 p258）`],
            quiz: R`‹int *pa[3]={a[0],a[1],a[2]};› 中 ‹*pa[1]› 是哪个元素？`
          },
          {
            id: "p3", th: "PPT p126–127", kind: "结论", name: "指针数组和行指针的区别", page: "教材 p258",
            body: R`两者都能表示二维数组，但意义不同：==行指针 ‹int (*pr)[3];› 是一个变量==，指向含 3 个元素的一维数组，括号不能少；==指针数组 ‹int *pc[3];› 是 3 个指针==，pc[0]、pc[1]、pc[2] 都是指针变量，^^“*指针数组名”两边不能有括号^^。判断方法：名字先和 [] 结合就是数组，先和 * 结合（被括号括住）就是指针。`,
            notes: [],
            quiz: R`‹int (*p)[3];› 和 ‹int *p[3];› 各占多少个指针的空间？`
          },
          {
            id: "p4", th: "PPT p127–131", kind: "方法", name: "字符串指针数组", page: "教材 p258–260",
            body: R`指针数组常用来表示一组字符串：‹char *name[]={"Illegal day","Monday",…};›，==name[0]、name[1]… 里存的是字符串首地址，并非字符串本身==。它也能作函数参数：‹char *day_name(char *name[],int n)›。排序一组字符串时（例9-38），用 ‹strcmp(name[k],name[j])› 比较，需要交换时==只交换 name[i]、name[k] 两个地址==，不搬动字符串，比二维字符数组 + strcpy（例7-22）快，也不受各串长度不同的影响。`,
            notes: [R`例9-39 用 qsort、bsearch 对二维字符数组排序和查找，是参考内容`],
            quiz: R`例9-38 排序后，内存里 "CHINA" 这几个字符搬动了吗？`
          }
        ]
      },
      {
        group: "二、指向指针的指针",
        items: [
          {
            id: "p5", th: "PPT p133–135", kind: "定义", name: "二级指针 char **p", page: "教材 p261",
            body: R`^^如果一个指针变量存放的又是另一个指针变量的地址，则称这个指针变量为指向指针的指针变量^^。指针直接指向变量叫^^单级间址^^，通过指向指针的指针访问变量叫^^二级间址^^。定义 ‹char **p;›，相当于 ‹*(*p)›：p 指向一个字符指针，‹*p› 是那个字符指针，‹**p› 是字符。指针数组名 name 就是“指向指针的指针”：‹name+i› 是 name[i] 的地址，可以 ‹p=name+i;›。`,
            notes: [R`‹p=name+2;› 后 ‹printf("%s",*p);› 输出 name[2] 指的字符串；用 %o 输出 *p 则是一个地址（教材 p261–262）`],
            quiz: R`‹char *name[]={"BASIC","C"}, **p=name;› 中 ‹*p›、‹**p› 各是什么？`
          },
          {
            id: "p6", kind: "方法", name: "用二级指针遍历指针数组", page: "教材 p262",
            body: R`例9-40：‹p=name+i; printf("%s\n",*p); printf("%c\n",**p);› 依次输出每个字符串和它的首字符（‹*p› 是字符串，‹*(*p)› 即它的首字符）。例9-41：‹int *num[5]={&a[0],…,&a[4]}; int **p=num;›，循环里 ‹printf("%d\t",*(*p)); p++;› 依次输出 a 的元素——==p++ 移到下一个指针元素，*(*p) 取它所指的整数==。`,
            notes: [],
            quiz: R`例9-41 中 ‹**p++› 先做什么？`
          }
        ]
      },
      {
        group: "三、main 函数的参数",
        items: [
          {
            id: "p7", th: "PPT p138–143", kind: "规则", name: "argc 和 argv", page: "教材 p262–263",
            body: R`main 最多两个参数，习惯写成 ^^main (int argc,char *argv[])^^：argc 是==命令行参数个数（文件名本身也算一个）==，argv 是字符串指针数组，各元素指向命令行上的各个字符串，argv[0] 是文件名。参数值由操作系统在运行时从命令行传入，形式 ^^可执行文件名 参数 参数……^^。例9-42：‹while(argc-->1) printf("%s\n",*++argv);› 每循环^^一次 argc 值减 1^^，先 ++ 再取，所以从 argv[1] 开始输出，文件名不输出。`,
            notes: [],
            quiz: R`命令行 ‹E24 BASIC FoxPro FORTRAN› 时 argv[2] 是什么？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", th: "PPT p123–124", kind: "读程序", level: "期末", output: "3,1,1\n5,4,5\n7,7,9\n1,1,1\n4,2,2\n7,3,3\n1,2,3\n4,5,6\n7,8,9\n", name: "指针数组、行指针、列指针（例9-36）",
        signal: R`同一个程序里有 ‹int *pa[3]›、‹int (*pr)[3]›、‹int *pc›，分别输出`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
int main(void)
{
    int a[3][3] = {1, 2, 3, 4, 5, 6, 7, 8, 9};
    int *pa[3] = {a[0], a[1], a[2]};
    int (*pr)[3] = a;
    int *pc = a[0];
    int i;
    for (i = 0; i < 3; i++)
        printf("%d,%d,%d\n", a[i][2 - i], *a[i], *(*(a + i) + i));
    for (i = 0; i < 3; i++)
        printf("%d,%d,%d\n", *pa[i], pc[i], *(pc + i));
    for (i = 0; i < 3; i++)
        printf("%d,%d,%d\n", pr[i][0], pr[i][1], pr[i][2]);
    return 0;
}
~~~`,
          src: "教材 例9-36 p257–258"
        },
        idea: {
          key: R`‹*a[i]›、‹*pa[i]› 是第 i 行第 0 列；‹pc[i]›、‹*(pc+i)› 是第 0 行第 i 列；‹pr[i][j]› 是 a[i][j]。`,
          how: [R`第 1 组：副对角线 a[i][2-i]、行首 a[i][0]、主对角线 a[i][i]`, R`第 2 组：行首、第 0 行的第 i 个（两次）`, R`第 3 组：整行`],
          refs: [{ src: "教材 p258", text: R`*a[i] 表示 i 行 0 列元素值；*((a+i)+i) 表示 i 行 i 列的元素值；*pa[i] 表示 i 行 0 列元素值；由于 pc 与 a[0] 相同，故 pc[i] 表示 0 行 i 列的值` }]
        },
        first: R`第一行 ‹3,1,1›`,
        steps: [R`输出 9 行：‹3,1,1› ‹5,4,5› ‹7,7,9› ‹1,1,1› ‹4,2,2› ‹7,3,3› ‹1,2,3› ‹4,5,6› ‹7,8,9›（gcc 实测）`],
        pitfall: R`把 ‹pc[i]› 当成第 i 行：pc 是列指针，加 1 只移一个元素`,
        practice: "教材 例9-36（p257–258）"
      },
      {
        id: "t2", th: "PPT p128", kind: "读程序", input: "5\n", output: "input Day No:Day No: 5->Friday\n", name: "指针数组作函数参数（例9-37）",
        signal: R`实参是 ‹char *name[]›，形参 ‹char *name[]›，函数里 ‹*name›、‹*(name+n)›`,
        example: {
          q: R`输入 ‹5›，写出输出：
~~~c
#include <stdio.h>
#include <stdlib.h>
char *day_name(char *name[], int n)
{
    char *pp1, *pp2;
    pp1 = *name;
    pp2 = *(name + n);
    return ((n < 1 || n > 7) ? pp1 : pp2);
}
int main(void)
{
    static char *name[] = {"Illegal day", "Monday", "Tuesday", "Wednesday",
                           "Thursday", "Friday", "Saturday", "Sunday"};
    char *ps; int i;
    printf("input Day No:"); scanf("%d", &i);
    if (i < 0 || i > 100) exit(1);
    ps = day_name(name, i);
    printf("Day No:%2d->%s\n", i, ps);
    return 0;
}
~~~`,
          src: "教材 例9-37 p259"
        },
        idea: {
          key: R`‹*name› 就是 name[0]，‹*(name+n)› 就是 name[n]；返回其中一个字符串的地址。`,
          how: [R`n=5 在 1～7 内，返回 name[5]="Friday"`],
          refs: [{ src: "教材 p259", text: R`pp1 被赋予 name[0] 的值（即 *name），pp2 被赋予 name[n] 的值（即 *(name+n)）` }]
        },
        first: R`提示后没换行`,
        steps: [R`输出 ‹input Day No:Day No: 5->Friday›（gcc 实测）`, R`注意：n=20 时 ‹*(name+20)› 已越界，但条件表达式只在 n 在 1～7 时才用 pp2；gcc 下计算 pp2 本身就越界读，严格说不安全`],
        pitfall: R`以为 ‹*name› 是字符 'I'：它是 name[0] 这个指针`,
        practice: "教材 例9-37（p259）"
      },
      {
        id: "t3", th: "PPT p129–131", kind: "读程序", level: "期末", output: "AMERICA\nAUSTRALIA\nCHINA\nFRANCE\nGERMAN\n", name: "用指针数组给国名排序（例9-38）",
        signal: R`‹strcmp(name[k],name[j])>0› 找最小，交换的是 ‹name[i]›、‹name[k]› 两个指针`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
#include <string.h>
void sort(char *name[], int n)
{
    char *pt; int i, j, k;
    for (i = 0; i < n - 1; i++)
    {
        k = i;
        for (j = i + 1; j < n; j++)
            if (strcmp(name[k], name[j]) > 0) k = j;
        if (k != i) { pt = name[i]; name[i] = name[k]; name[k] = pt; }
    }
}
void print(char *name[], int n)
{
    int i;
    for (i = 0; i < n; i++) printf("%s\n", name[i]);
}
int main(void)
{
    static char *name[] = {"CHINA", "AMERICA", "AUSTRALIA", "FRANCE", "GERMAN"};
    int n = 5;
    sort(name, n);
    print(name, n);
    return 0;
}
~~~`,
          src: "教材 例9-38 p259–260"
        },
        idea: {
          key: R`选择法按字典序从小到大；比较逐个字符：AMERICA 和 AUSTRALIA 第 2 个字符 M<U。`,
          how: [R`字典序：AMERICA < AUSTRALIA < CHINA < FRANCE < GERMAN`, R`交换的是地址，字符串本身不动`],
          refs: [{ src: "教材 p260", text: R`字符串比较后需要交换时，只交换指针数组元素的值（地址），而不交换具体的字符串` }]
        },
        first: R`第一个是 AMERICA`,
        steps: [R`输出 5 行：AMERICA、AUSTRALIA、CHINA、FRANCE、GERMAN（gcc 实测）`],
        pitfall: R`用 ‹name[k]>name[j]› 比较：比的是地址，不是字符串`,
        practice: "教材 例9-38（p259–260）；对照 例7-22"
      },
      {
        id: "t4", th: "PPT p136–137", kind: "读程序", output: "Follow me\nF\nBASIC\nB\nGreat Wall\nG\nFORTRAN\nF\nComputer designed\nC\n1\t3\t5\t7\t9\t", name: "二级指针取字符串和整数（例9-40、9-41）",
        signal: R`‹char **p; p=name+i; printf("%s",*p); printf("%c",*(*p));›，或 ‹int **p=num; printf("%d",*(*p));›`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
int main(void)
{
    char *name[] = {"Follow me", "BASIC", "Great Wall", "FORTRAN", "Computer designed"};
    char **p; int i;
    static int a[5] = {1, 3, 5, 7, 9};
    int *num[5] = {&a[0], &a[1], &a[2], &a[3], &a[4]}, **q;
    for (i = 0; i < 5; i++)
    {
        p = name + i;
        printf("%s\n", *p);
        printf("%c\n", **p);
    }
    q = num;
    for (i = 0; i < 5; i++) { printf("%d\t", **q); q++; }
    return 0;
}
~~~`,
          src: "教材 例9-40、例9-41 p262（两个例题合在一起）"
        },
        idea: {
          key: R`‹*p› 是 name[i]（字符串首地址），%s 输出整串；‹**p› 是首字符。‹**q› 是 num[i] 指的整数。`,
          how: [R`每个字符串输出两行：整串、首字母`, R`最后一行 1 3 5 7 9，用制表符隔开`],
          refs: [{ src: "教材 p262", text: R`(*p)代表 name[i]元素内容，即 name[i]数组元素存放的字符串首地址，则**p==*(*p)表示 name[i]数组元素字符串首字符` }]
        },
        first: R`第一行 ‹Follow me›，第二行 ‹F›`,
        steps: [R`共 11 行，最后一行 ‹1→3→5→7→9→›（→ 表示制表符，gcc 实测）`],
        pitfall: R`用 %s 输出 ‹**p›：那是一个字符，不是地址`,
        practice: "教材 例9-40、9-41（p262）；辅导 读程序11（p143 起）"
      },
      {
        id: "t5", th: "PPT p142–143", kind: "读程序", nocheck: "要从命令行传参数，自动检查不了", output: "BASIC\nFoxPro\nFORTRAN\n", name: "显示命令行参数（例9-42）",
        signal: R`‹int main(int argc, char *argv[])›，‹while(argc-->1) printf("%s\n",*++argv);›`,
        example: {
          q: R`可执行文件名为 E24，命令行输入 ‹E24 BASIC FoxPro FORTRAN›，写出输出：
~~~c
#include <stdio.h>
int main(int argc, char *argv[])
{
    while (argc-- > 1) printf("%s\n", *++argv);
    return 0;
}
~~~`,
          src: "教材 例9-42 p263"
        },
        idea: {
          key: R`argc=4；‹argc-->1› 先比较再减 1，循环 3 次；‹*++argv› 先移到下一个再取，所以从 argv[1] 开始。`,
          how: [R`第 1 次：4>1，argc 变 3，输出 argv[1]=BASIC`, R`第 2、3 次输出 FoxPro、FORTRAN`, R`第 4 次：1>1 不成立，结束`],
          refs: [{ src: "教材 p263", text: R`由于打印项*++argv是先加1再打印，故第一次打印的是argv[1]所指的字符串BASIC` }]
        },
        trace: { cols: ["比较时 argc", "比较后 argc", "输出"], rows: [["4", "3", "BASIC"], ["3", "2", "FoxPro"], ["2", "1", "FORTRAN"], ["1", "0", "（结束）"]] },
        first: R`文件名 E24 不输出`,
        steps: [R`输出三行：BASIC、FoxPro、FORTRAN（gcc 编译后用 ‹./a.out BASIC FoxPro FORTRAN› 实测）`, R`教材印的结果第一行是命令行本身，那是屏幕上的输入，不是程序输出`],
        pitfall: R`写成 ‹*argv++›：先输出 argv[0]（文件名）`,
        practice: "教材 例9-42（p263）"
      },
      {
        id: "t6", tag: "拓", level: "拔高", kind: "读程序", output: "the sentences\n can make statement\n about\n the topic\n", name: "三级指针 ***pp（辅导 读程序8）",
        signal: R`‹char *c[4]›、‹char **p[4]={c+3,c+2,c+1,c}›、‹char ***pp=p›，输出里有 ‹++pp›、‹--›、‹pp[-2]›`,
        example: {
          q: R`写出程序的输出：
~~~c
#include <stdio.h>
char *c[4] = {"you can make statement", "for the topic", "the sentences", "How about"};
char **p[4] = {c + 3, c + 2, c + 1, c};
char ***pp = p;
int main(void)
{
    printf("%s\n", **++pp);
    printf("%s\n", *(--(*(++pp))) + 3);
    printf("%s\n", *pp[-2] + 3);
    printf("%s\n", pp[-1][-1] + 3);
    return 0;
}
~~~`,
          src: "辅导 习题解答 第9章 读程序8 p143；教材 习题 读程序8 p272（附加）"
        },
        idea: {
          key: R`画三层：pp → p[] → c[] → 字符串；每一步记下 pp 指向 p 的第几个、p 的元素有没有被改。`,
          how: [R`‹++pp›：pp 指 p[1]=c+2，‹**› 得 c[2]="the sentences"`, R`‹++pp›：pp 指 p[2]=c+1；‹--› 把 p[2] 改成 c；‹*› 得 c[0]；+3 跳过 "you"`, R`‹pp[-2]› 是 p[0]=c+3，‹*› 得 c[3]="How about"，+3 跳过 "How"`, R`‹pp[-1]› 是 p[1]=c+2，‹[-1]› 得 c[1]="for the topic"，+3 跳过 "for"`],
          refs: [{ src: "辅导 p143", text: R`参考答案：the sentences / can make statement / about / the topic` }]
        },
        trace: { cols: ["语句", "pp 指向", "p[2] 的值", "输出"], rows: [["**++pp", "p[1]", "c+1", "the sentences"], ["*(--(*(++pp)))+3", "p[2]", "c", " can make statement"], ["*pp[-2]+3", "p[2]", "c", " about"], ["pp[-1][-1]+3", "p[2]", "c", " the topic"]] },
        first: R`第一行 ‹the sentences›`,
        steps: [R`后三行前面各有一个空格（+3 跳过 3 个字母，空格保留，gcc 实测）`],
        pitfall: R`第二行忘了 ‹--› 改的是 p[2] 本身，后面再用 p[2] 就是 c 了`,
        practice: "辅导 读程序8（p143）"
      },
      {
        id: "t7", th: "PPT p126–127", kind: "辨析", level: "期末", nocheck: "判断题", name: "指针数组的说法（选择题9、14、35、39）",
        signal: R`选项问 ‹char *ps[2]› 是指针变量还是指针数组、‹ps[1][2]› 的值、‹sizeof› 等`,
        example: { q: R`判断下列说法是否正确。`, src: "辅导 习题解答 第9章 选择题9、14、35、39 p134–138；教材 习题 选择题9、14 p269–270" },
        idea: {
          key: R`‹char *ps[2]› 是数组，元素是地址；‹ps[i][j]› 是第 i 个字符串的第 j 个字符。`,
          how: [R`名字先和 [] 结合：指针数组`, R`sizeof(指针数组) = 元素个数 × 指针大小`, R`二维字符数组的一行 ‹s[0]› 才能赋给 ‹char *›`],
          refs: [{ src: "教材 p259", text: R`name[0]、name[1]、…中存放的是字符串首地址，而并非具体字符串` }]
        },
        choices: [
          { s: R`‹char *ps[2]={"abc","1234"};› 中 ps 为指针变量，它指向一个长度为 2 的字符串数组`, ok: false, why: R`ps 是指针数组（选择题14 答案 A 是错误说法）` },
          { s: R`同上，‹ps[1][2]› 的值为 '3'，‹*(ps[0]+1)› 的值为 'b'`, ok: true, why: R`ps[1] 指 "1234"` },
          { s: R`‹char *p[10]={"abc","aabdfg","dcdbe","abbd","cd"};› 中 ‹strlen(p[4])› 是 2`, ok: true, why: R`p[4] 指 "cd"（选择题9 答案 A）` },
          { s: R`‹char a[2][5]={"1234","5678"}, *b[]={"1234","5678"};› 指针占 4 字节时 sizeof(a)、sizeof(b) 分别是 10、8`, ok: true, why: R`a 是 2×5 字节；b 是 2 个指针（选择题35 答案 A；gcc 64 位下 b 是 16）` },
          { s: R`‹char s[3][10], (*k)[3], *p;› 中 ‹p=s;› 正确`, ok: false, why: R`s 是行地址（每行 10 个 char），‹p=s[0];› 才对；‹k=s;› 也不对，k 每行是 3 个（选择题39 答案 C）` }
        ],
        first: R`先判断 ps 是数组还是指针`,
        steps: [R`正确：第 2、3、4 项`],
        pitfall: R`把指针数组说成“指向字符串数组的指针”`,
        practice: "辅导 选择题9、14、35、39"
      },
      {
        id: "t8", kind: "编程", level: "期末", input: "3\n", output: "March\n", name: "用指针数组输出英文月名（习题 编程7）",
        signal: R`输入一个编号，输出对应的名称，要求用指针数组`,
        example: { q: R`输入月份号，输出该月的英文月名（如输入 3 输出 March），用指针数组实现；不在 1～12 时输出 Illegal month。`, src: "教材 习题 编程7 p273" },
        idea: {
          key: R`和例9-35 一样：name[0] 放出错提示，name[1]～name[12] 放月名，下标正好对上。`,
          how: [R`定义 ‹char *month[13]={"Illegal month","January",…}›`, R`判断范围，输出 ‹month[n]› 或 ‹month[0]›`],
          refs: [{ src: "教材 p256", text: R`return ((n < 1 || n > 7) ? name[0] : name[n]);` }]
        },
        first: R`先写出 13 个元素的指针数组`,
        steps: [R`程序：
~~~c
#include <stdio.h>
int main(void)
{
    char *month[13] = {"Illegal month", "January", "February", "March", "April",
                       "May", "June", "July", "August", "September",
                       "October", "November", "December"};
    int n;
    scanf("%d", &n);
    printf("%s\n", (n < 1 || n > 12) ? month[0] : month[n]);
    return 0;
}
~~~`, R`输入 ‹3› 输出 ‹March›（gcc 实测）`],
        score: [R`用 ‹char *month[]› 指针数组`, R`下标和月份对应（或用 n−1）`, R`有越界判断`],
        pitfall: R`写成 ‹char month[13]›：那只是 13 个字符`,
        practice: "教材 习题 编程7（p273）"
      }
    ],

    pitfalls: [
      { wrong: R`把 ‹int *p[3];› 当成行指针`, why: R`[] 比 * 优先，p 先成为数组`, right: R`行指针要加括号 ‹int (*p)[3];›`, test: R`‹int *p[3];› 中 p[0] 是什么？`, ans: R`一个指向 int 的指针变量`, link: "知识点 指针数组和行指针的区别" },
      { wrong: R`认为 ‹char *name[]={"CHINA",…};› 里存放的是字符串`, why: R`存的是各字符串的首地址`, right: R`name[i] 是地址，用 %s 输出字符串，用 strcmp 比较`, test: R`例9-38 交换的是什么？`, ans: R`两个指针元素的值（地址）`, link: "知识点 字符串指针数组" },
      { wrong: R`用 ‹name[k]>name[j]› 比较两个字符串`, why: R`比较的是两个地址`, right: R`‹strcmp(name[k],name[j])>0›`, test: R`字符串比较用什么函数？`, ans: R`strcmp`, link: "题型 用指针数组给国名排序" },
      { wrong: R`以为 argc 只算参数不算文件名`, why: R`文件名本身也算一个`, right: R`‹E24 BASIC› 时 argc=2，argv[0]="E24"`, test: R`例9-42 为什么不输出文件名？`, ans: R`‹*++argv› 先移到 argv[1] 再取`, link: "知识点 argc 和 argv" }
    ]
  });
})();
