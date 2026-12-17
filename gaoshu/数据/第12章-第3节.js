/*
类型: 题型
标题: 高等数学 第12章 第3节 幂级数 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-17
更新日期: 2026-12-17
状态: 完成

下册 = 同济第八版下册（转换稿页码标记在每页开头，标记后面的内容属于该页）。
12.3 在下册 p262–270：函数项级数、收敛域、和函数 p262，幂级数 p262–263，定理1 阿贝尔定理 p263–264，推论（收敛半径、收敛区间、收敛域）p264，
定理2 p264–265，例1 p265–266，例2–例5 p266–267，幂级数的运算 p267–268，性质1–3 p268，例6 p268–269，习题12-3 p269–270；答案 p339。
武忠祥讲义 = 武忠祥高等数学辅导讲义（强化）第7章第二节（转换稿页码标记在每页末尾，标记前面的内容属于该页）：
定义、阿贝尔定理、定理2–4、有理运算 p231–232，分析性质 p233，题型一 收敛域 例1 p235–236（缺项注 p236），例2、例3 p237，
题型三 级数求和 p240–243（例1 p240–241，$\sum\frac{x^n}n$ 注 p241，例2 p241–242，例4 p242–243）。
武忠祥严选题 = 武忠祥基础篇高等数学基础严选题 第10章（选择11、12 p86，填空2–8 p87–88，填空9、13 p89–90，解答9 p92，答案 p93）。
江南期末 = Drive「高数下-无穷级数题摘录」里的往年下册卷；复习总纲里 2023–2025 级 I(1) 卷"解答 16 固定是收敛域 + 和函数"。
恆期末只用武忠祥，张宇的书不列页码。计算都用 mpmath、sympy 验算过（/home/user/verify/c12.py、c12b.py）。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "12.3",
    chapter: 12,
    title: "幂级数",
    pages: "下册 p262–270",
    sources: [
      "教材（同济第八版下册）第十二章第三节 p262–270，习题12-3 答案 p339，总习题十二 第8–10题 p314（答案 p343）",
      "武忠祥讲义 第7章第二节 幂级数 p231–233，题型一 收敛域 p235–237，题型三 级数求和 p240–243",
      "武忠祥严选题 第10章 选择11、12（p86），填空2–9、13（p87–90），解答9（p92），答案 p93",
      "江南期末 2009–2010–2、2010–2011–2、2019–2020–2 下册卷 级数题"
    ],
    updated: "2026-12-17",

    framework: {
      main: R`幂级数 $\sum a_n(x-x_0)^n$ 的收敛点集是==以 $x_0$ 为中心的区间==（阿贝尔定理），半径 $R$ 由系数决定：==$R=\frac1\rho$，$\rho=\lim\left|\frac{a_{n+1}}{a_n}\right|$==；区间内部绝对收敛、外部发散，==两个端点要单独代进去判==。在收敛区间内，和函数可以==逐项求导、逐项积分，半径不变==——这就是求和函数的全部工具：把一般项==凑成 $\sum x^n=\frac1{1-x}$== 的导数或积分。`,
      nodes: [
        { id: "PS", go: "p2", col: 0, row: 0, kind: "map", label: "幂级数", sub: R`$\sum a_n(x-x_0)^n$` },
        { id: "ABEL", go: "p3", col: 1, row: 0, kind: "func", label: "阿贝尔定理", sub: "收敛点内绝对收敛" },
        { id: "R", go: "p5", col: 2, row: 0, kind: "build", label: "收敛半径 R", sub: R`$R=\frac1\rho$` },
        { id: "DOM", go: "p4", col: 2, row: 1, kind: "prop", label: "收敛域", sub: "区间 + 端点单独判" },
        { id: "GAP", go: "p6", col: 1, row: 1, kind: "build", label: "缺项级数", sub: "对通项用比值法" },
        { id: "OPS", go: "p8", col: 0, row: 1, kind: "func", label: "逐项求导、积分", sub: "半径不变" },
        { id: "SUM", go: "p9", col: 0, row: 2, kind: "map", label: "和函数", sub: R`凑成 $\frac1{1-x}$` },
        { id: "NUM", go: "p9", col: 1, row: 2, kind: "prop", label: "数项级数求和", sub: "代入 $x$ 的值" }
      ],
      edges: [
        { from: "PS", to: "ABEL", label: "收敛点集" },
        { from: "ABEL", to: "R", label: "存在 R" },
        { from: "R", to: "DOM", label: "端点" },
        { from: "R", to: "GAP", label: "公式失效" },
        { from: "PS", to: "OPS", label: "区间内" },
        { from: "OPS", to: "SUM", label: "求和" },
        { from: "SUM", to: "NUM", label: "代值" }
      ],
      keys: [
        { q: R`阿贝尔定理说了什么？`, a: R`==$x_0$ 处收敛 ⇒ $|x|<|x_0|$ 处绝对收敛；$x_0$ 处发散 ⇒ $|x|>|x_0|$ 处发散==（下册 定理1 p263）。所以收敛点集是关于中心对称的区间。` },
        { q: R`怎样求收敛半径？`, a: R`==$\lim\left|\frac{a_{n+1}}{a_n}\right|=\rho$==（或 $\lim\sqrt[n]{|a_n|}=\rho$），则 $R=\frac1\rho$；$\rho=0$ 时 $R=+\infty$，$\rho=+\infty$ 时 $R=0$（下册 定理2 p264–265）。==缺项时对通项用比值法==（下册 例4 p266）。` },
        { q: R`收敛区间和收敛域有什么区别？`, a: R`==收敛区间是开区间 $(-R,R)$==；收敛域还要==代入端点 $x=\pm R$ 判常数项级数==，可能是 $(-R,R)$、$[-R,R)$、$(-R,R]$、$[-R,R]$（下册 p264）。` },
        { q: R`和函数有哪些性质？`, a: R`在收敛域上==连续、可逐项积分==；在收敛区间内==可逐项求导==，任意阶可导；==逐项求导、积分后半径不变==，端点敛散性可能变（下册 性质1–3 p268）。` },
        { q: R`求和函数的套路？`, a: R`① 求收敛域；② ==系数里 $n$ 在分母（$\frac1n$、$\frac1{n+1}$）→ 先求导再积分；$n$ 在分子（$n$、$2n+1$）→ 先积分再求导==，凑成 $\sum x^n=\frac1{1-x}$；③ ==$x=0$ 处单独写值==（下册 例6 p268–269；武忠祥讲义 题型三 p240）。` }
      ]
    },

    points: [
      {
        group: "一、函数项级数与幂级数",
        items: [
          {
            id: "p1", kind: "定义", name: "函数项级数、收敛域、和函数", page: "下册 p262",
            body: R`区间 $I$ 上的函数列构成的 $\sum u_n(x)$ 叫==函数项级数==。对每个 $x_0\in I$ 它是一个常数项级数；收敛的点叫收敛点，==收敛点的全体叫收敛域==。在收敛域上，和是 $x$ 的函数 $s(x)$，叫==和函数==，它的定义域就是收敛域。`,
            notes: [
              R`收敛域上 $\lim s_n(x)=s(x)$，余项 $r_n(x)=s(x)-s_n(x)\to0$（下册 p262）`,
              R`函数项级数求收敛域：一般用比值或根值法对 $|u_n(x)|$ 求极限，得到关于 $x$ 的不等式，再判"等于 1"的点`
            ],
            quiz: R`和函数的定义域是什么？`
          },
          {
            id: "p2", kind: "定义", name: "幂级数", page: "下册 p262–263",
            body: R`形如 ==$\sum\limits_{n=0}^\infty a_nx^n=a_0+a_1x+a_2x^2+\cdots$== 的函数项级数叫幂级数，$a_n$ 叫系数。一般形式 $\sum a_n(x-x_0)^n$ ==令 $t=x-x_0$== 就化成前者。`,
            notes: [
              R`最基本的例子：==$\sum\limits_{n=0}^\infty x^n=\dfrac1{1-x}$（$-1<x<1$）==，收敛域 $(-1,1)$（下册 p263）`,
              R`幂级数在 $x=0$（或 $x=x_0$）处一定收敛，和为 $a_0$`
            ],
            quiz: R`$\sum a_n(x-2)^n$ 的收敛点集以哪个点为中心？`
          },
          {
            id: "p3", kind: "定理", name: "阿贝尔定理", page: "下册 定理1 p263–264；武忠祥讲义 p232",
            body: R`若 $\sum a_nx^n$ 在 ==$x=x_0\ (x_0\neq0)$ 处收敛==，则对满足 ==$|x|<|x_0|$ 的一切 $x$ 绝对收敛==；若在 ==$x=x_0$ 处发散==，则对满足 ==$|x|>|x_0|$ 的一切 $x$ 发散==。`,
            notes: [
              R`证：收敛 ⇒ $a_nx_0^n\to0$ ⇒ $|a_nx_0^n|\leqslant M$，$|a_nx^n|\leqslant M\left|\frac x{x_0}\right|^n$，与等比级数比较（下册 p263–264）`,
              R`推论：==收敛点 $x_0$ 满足 $|x_0|\leqslant R$，发散点 $x_1$ 满足 $|x_1|\geqslant R$==；==条件收敛的点一定在端点上，$|x_0|=R$==`,
              R`对 $\sum a_n(x-x_0)^n$，把 $|x|$ 换成到中心的距离 $|x-x_0|$`
            ],
            quiz: R`$\sum a_n(x-1)^n$ 在 $x=3$ 处收敛，在 $x=-\frac12$ 处怎样？`
          },
          {
            id: "p4", kind: "定义", name: "收敛半径、收敛区间、收敛域", page: "下册 推论 p264",
            body: R`幂级数不是只在 $x=0$ 收敛、也不是处处收敛时，存在 $R>0$：==$|x|<R$ 绝对收敛，$|x|>R$ 发散，$x=\pm R$ 可能收敛也可能发散==。$R$ 叫==收敛半径==，==开区间 $(-R,R)$ 叫收敛区间==，再判断端点得==收敛域==（四种之一）。规定只在 0 处收敛时 $R=0$，处处收敛时 $R=+\infty$。`,
            notes: [
              R`!!题目问"收敛区间"答开区间，问"收敛域"才要判端点!!（下册 习题12-3 第2题 答案都是开区间）`,
              R`端点处变成常数项级数，常见的是 $\sum\frac1n$（发散）、$\sum\frac{(-1)^n}n$（条件收敛）、$\sum\frac1{n^2}$（收敛）`
            ],
            quiz: R`$\sum\dfrac{x^n}n$ 的收敛区间和收敛域分别是什么？`
          },
          {
            id: "p5", kind: "定理", name: "收敛半径的求法", page: "下册 定理2 p264–265；武忠祥讲义 定理3、4 p232",
            body: R`若 ==$\lim\limits_{n\to\infty}\left|\dfrac{a_{n+1}}{a_n}\right|=\rho$==（或 ==$\lim\sqrt[n]{|a_n|}=\rho$==），则$$R=\begin{cases}\dfrac1\rho,&\rho\neq0,\\+\infty,&\rho=0,\\0,&\rho=+\infty.\end{cases}$$`,
            notes: [
              R`原理：对 $\sum|a_nx^n|$ 用比值法，$\lim\frac{|a_{n+1}x^{n+1}|}{|a_nx^n|}=\rho|x|<1$ 收敛（下册 p265）`,
              R`例：$\sum\frac{x^n}{n!}$ 的 $\rho=0$，$R=+\infty$；$\sum n!x^n$ 的 $\rho=+\infty$，$R=0$（下册 例2、例3 p266）`,
              R`==$a_n$ 是 $\frac{c}{n^k}$、多项式这类时 $\rho=1$==：$\sum n^kx^n$、$\sum\frac{x^n}{n^k}$ 的半径都是 1`
            ],
            quiz: R`$\sum\dfrac{2^n}{n^2+1}x^n$ 的收敛半径？`
          },
          {
            id: "p6", kind: "方法", name: "缺项幂级数：对通项用比值法", page: "下册 例4 p266；武忠祥讲义 例1(3) 注 p236",
            body: R`只有偶次项（或奇次项）时，相邻两项系数之比没有意义，==定理2 不能直接用==。改为对==通项的绝对值==用比值法：$\lim\left|\dfrac{u_{n+1}(x)}{u_n(x)}\right|=\rho|x|^2<1$，解出 ==$|x|<\frac1{\sqrt\rho}$==，所以 $R=\sqrt{\frac1\rho}$（这里 $\rho$ 是相邻非零系数之比的极限）。`,
            notes: [
              R`例：$\sum\frac{(2n)!}{(n!)^2}x^{2n}$，$\lim\left|\frac{u_{n+1}}{u_n}\right|=4|x|^2$，$R=\frac12$（下册 例4 p266）`,
              R`也可以令 $t=x^2$，求出 $t$ 的半径 $R_t$，再 $R=\sqrt{R_t}$`
            ],
            quiz: R`$\sum\dfrac n{2^n}x^{2n}$ 的收敛半径为什么不是 2？`
          },
          {
            id: "p7", kind: "性质", name: "幂级数的四则运算", page: "下册 p267–268；武忠祥讲义 p232",
            body: R`$\sum a_nx^n$、$\sum b_nx^n$ 的收敛区间为 $(-R,R)$、$(-R',R')$，则==加、减、乘（柯西乘积）在较小的区间内成立==：$\sum a_nx^n\pm\sum b_nx^n=\sum(a_n\pm b_n)x^n$，乘积 $x^n$ 的系数为 $a_0b_n+a_1b_{n-1}+\cdots+a_nb_0$。除法所得级数的收敛区间可能小得多。`,
            notes: [
              R`==和的收敛半径 $\geqslant\min\{R,R'\}$==，两个半径不等时恰好等于较小的那个`,
              R`例：$\sum\left(\frac1n+\frac1{2^n}\right)x^n$：两部分半径 1 和 2，和的半径 1（武忠祥严选题 填空6）`
            ],
            quiz: R`$\sum a_nx^n$ 半径 1，$\sum b_nx^n$ 半径 3，$\sum(a_n+b_n)x^n$ 半径是多少？`
          }
        ]
      },
      {
        group: "二、和函数的分析性质",
        items: [
          {
            id: "p8", kind: "性质", name: "和函数连续、可逐项积分、可逐项求导", page: "下册 性质1–3 p268；武忠祥讲义 p233",
            body: R`设 $\sum a_nx^n$ 的收敛域为 $I$、和函数 $s(x)$：(1) ==$s(x)$ 在 $I$ 上连续==；(2) 在 $I$ 上==可逐项积分== $\int_0^xs(t)\,\mathrm dt=\sum\dfrac{a_n}{n+1}x^{n+1}$；(3) 在 ==$(-R,R)$ 内可逐项求导== $s'(x)=\sum na_nx^{n-1}$。==逐项求导、逐项积分后收敛半径不变==，所以 $s(x)$ 在 $(-R,R)$ 内任意阶可导。`,
            notes: [
              R`!!半径不变，端点敛散性可能变!!：$\sum\frac{x^n}n$ 在 $x=-1$ 收敛，求导后 $\sum x^{n-1}$ 在 $x=-1$ 发散；积分可能多出收敛端点`,
              R`连续性的用处：端点收敛时，和函数在端点的值用==单侧极限==算，如 $S(-1)=\lim_{x\to-1^+}S(x)$（武忠祥讲义 题型三 例1(1) p241）`,
              R`逐项积分常用 $\int_0^x$，求导再积分时别忘了 ==$s(0)$ 这个常数==`
            ],
            quiz: R`$\sum\dfrac{x^n}{n^2}$ 求两次导后收敛域是什么？`
          },
          {
            id: "p9", kind: "公式", name: "求和函数要用到的几个基本和", page: "下册 例6 p268–269；武忠祥讲义 题型三 例1 注 p241",
            body: R`$$\sum_{n=0}^\infty x^n=\frac1{1-x},\quad\sum_{n=1}^\infty nx^{n-1}=\frac1{(1-x)^2},\quad\sum_{n=1}^\infty\frac{x^n}n=-\ln(1-x)\ (-1\leqslant x<1).$$前两个在 $(-1,1)$ 成立。第二个是第一个逐项求导，第三个是第一个逐项积分。`,
            notes: [
              R`==$\sum nx^n=\frac x{(1-x)^2}$==，$\sum n^2x^n=\frac{x+x^2}{(1-x)^3}$（武忠祥讲义 题型三 例4 p242–243）`,
              R`==$\sum\frac{x^n}{n+1}=-\frac1x\ln(1-x)$（$x\neq0$），$x=0$ 时为 1==（下册 例6 p268–269）`,
              R`求数项级数 $\sum a_nb^n$ 的和：先求 $\sum a_nx^n$ 的和函数 $S(x)$，再代 $x=b$（武忠祥讲义 题型三 p240）`
            ],
            quiz: R`$\sum\limits_{n=1}^\infty\dfrac n{2^n}$ 等于多少？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "求收敛域：比值公式 + 端点单独判", level: "期末",
        signal: R`给出系数明确的幂级数 $\sum a_nx^n$，问==收敛半径、收敛区间或收敛域==`,
        example: { q: R`求幂级数 $\sum\limits_{n=1}^\infty\left(\dfrac1n+\dfrac1{2^n}\right)x^n$ 的收敛域。`, src: "武忠祥严选题 第10章 填空6 p88（答案 p93）" },
        idea: {
          key: R`==$\rho=\lim\left|\frac{a_{n+1}}{a_n}\right|$，$R=\frac1\rho$==；再把 $x=\pm R$ ==代回去==，用常数项级数的方法判两个端点。`,
          how: [
            R`++求 $\rho$ 和 $R$++：比值或根值`,
            R`++写收敛区间++ $(-R,R)$`,
            R`++判端点++：$x=R$、$x=-R$ 分别代入`,
            R`++写收敛域++：收敛的端点加进去`
          ],
          refs: [
            { src: "下册 p264", text: R`再由幂级数在 $x=\pm R$ 处的收敛性就可以决定它的收敛域是 $(-R,R)$，$[-R,R)$，$(-R,R]$ 或 $[-R,R]$ 这四个区间之一` }
          ]
        },
        think: R`系数是 $\frac1n$ 和 $\frac1{2^n}$ 的和，$\frac1n$ 衰减得慢，决定半径为 1；端点处 $\frac1{2^n}$ 那部分总收敛，敛散性看 $\frac1n$ 那部分。`,
        first: R`$\rho=\lim\limits_{n\to\infty}\dfrac{\frac1{n+1}+\frac1{2^{n+1}}}{\frac1n+\frac1{2^n}}=1$，$R=1$`,
        steps: [
          R`++$x=1$++：$\sum\left(\dfrac1n+\dfrac1{2^n}\right)$，发散 + 收敛 = 发散`,
          R`++$x=-1$++：$\sum\dfrac{(-1)^n}n+\sum\left(-\dfrac12\right)^n$，收敛 + 收敛 = 收敛`,
          R`**++下结论++** 收敛域 $[-1,1)$（武忠祥严选题 答案 p93）`
        ],
        pitfall: R`!!$\rho$ 求成 $\frac12$!!（只看了 $\frac1{2^n}$）；!!端点不判!!，直接写 $(-1,1)$`,
        practice: "下册 例1、例2、例3（p265–266），习题12-3 第2题（p270）；武忠祥讲义 题型一 例1(1) p235；武忠祥严选题 填空2、6（p87–88）"
      },
      {
        id: "t2", name: "以 $x_0$ 为中心的幂级数：换元 $t=x-x_0$", level: "期末",
        signal: R`幂级数是 ==$\sum a_n(x-x_0)^n$== 的形式`,
        example: { q: R`求 $\sum\limits_{n=1}^\infty\dfrac{(x-1)^n}{n\cdot3^n}$ 的收敛域。`, src: "江南期末 2009–2010–2 下册卷 填空(5)" },
        idea: {
          key: R`==令 $t=x-x_0$== 求出 $t$ 的收敛域，再==换回 $x$==：$|x-x_0|<R$ 即 $x_0-R<x<x_0+R$。`,
          how: [
            R`++换元++：$t=x-x_0$`,
            R`++求 $t$ 的半径和端点++`,
            R`++换回 $x$++：区间平移 $x_0$`
          ],
          refs: [
            { src: "下册 例5 p266–267", text: R`令 $t=x-1$……收敛区间为 $|t|<2$，即 $-1<x<3$` }
          ]
        },
        think: R`中心在 1，系数 $\frac1{n3^n}$，半径 3；端点 $t=3$ 是调和级数，$t=-3$ 是交错调和级数。`,
        first: R`令 $t=x-1$，$\sum\dfrac{t^n}{n3^n}$：$\rho=\lim\dfrac{n\cdot3^n}{(n+1)3^{n+1}}=\dfrac13$，$R=3$`,
        steps: [
          R`++$t=3$++（$x=4$）：$\sum\dfrac1n$，发散`,
          R`++$t=-3$++（$x=-2$）：$\sum\dfrac{(-1)^n}n$，收敛`,
          R`**++下结论++** $-3\leqslant x-1<3$，收敛域 $[-2,4)$`
        ],
        pitfall: R`!!换回 $x$ 时忘了平移!!，写成 $[-3,3)$；!!端点的开闭和 $t$ 的端点对应错!!（$t=-3$ 对应 $x=-2$）`,
        practice: "下册 例5（p266–267），习题12-3 第2(8)题（p270），总习题十二 第8(3)题（p314）；复习总纲 易错1（2023 解 16）"
      },
      {
        id: "t3", name: "缺项幂级数（只有偶次或奇次项）", level: "期末",
        signal: R`幂次是 ==$x^{2n}$、$x^{2n+1}$、$x^{2n-2}$==，中间的幂次缺失`,
        example: { q: R`幂级数 $\sum\limits_{n=1}^\infty\dfrac{2^n+(-1)^n}nx^{2n}$ 的收敛半径为 ______。`, src: "武忠祥严选题 第10章 填空3 p87（答案 p93）" },
        idea: {
          key: R`==对通项 $|u_n(x)|$ 用比值法==，得 $\rho|x|^2<1$，$R=\frac1{\sqrt\rho}$；或令 $t=x^2$ 后开方。`,
          how: [
            R`++写通项比++：$\left|\frac{u_{n+1}(x)}{u_n(x)}\right|$`,
            R`++求极限++：得到 $\rho|x|^2$`,
            R`++解不等式++ $\rho|x|^2<1$`
          ],
          refs: [
            { src: "武忠祥讲义 例1(3) 注 p236", text: R`对于只有偶次项 $\sum a_n(x-x_0)^{2n}$ 或只有奇次项 $\sum a_n(x-x_0)^{2n+1}$ 的幂级数……若 $\lim\left|\frac{a_{n+1}}{a_n}\right|=\rho$，则 $R=\sqrt{\frac1\rho}$` }
          ]
        },
        think: R`系数 $\frac{2^n+(-1)^n}n$ 中 $2^n$ 主导，相邻比 $\to2$；幂次每次增 2，所以 $2|x|^2<1$。`,
        first: R`$\left|\dfrac{u_{n+1}}{u_n}\right|=\dfrac{2^{n+1}+(-1)^{n+1}}{2^n+(-1)^n}\cdot\dfrac n{n+1}\cdot|x|^2\to2|x|^2$`,
        steps: [
          R`++解不等式++：$2|x|^2<1$，$|x|<\dfrac1{\sqrt2}$`,
          R`**++下结论++** 收敛半径 $R=\dfrac1{\sqrt2}$（武忠祥严选题 答案 p93）`
        ],
        pitfall: R`!!直接套 $R=\frac1\rho=\frac12$!!，忽略了幂次是 $2n$；!!把 $a_n$ 理解成 $x^n$ 的系数!!，那么奇数项系数为 0，比值没有意义`,
        practice: "下册 例4（p266），习题12-3 第2(6)(7)题（p270），总习题十二 第8(4)题（p314）；武忠祥讲义 题型一 例1(3) p236；武忠祥严选题 填空3（p87）"
      },
      {
        id: "t4", name: "系数是两个指数之和：大的那个定半径", level: "期末",
        signal: R`系数形如 ==$\frac{a^n+b^n}{n}$、$\frac{n}{a^n+b^n}$==，$a$、$b$ 一正一负或大小不同`,
        example: { q: R`求 $\sum\limits_{n=1}^\infty\dfrac{3^n+(-2)^n}n(x-1)^n$ 的收敛域。`, src: "武忠祥讲义 题型一 例1(2) p235" },
        idea: {
          key: R`==绝对值大的指数主导==：$\sqrt[n]{|3^n+(-2)^n|}\to3$，$R=\frac13$；端点处==拆成两个级数分别判==。`,
          how: [
            R`++求 $\rho$++：提出大的那项 $3^n\left[1+\left(-\frac23\right)^n\right]$`,
            R`++端点代入后拆开++：$\frac{3^n}{3^n}$ 那部分和 $\frac{(-2)^n}{3^n}$ 那部分`,
            R`++用线性性质合并++`
          ],
          refs: [
            { src: "武忠祥讲义 题型一 例1(2) p235", text: R`$\lim\sqrt[n]{|a_n|}=\lim\frac{\sqrt[n]{3^n+(-2)^n}}{\sqrt[n]n}=3\lim\sqrt[n]{1+\left(-\frac23\right)^n}=3$` }
          ]
        },
        think: R`半径由 $3^n$ 决定；端点处 $\frac{(-2)^n}{3^n}=\left(-\frac23\right)^n$ 那部分总收敛，敛散性看 $\frac{3^n}{n3^n}=\frac1n$ 那部分带不带 $(-1)^n$。`,
        first: R`$\rho=\lim\sqrt[n]{|a_n|}=3$，$R=\dfrac13$，收敛区间 $\left(\dfrac23,\dfrac43\right)$`,
        steps: [
          R`++$x-1=\frac13$++：$\sum\dfrac1n+\sum\dfrac1n\left(-\dfrac23\right)^n$，发散 + 收敛 = 发散`,
          R`++$x-1=-\frac13$++：$\sum\dfrac{(-1)^n}n+\sum\dfrac1n\left(\dfrac23\right)^n$，收敛 + 收敛 = 收敛`,
          R`**++下结论++** 收敛域 $\left[\dfrac23,\dfrac43\right)$（武忠祥讲义 p235）`
        ],
        pitfall: R`!!端点处不拆，直接对 $\frac{3^n+(-2)^n}{n3^n}$ 用莱布尼茨!!，单调性很难验证；拆开最省事`,
        practice: "总习题十二 第8(1)题（p314）；武忠祥讲义 题型一 例1(2) p235；武忠祥严选题 填空4（p87）"
      },
      {
        id: "t5", name: "阿贝尔定理：由某点的敛散性定半径", level: "期末",
        signal: R`系数没给出，只告诉==在某点收敛、条件收敛或发散==，问另一点的敛散性或收敛区间`,
        example: { q: R`设 $\sum\limits_{n=1}^\infty a_n(x-2)^n$ 在 $x=-1$ 处条件收敛，求该幂级数的收敛区间。`, src: "江南期末 2019–2020–2 下册 A 卷 第5题（6 分）" },
        idea: {
          key: R`收敛点到中心的距离 ==$\leqslant R$==，发散点到中心的距离 ==$\geqslant R$==；==条件收敛的点一定在收敛区间的端点上==，距离就是 $R$。`,
          how: [
            R`++算距离++：已知点到中心 $x_0$ 的距离 $|x-x_0|$`,
            R`++定 $R$ 或 $R$ 的范围++：条件收敛 ⇒ 等于 $R$；收敛 ⇒ $R\geqslant$；发散 ⇒ $R\leqslant$`,
            R`++判别的点++：距离 $<R$ 绝对收敛，$>R$ 发散`
          ],
          refs: [
            { src: "下册 定理1 p263", text: R`如果级数当 $x=x_0$ 时收敛，那么适合不等式 $|x|<|x_0|$ 的一切 $x$ 使这幂级数绝对收敛` }
          ]
        },
        think: R`中心是 2，$x=-1$ 到中心的距离是 3；在区间内部是绝对收敛，条件收敛只能出现在端点。`,
        first: R`$x=-1$ 到中心 2 的距离 $|-1-2|=3$`,
        steps: [
          R`++定 $R$++：若 $R>3$，$x=-1$ 在区间内部，应绝对收敛；若 $R<3$，$x=-1$ 在外部，应发散；所以 $R=3$`,
          R`++写区间++：$|x-2|<3$`,
          R`**++下结论++** 收敛区间 $(-1,5)$`
        ],
        pitfall: R`!!把 $x=-1$ 当成到原点的距离!!，得 $R=1$；!!写成闭区间!!——题目问的是收敛区间（开区间）`,
        practice: "下册 习题12-3 第1题（p269–270）；江南期末 2019–2020–2 第5题；武忠祥讲义 题型一 例2、例3 p237；武忠祥严选题 选择11、12（p86），填空5、7、8（p88）"
      },
      {
        id: "t6", name: R`求和函数：系数有 $\frac1n$ 型，先求导再积分`, level: "期末",
        signal: R`系数的分母里有 ==$n$、$n+1$、$2n+1$== 这类一次式，如 $\frac{x^{2n-1}}{2n-1}$、$\frac{x^n}{n+1}$`,
        example: { q: R`求 $x+\dfrac{x^3}3+\dfrac{x^5}5+\cdots+\dfrac{x^{2n-1}}{2n-1}+\cdots$ 的和函数。`, src: "下册 习题12-3 第3(3)题 p270（答案 p339）" },
        idea: {
          key: R`分母的 $2n-1$ 和指数一样时，==求导就把它消掉==，变成等比级数；求出 $s'(x)$ 后==从 0 到 $x$ 积分==，加上 $s(0)$。`,
          how: [
            R`++求收敛域++`,
            R`++逐项求导++：分母被消掉，得到 $\sum x^{2n-2}=\frac1{1-x^2}$ 这类等比级数`,
            R`++积分回来++：$s(x)=s(0)+\int_0^xs'(t)\,\mathrm dt$`,
            R`++端点++：收敛的端点用连续性补上`
          ],
          refs: [
            { src: "下册 例6 p269", text: R`$[xs(x)]'=\sum\left(\frac{x^{n+1}}{n+1}\right)'=\sum x^n=\frac1{1-x}$……对上式从 0 到 $x$ 积分` }
          ]
        },
        think: R`指数 $2n-1$ 和分母 $2n-1$ 相同，求导后 $\left(\frac{x^{2n-1}}{2n-1}\right)'=x^{2n-2}$，公比 $x^2$ 的等比级数。`,
        first: R`收敛域：$\left|\dfrac{u_{n+1}}{u_n}\right|\to x^2$，$R=1$；$x=\pm1$ 时 $\pm\sum\dfrac1{2n-1}$ 发散，收敛域 $(-1,1)$`,
        steps: [
          R`++逐项求导++：$s'(x)=\sum\limits_{n=1}^\infty x^{2n-2}=\dfrac1{1-x^2}$，$|x|<1$`,
          R`++积分++：$s(0)=0$，$s(x)=\int_0^x\dfrac{\mathrm dt}{1-t^2}=\dfrac12\ln\dfrac{1+x}{1-x}$`,
          R`**++下结论++** $s(x)=\dfrac12\ln\dfrac{1+x}{1-x}$，$-1<x<1$（下册 答案 p339）`
        ],
        pitfall: R`!!积分时忘了 $s(0)$!!（这里是 0，但 $\frac{x^n}{n+1}$ 型要先乘 $x$，$s(0)=1$ 另写）；!!求导后的等比级数首项写错!!：$n=1$ 时 $x^{2n-2}=1$`,
        practice: R`下册 例6（p268–269），习题12-3 第3(2)(3)题（p270）；江南期末 2010–2011–2 六 $\sum\frac{x^{2n+1}}{2n+1}$；武忠祥严选题 填空9（p89）`
      },
      {
        id: "t7", name: "求和函数：系数有 $n$ 型，先积分再求导", level: "期末",
        signal: R`系数的分子里有 ==$n$、$2n+1$、$n+2$== 这类一次式，如 $(2n+1)x^n$、$nx^{n-1}$`,
        example: { q: R`求 $\sum\limits_{n=0}^\infty(2n+1)x^n$ 的和函数。`, src: "江南期末 2019–2020–2 下册 A 卷 第12(1)题（7 分）" },
        idea: {
          key: R`分子的 $n$ 是==求导"掉下来"的系数==：凑成 $\sum nx^{n-1}=\left(\sum x^n\right)'$，或者==先拆成 $2\sum nx^n+\sum x^n$== 分别求。`,
          how: [
            R`++求收敛域++（端点通常发散）`,
            R`++拆项++：$n$ 的多项式拆成 $n$、常数（必要时 $n(n-1)$）`,
            R`++凑导数++：$\sum nx^n=x\left(\sum x^n\right)'=\frac x{(1-x)^2}$`,
            R`++合并化简++`
          ],
          refs: [
            { src: "武忠祥讲义 题型三 例4 p243", text: R`$\sum nx^n=x\sum nx^{n-1}=x\left(\sum x^n\right)'=x\left(\frac1{1-x}-1\right)'=\frac x{(1-x)^2}$` }
          ]
        },
        think: R`$2n+1=2n+1$：$2\sum nx^n$ 用求导公式，$\sum x^n$ 是等比级数。`,
        first: R`$\rho=\lim\dfrac{2n+3}{2n+1}=1$，$R=1$；$x=\pm1$ 时一般项不趋于 0，收敛域 $(-1,1)$`,
        steps: [
          R`++拆项++：$\sum\limits_{n=0}^\infty(2n+1)x^n=2\sum\limits_{n=1}^\infty nx^n+\sum\limits_{n=0}^\infty x^n$`,
          R`++分别求++：$\sum nx^n=x\left(\dfrac1{1-x}\right)'=\dfrac x{(1-x)^2}$，$\sum x^n=\dfrac1{1-x}$`,
          R`++合并++：$\dfrac{2x}{(1-x)^2}+\dfrac{1-x}{(1-x)^2}=\dfrac{1+x}{(1-x)^2}$`,
          R`**++下结论++** 和函数 $\dfrac{1+x}{(1-x)^2}$，$x\in(-1,1)$`
        ],
        pitfall: R`!!$\sum nx^n$ 直接写成 $\frac1{(1-x)^2}$!!，那是 $\sum nx^{n-1}$，要再乘 $x$；!!下标从 0 还是从 1 开始搞混!!，常数项会差`,
        practice: "下册 习题12-3 第3(1)(4)题（p270），总习题十二 第9(1)(3)题（p314）；江南期末 2019–2020–2 第12(1)题；武忠祥讲义 题型三 例1(2) p240–241"
      },
      {
        id: "t8", name: "和函数分段：$x=0$ 单独写，端点用连续性", level: "期末",
        signal: R`求和过程中要==除以 $x$==（如 $\frac{x^n}{n+1}$ 先乘 $x$、$\frac{x^n}{n(n+1)}$ 拆项后有 $\frac1x$），或==端点收敛==`,
        example: { q: R`求幂级数 $\sum\limits_{n=1}^\infty\dfrac{x^n}{n(n+1)}$ 的收敛域及和函数。`, src: "武忠祥严选题 第10章 解答9 p92（答案 p94）；下册 总习题十二 第9(4)题" },
        idea: {
          key: R`裂项后用 ==$\sum\frac{x^n}n=-\ln(1-x)$==；凡是除了 $x$ 的地方，==$x=0$ 处的值单独由级数本身写出==；收敛的端点用==和函数的连续性取单侧极限==。`,
          how: [
            R`++收敛域++：端点常常都收敛`,
            R`++裂项++：$\frac1{n(n+1)}=\frac1n-\frac1{n+1}$`,
            R`++分别求和++：$\sum\frac{x^{n+1}}{n+1}$ 要除以 $x$`,
            R`++补点++：$x=0$ 由级数直接算；端点取极限`
          ],
          refs: [
            { src: "武忠祥讲义 题型三 例1(1) p241", text: R`$S(-1)=\lim_{x\to(-1)^+}S(x)=1-2\ln2$，$S(1)=\lim_{x\to1^-}S(x)=1$` }
          ]
        },
        think: R`$\frac1{n(n+1)}\leqslant\frac1{n^2}$，端点 $x=\pm1$ 都绝对收敛，收敛域 $[-1,1]$；裂项后第二部分要除以 $x$。`,
        first: R`$R=1$，$x=\pm1$ 时 $\left|\dfrac{(\pm1)^n}{n(n+1)}\right|\leqslant\dfrac1{n^2}$，收敛域 $[-1,1]$`,
        steps: [
          R`++裂项++：$0<|x|<1$ 时 $S(x)=\sum\dfrac{x^n}n-\dfrac1x\sum\dfrac{x^{n+1}}{n+1}=-\ln(1-x)-\dfrac1x[-\ln(1-x)-x]$`,
          R`++化简++：$S(x)=1+\left(\dfrac1x-1\right)\ln(1-x)$；$x=-1$ 代入同一公式得 $1-2\ln2$`,
          R`++补点++：$S(0)=0$（每项为 0）；$S(1)=\lim\limits_{x\to1^-}\left[1+\dfrac{1-x}x\ln(1-x)\right]=1$`,
          R`**++下结论++** $S(x)=\begin{cases}1+\left(\frac1x-1\right)\ln(1-x),&-1\leqslant x<1,\ x\neq0,\\0,&x=0,\\1,&x=1\end{cases}$（武忠祥严选题 答案 p94）`
        ],
        pitfall: R`!!只写 $1+\left(\frac1x-1\right)\ln(1-x)$ 一个式子!!，漏了 $x=0$（公式在 0 处没定义）和 $x=1$（$\ln0$ 没定义）`,
        practice: "下册 例6（p268–269），总习题十二 第9(4)题（p314）；武忠祥讲义 题型三 例1(1) p240–241；武忠祥严选题 解答9（p92）；复习总纲 易错2（2024 解 16）"
      },
      {
        id: "t9", name: "求常数项级数的和：构造幂级数再代值", level: "期末",
        signal: R`求 ==$\sum a_nb^n$== 的和，$a_n$ 是 $n$ 的多项式或 $\frac1n$ 这类，$b$ 是 $\frac12$、$\frac13$、$-1$ 这样的数`,
        example: { q: R`级数 $\sum\limits_{n=1}^\infty\dfrac n{3^{n-1}}$ 的和为 ______。`, src: "武忠祥严选题 第10章 填空13 p90（答案 p93）" },
        idea: {
          key: R`把 $b$ 换成 $x$，==求出 $S(x)=\sum a_nx^n$==，再==代 $x=b$==（$b$ 要在收敛域内）。`,
          how: [
            R`++构造++：$\frac1{3^{n-1}}=x^{n-1}$，$x=\frac13$`,
            R`++求和函数++：先积分再求导或先导后积`,
            R`++代值++`
          ],
          refs: [
            { src: "武忠祥讲义 题型三 p240", text: R`常见的求和级数形式为 $\sum a_nb^n$，此时，考虑相应的幂级数 $\sum a_nx^n$，并求出其和函数 $S(x)$，则 $\sum a_nb^n=S(b)$` }
          ]
        },
        think: R`$\frac n{3^{n-1}}=nx^{n-1}$ 在 $x=\frac13$ 处的值，正好是 $\left(\sum x^n\right)'$。`,
        first: R`令 $S(x)=\sum\limits_{n=1}^\infty nx^{n-1}=\left(\sum\limits_{n=0}^\infty x^n\right)'=\dfrac1{(1-x)^2}$，$|x|<1$`,
        steps: [
          R`++代值++：$x=\dfrac13$ 在收敛区间内，原式 $=S\left(\dfrac13\right)=\dfrac1{(2/3)^2}$`,
          R`**++下结论++** 和为 $\dfrac94$（武忠祥严选题 答案 p93）`
        ],
        pitfall: R`!!$x^{n-1}$ 和 $x^n$ 对错!!：$\sum\frac n{3^n}=\frac13\cdot\frac94=\frac34$；!!代入的点不在收敛域内!!还硬代`,
        practice: R`下册 总习题十二 第7(2)题（p314，$2^{\frac13}\cdot4^{\frac19}\cdots$ 化成 $2^{\sum n/3^n}$）；武忠祥讲义 题型三 例2 p241–242；武忠祥严选题 填空9、13，解答10（p89–92）`
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$\sum\dfrac{(x-1)^n}{2^n\cdot n}$ 的 $R=2$，所以收敛域是 $(-1,3)$`, why: R`$(-1,3)$ 只是收敛区间；收敛域要把端点代进去判`, right: R`$x=-1$：$\sum\frac{(-1)^n}n$ 收敛；$x=3$：$\sum\frac1n$ 发散。收敛域 $[-1,3)$（下册 例5 p266–267）`, test: R`$\sum\dfrac{x^n}{n^2}$ 的收敛域？`, ans: R`$[-1,1]$，两个端点都绝对收敛`, link: "知识点 4、题型 1、题型 2" },
      { id: "e2", wrong: R`$\sum\dfrac n{2^n}x^{2n}$：$\rho=\lim\dfrac{a_{n+1}}{a_n}=\dfrac12$，所以 $R=2$`, why: R`缺项级数中 $\frac n{2^n}$ 是 $x^{2n}$ 的系数，不是 $x^n$ 的系数；定理2 不能直接套`, right: R`对通项：$\left|\frac{u_{n+1}}{u_n}\right|\to\frac{x^2}2<1$，$R=\sqrt2$；端点 $\sum n$ 发散，收敛域 $(-\sqrt2,\sqrt2)$（下册 总习题十二 第8(4)题 答案 p343）`, test: R`$\sum\dfrac{(2n)!}{(n!)^2}x^{2n}$ 的收敛半径？`, ans: R`$\frac12$（通项比 $\to4x^2$）（下册 例4 p266）`, link: "知识点 6、题型 3" },
      { id: "e3", wrong: R`$\sum\limits_{n=0}^\infty\dfrac{x^n}{n+1}$ 的和函数 $s(x)=-\dfrac1x\ln(1-x)$，$x\in[-1,1)$`, why: R`求和时两边除以了 $x$，公式在 $x=0$ 处没有意义；但 $x=0$ 在收敛域内，$s(0)=a_0=1$`, right: R`写成分段：$x\neq0$ 时 $-\frac1x\ln(1-x)$，$x=0$ 时 1（下册 例6 p269）`, test: R`某幂级数求得 $S(x)=\dfrac1x\ln\dfrac3{3-x}$，$x\in[-3,3)$，$S(0)$ 应写多少？`, ans: R`由级数本身（或连续性）$S(0)=\lim_{x\to0}\frac1x\ln\frac3{3-x}=\frac13$，要单独写出（复习总纲 易错2）`, link: "题型 8、知识点 9" },
      { id: "e4", wrong: R`$\sum\dfrac{x^n}n$ 在 $[-1,1)$ 上收敛，逐项求导后 $\sum x^{n-1}$ 也在 $[-1,1)$ 上收敛`, why: R`逐项求导、积分只保证收敛半径不变，端点的敛散性要重新判`, right: R`$\sum x^{n-1}$ 在 $x=-1$ 处一般项不趋于 0，收敛域 $(-1,1)$（下册 性质2、3 p268）`, test: R`$\sum x^n$ 的收敛域是 $(-1,1)$，逐项积分得 $\sum\frac{x^{n+1}}{n+1}$，收敛域是什么？`, ans: R`$[-1,1)$：积分后 $x=-1$ 处变成收敛的交错级数`, link: "知识点 8" },
      { id: "e5", wrong: R`$\sum a_nx^n$ 在 $x=1$ 处条件收敛，只能说明 $R\geqslant1$`, why: R`若 $R>1$，$x=1$ 在收敛区间内部，按阿贝尔定理应绝对收敛，与"条件收敛"矛盾`, right: R`条件收敛的点一定是端点，$R=1$；所以 $\sum a_n(x-1)^n$ 的半径也是 1（武忠祥严选题 填空7，答案 p93）`, test: R`$\sum\dfrac{(x-a)^n}n$ 在 $x=-2$ 处条件收敛，$a$ 等于多少？`, ans: R`$a=-1$（$R=1$，$-2-a=\pm1$，$a=-3$ 时 $x=-2$ 处是 $\sum\frac1n$ 发散，舍去）（武忠祥讲义 题型一 例3 p237）`, link: "知识点 3、题型 5" },
      { id: "e6", wrong: R`$\sum\dfrac{[3+(-1)^n]^n}nx^n$：$\lim\left|\dfrac{a_{n+1}}{a_n}\right|$ 不存在，所以没有收敛半径`, why: R`收敛半径总是存在的（阿贝尔定理）；比值、根值的极限不存在只说明这个公式不能用`, right: R`拆成奇数项 $\sum\frac{2^{2k-1}}{2k-1}x^{2k-1}$（$R_1=\frac12$）和偶数项 $\sum\frac{4^{2k}}{2k}x^{2k}$（$R_2=\frac14$），原级数 $R=\frac14$，收敛域 $\left(-\frac14,\frac14\right)$（武忠祥讲义 题型一 例1(4) p236）`, test: R`$\sum\left(\dfrac{3+(-1)^n}4\right)^nx^{2n}$ 的收敛域？`, ans: R`$(-1,1)$（偶数项 $\sum x^{2n}$ 半径 1，奇数项 $\sum\frac{x^{2n}}{2^n}$ 半径 $\sqrt2$）（武忠祥讲义 p236 类似题）`, link: "知识点 5" }
    ]
  });
})();
