/*
类型: 题型
标题: 高等数学 第12章 第4节 函数展开成幂级数 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-17
更新日期: 2026-12-17
状态: 完成

下册 = 同济第八版下册（转换稿页码标记在每页开头，标记后面的内容属于该页）。
12.4 在下册 p270–278：问题提出、系数公式 (4-2) p270，泰勒级数 (4-3)(4-4)、定理（余项趋于 0）p271，麦克劳林级数、直接展开四步 p272，
例1 $\mathrm e^x$ p272–273，例2 $\sin x$、间接展开说明 p273，基本展开式和 $\ln(1+x)$、$\cos x$、$a^x$、$\arctan x$ p274，例3 p274，例4 p274–275，例5 p275，
例6 二项展开 p276–277，$\sqrt{1+x}$、$\frac1{\sqrt{1+x}}$ p277，习题12-4 p277–278；答案 p339–340。
武忠祥讲义 = 武忠祥高等数学辅导讲义（强化）第7章第二节（转换稿页码标记在每页末尾，标记前面的内容属于该页）：
函数的幂级数展开 p233–234，常用展开式 p234，直接法和间接法 p234，题型二 将函数展开为幂级数 例1 p237–238，例2 p238，例3、例4 p239。
武忠祥严选题 = 武忠祥基础篇高等数学基础严选题 第10章（解答1–8 p90–92，填空10、12 p89，答案 p93–94）。
江南期末 = Drive「高数下-无穷级数题摘录」里的往年下册卷。
恆期末只用武忠祥，张宇的书不列页码。计算都用 sympy 验算过（/home/user/verify/c12.py）。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "12.4",
    chapter: 12,
    title: "函数展开成幂级数",
    pages: "下册 p270–278",
    sources: [
      "教材（同济第八版下册）第十二章第四节 p270–278，习题12-4 答案 p339–340，总习题十二 第11、12题 p314（答案 p343）",
      "武忠祥讲义 第7章第二节 函数的幂级数展开 p233–234，题型二 将函数展开为幂级数 p237–239",
      "武忠祥严选题 第10章 解答1–8（p90–92），填空10、12（p89），答案 p93–94",
      "江南期末 2009–2010–2、2010–2011–2 下册卷 展开题"
    ],
    updated: "2026-12-17",

    framework: {
      main: R`能展开就只有一种展开：==系数必须是 $a_n=\frac{f^{(n)}(x_0)}{n!}$==，即泰勒级数；它收敛到 $f$ 的条件是==泰勒公式余项 $R_n(x)\to0$==。实际做题几乎不用直接法，而是==从五个基本展开式出发==（$\frac1{1+x}$、$\mathrm e^x$、$\sin x$、$\cos x$、$\ln(1+x)$），通过==变量代换、四则运算、逐项求导积分==得到新函数的展开——这叫间接展开，结果的唯一性保证它就是泰勒级数。最后==一定写出展开式成立的区间==。`,
      nodes: [
        { id: "TAY", go: "p1", col: 1, row: 0, kind: "map", label: "泰勒级数", sub: R`$a_n=\frac{f^{(n)}(x_0)}{n!}$` },
        { id: "REM", go: "p2", col: 2, row: 0, kind: "prop", label: "余项 → 0", sub: "收敛到 f 的充要条件" },
        { id: "DIR", go: "p3", col: 2, row: 1, kind: "build", label: "直接展开", sub: "求导 + 验余项" },
        { id: "BASE", go: "p4", col: 0, row: 0, kind: "map", label: "五个基本展开", sub: R`$\frac1{1+x}$、$\mathrm e^x$、$\sin x$、…` },
        { id: "IND", go: "p6", col: 0, row: 1, kind: "func", label: "间接展开", sub: "代换 · 四则 · 求导积分" },
        { id: "X0", go: "p7", col: 1, row: 1, kind: "build", label: "在 $x_0$ 处展开", sub: R`凑 $x-x_0$` },
        { id: "BIN", go: "p5", col: 0, row: 2, kind: "prop", label: "二项展开", sub: R`$(1+x)^m$` },
        { id: "COEF", go: "p8", col: 1, row: 2, kind: "func", label: "求 $f^{(n)}(0)$", sub: R`$n!\,a_n$` }
      ],
      edges: [
        { from: "TAY", to: "REM", label: "何时相等" },
        { from: "REM", to: "DIR", label: "验证" },
        { from: "TAY", to: "BASE", label: "推出" },
        { from: "BASE", to: "IND", label: "出发点" },
        { from: "IND", to: "X0", label: "换元" },
        { from: "IND", to: "BIN", label: "推广" },
        { from: "X0", to: "COEF", label: "唯一性" }
      ],
      keys: [
        { q: R`$f$ 在 $x_0$ 处的泰勒级数是什么？它什么时候等于 $f$？`, a: R`$\sum\limits_{n=0}^\infty\frac{f^{(n)}(x_0)}{n!}(x-x_0)^n$；==等于 $f(x)$ ⇔ 泰勒公式余项 $R_n(x)\to0$==（下册 p271）。能展开时展开式唯一，系数必为 $\frac{f^{(n)}(x_0)}{n!}$（下册 p270–271）。` },
        { q: R`五个基本展开式和成立区间？`, a: R`$\mathrm e^x=\sum\frac{x^n}{n!}$、$\sin x=\sum\frac{(-1)^nx^{2n+1}}{(2n+1)!}$、$\cos x=\sum\frac{(-1)^nx^{2n}}{(2n)!}$，==$(-\infty,+\infty)$==；$\frac1{1+x}=\sum(-1)^nx^n$，==$(-1,1)$==；$\ln(1+x)=\sum\frac{(-1)^{n-1}x^n}n$，==$(-1,1]$==（下册 p274）。` },
        { q: R`间接展开有哪些手段？`, a: R`==变量代换==（$x\to-x$、$x^2$、$\frac x2$、$x\ln a$）、==四则运算==（部分分式、乘多项式）、==逐项求导、逐项积分==（$\arctan$、$\ln$ 先求导）、==三角恒等变形==（降幂、和角）（下册 p273–276；武忠祥讲义 p234）。` },
        { q: R`在 $x_0$ 处展开怎么做？`, a: R`把函数==写成 $x-x_0$ 的函数==：$\frac1{a+x}=\frac1{(a+x_0)+(x-x_0)}$，$\sin x=\sin\left[x_0+(x-x_0)\right]$，再套基本展开，区间写成 $|x-x_0|<R$（下册 例4、例5 p274–275）。` }
      ]
    },

    points: [
      {
        group: "一、泰勒级数",
        items: [
          {
            id: "p1", kind: "定义", name: "泰勒级数、麦克劳林级数，展开式唯一", page: "下册 p270–272；武忠祥讲义 p233",
            body: R`若 $f$ 在 $U(x_0)$ 内能展开成 $\sum a_n(x-x_0)^n$，则 $f$ 在 $U(x_0)$ 内有任意阶导数，且==系数唯一确定：$a_n=\dfrac{f^{(n)}(x_0)}{n!}$==。$\sum\limits_{n=0}^\infty\dfrac{f^{(n)}(x_0)}{n!}(x-x_0)^n$ 叫 $f$ 在 $x_0$ 处的==泰勒级数==；$x_0=0$ 时叫==麦克劳林级数==。`,
            notes: [
              R`推导：对展开式逐项求 $n$ 阶导，令 $x=x_0$，得 $f^{(n)}(x_0)=n!\,a_n$（下册 p270）`,
              R`==唯一性是间接展开的依据==：不管用什么方法得到的幂级数，只要它在某邻域内等于 $f$，就是泰勒级数`,
              R`在 $x_0$ 处某阶导数不存在就不能展开：$x^{7/3}$ 在 0 处三阶导数不存在（下册 p272）`
            ],
            quiz: R`$f(x)$ 的麦克劳林展开中 $x^5$ 的系数是 3，$f^{(5)}(0)$ 等于多少？`
          },
          {
            id: "p2", kind: "定理", name: "能展开成泰勒级数的充要条件", page: "下册 定理 p271",
            body: R`设 $f$ 在 $U(x_0)$ 内有各阶导数，则 $f$ 在该邻域内能展开成泰勒级数 ==⇔ 泰勒公式的余项 $\lim\limits_{n\to\infty}R_n(x)=0$==，$x\in U(x_0)$。`,
            notes: [
              R`原因：泰勒多项式 $p_n(x)$ 就是泰勒级数的部分和，$f=p_n+R_n$，所以 $p_n\to f$ ⇔ $R_n\to0$（下册 p271）`,
              R`!!泰勒级数收敛，不一定收敛到 $f$!!：$f(x)=\mathrm e^{-\frac1{x^2}}$（$x\neq0$），$f(0)=0$，各阶导数在 0 处都是 0，麦克劳林级数恒为 0，却不等于 $f$`
            ],
            quiz: R`"$f$ 的泰勒级数收敛"和"$f$ 能展开成泰勒级数"是一回事吗？`
          },
          {
            id: "p3", kind: "方法", name: "直接展开法（四步）", page: "下册 p272；武忠祥讲义 p234",
            body: R`① 求 $f^{(n)}(x)$；② 求 $f^{(n)}(0)$；③ 写出 $\sum\frac{f^{(n)}(0)}{n!}x^n$，==求收敛半径 $R$==；④ ==验证 $|x|<R$ 时余项 $R_n(x)=\frac{f^{(n+1)}(\theta x)}{(n+1)!}x^{n+1}\to0$==，成立则展开式成立。`,
            notes: [
              R`例：$\mathrm e^x$ 的余项 $|R_n|<\mathrm e^{|x|}\frac{|x|^{n+1}}{(n+1)!}\to0$，得 $\mathrm e^x=\sum\frac{x^n}{n!}$（下册 例1 p272–273）`,
              R`例：$\sin x$ 的 $f^{(n)}(0)$ 循环取 $0,1,0,-1$，余项 $\leqslant\frac{|x|^{n+1}}{(n+1)!}\to0$（下册 例2 p273）`,
              R`直接法计算量大、余项难估，主要用来推出基本展开式；做题用间接法（武忠祥讲义 p234 注）`
            ],
            quiz: R`直接展开法为什么一定要验证余项？`
          }
        ]
      },
      {
        group: "二、基本展开式与间接展开",
        items: [
          {
            id: "p4", kind: "公式", name: "五个基本展开式", page: "下册 (4-7)–(4-11) p273–274；武忠祥讲义 p234",
            body: R`$$\begin{aligned}\mathrm e^x&=\sum_{n=0}^\infty\frac{x^n}{n!}=1+x+\frac{x^2}{2!}+\cdots,&&-\infty<x<+\infty;\\\sin x&=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{(2n+1)!}=x-\frac{x^3}{3!}+\cdots,&&-\infty<x<+\infty;\\\cos x&=\sum_{n=0}^\infty\frac{(-1)^nx^{2n}}{(2n)!}=1-\frac{x^2}{2!}+\cdots,&&-\infty<x<+\infty;\\\frac1{1+x}&=\sum_{n=0}^\infty(-1)^nx^n=1-x+x^2-\cdots,&&-1<x<1;\\\ln(1+x)&=\sum_{n=1}^\infty\frac{(-1)^{n-1}x^n}n=x-\frac{x^2}2+\cdots,&&-1<x\leqslant1.\end{aligned}$$`,
            notes: [
              R`==记住前三个，后两个也就有了==：$\cos x$ 是 $\sin x$ 求导，$\ln(1+x)$ 是 $\frac1{1+x}$ 积分（下册 p274）`,
              R`==$\ln(1+x)$ 的区间是 $(-1,1]$==：$x=1$ 时是收敛的交错级数，$x=-1$ 时是 $-\sum\frac1n$ 发散`,
              R`$\frac1{1-x}=\sum x^n$，$-\ln(1-x)=\sum\frac{x^n}n$（$-1\leqslant x<1$），是上面两个把 $x$ 换成 $-x$`,
              R`和 3.3 泰勒公式里的麦克劳林公式一一对应：取前 $n$ 项就是带余项的泰勒公式`
            ],
            quiz: R`$\ln(1+x)$ 的展开式在 $x=-1$、$x=1$ 处成立吗？`
          },
          {
            id: "p5", kind: "公式", name: "二项展开式", page: "下册 例6 (4-12) p276–277",
            body: R`对任意实数 $m$，$$(1+x)^m=1+mx+\frac{m(m-1)}{2!}x^2+\cdots+\frac{m(m-1)\cdots(m-n+1)}{n!}x^n+\cdots,\quad-1<x<1,$$==端点是否成立看 $m$==。$m$ 为正整数时就是二项式定理。`,
            notes: [
              R`$m=\frac12$：$\sqrt{1+x}=1+\frac12x-\frac1{2\times4}x^2+\cdots$，$[-1,1]$；$m=-\frac12$：$\frac1{\sqrt{1+x}}=1-\frac12x+\frac{1\times3}{2\times4}x^2-\cdots$，$(-1,1]$（下册 p277）`,
              R`证明不直接估余项：设级数和为 $F(x)$，证 $(1+x)F'=mF$，再证 $\frac{F}{(1+x)^m}$ 为常数 1（下册 p276–277）`,
              R`期末很少直接考，主要用于 $\frac1{\sqrt{1+x^2}}$ 积分得 $\ln(x+\sqrt{1+x^2})$ 这类（下册 总习题十二 第12(1)题）`
            ],
            quiz: R`$(1+x)^m$ 展开式中 $x^2$ 的系数是什么？`
          },
          {
            id: "p6", kind: "方法", name: "间接展开法", page: "下册 p273–275；武忠祥讲义 p234",
            body: R`==从已知展开式出发==，利用==变量代换、四则运算、逐项求导、逐项积分==得到新函数的展开式；由唯一性，它就是泰勒级数。==展开式成立的区间要跟着变换==：代换 $x\to u(x)$ 时解 $u(x)$ 落在原区间内；几个级数相加取==交集==；逐项积分后端点要重判。`,
            notes: [
              R`代换：$a^x=\mathrm e^{x\ln a}=\sum\frac{(\ln a)^n}{n!}x^n$；$\frac1{1+x^2}=\sum(-1)^nx^{2n}$，$(-1,1)$（下册 p274）`,
              R`积分：$\arctan x=\int_0^x\frac{\mathrm dt}{1+t^2}=\sum\frac{(-1)^n}{2n+1}x^{2n+1}$，==$[-1,1]$==（积分后两个端点都收敛）（下册 p274）`,
              R`乘多项式：$(1-x)\ln(1+x)=x+\sum\limits_{n=2}^\infty\frac{(-1)^{n-1}(2n-1)}{n(n-1)}x^n$，$(-1,1]$，要把下标对齐再合并同次幂（下册 例3 p274）`
            ],
            quiz: R`由 $\frac1{1+x}$ 的展开式，怎样得到 $\frac1{1+x^2}$ 和 $\arctan x$ 的展开式？`
          },
          {
            id: "p7", kind: "方法", name: "在 $x_0$ 处展开（展开成 $x-x_0$ 的幂级数）", page: "下册 例4、例5 p274–275",
            body: R`把函数改写成 ==$t=x-x_0$ 的函数==，再用基本展开式。常用变形：==$\dfrac1{a+x}=\dfrac1{(a+x_0)+(x-x_0)}=\dfrac1{a+x_0}\cdot\dfrac1{1+\frac{x-x_0}{a+x_0}}$==；$\sin x=\sin[x_0+(x-x_0)]$ 用和角公式；$\ln x=\ln[x_0+(x-x_0)]$ 提出 $x_0$。`,
            notes: [
              R`例：$\sin x=\frac1{\sqrt2}\left[\cos\left(x-\frac\pi4\right)+\sin\left(x-\frac\pi4\right)\right]$，再分别展开（下册 例4 p274–275）`,
              R`例：$\frac1{x^2+4x+3}=\frac1{4(1+\frac{x-1}2)}-\frac1{8(1+\frac{x-1}4)}$，区间取 $(-1,3)$ 与 $(-3,5)$ 的交集 $(-1,3)$（下册 例5 p275）`,
              R`==区间以 $x_0$ 为中心==：$\left|\frac{x-x_0}{c}\right|<1$ 即 $x_0-|c|<x<x_0+|c|$`
            ],
            quiz: R`把 $\dfrac1x$ 展开成 $x-3$ 的幂级数，第一步怎样变形？区间是什么？`
          },
          {
            id: "p8", kind: "方法", name: "用展开式求高阶导数 $f^{(n)}(0)$", page: "下册 (4-2) p270；武忠祥讲义 题型二 例3、例4 p239",
            body: R`由唯一性，若求得 $f(x)=\sum a_nx^n$，则 ==$f^{(n)}(0)=n!\,a_n$==。所以求 $f^{(n)}(0)$ 可以先间接展开，==找到 $x^n$ 的系数再乘 $n!$==，比逐次求导快得多。`,
            notes: [
              R`例：$x^2\ln(1+x)=\sum\frac{(-1)^{n-1}}nx^{n+2}$，$x^n$ 的系数 $\frac{(-1)^{n-1}}{n-2}$，$f^{(n)}(0)=\frac{(-1)^{n-1}n!}{n-2}$（$n>2$）（武忠祥讲义 例3 p239）`,
              R`奇偶性也能直接读出：$\frac{\sin x}x$ 只有偶次项，$f^{(2n+1)}(0)=0$（武忠祥讲义 例4 p239）`
            ],
            quiz: R`$f(x)=\mathrm e^{x^2}$，$f^{(10)}(0)$ 等于多少？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: R`有理分式：部分分式 + $\frac1{1-u}$`, level: "期末",
        signal: R`函数是==分母可因式分解的有理分式==，如 $\frac1{x^2+5x+6}$、$\frac{x}{x^2+x-2}$`,
        example: { q: R`将 $f(x)=\dfrac1{x^2+5x+6}$ 展开为 $x$ 的幂级数。`, src: "武忠祥严选题 第10章 解答2 p90（答案 p93）" },
        idea: {
          key: R`==拆成部分分式==，每一项化成 ==$\frac{c}{1\pm\frac xa}$==，套 $\frac1{1+u}=\sum(-1)^nu^n$；区间取各部分的==交集==。`,
          how: [
            R`++因式分解、部分分式++`,
            R`++每项提出常数++：$\frac1{a+x}=\frac1a\cdot\frac1{1+\frac xa}$`,
            R`++套公式++：$\frac1{1+u}=\sum(-1)^nu^n$，$|u|<1$`,
            R`++合并同次幂++，区间取交集`
          ],
          refs: [
            { src: "武忠祥讲义 题型二 例1(2) p237", text: R`$f(x)=\frac6{x+6}-\frac1{x-1}=\frac1{1+\frac x6}+\frac1{1-x}=\sum(-1)^n\left(\frac x6\right)^n+\sum x^n$` }
          ]
        },
        think: R`$x^2+5x+6=(x+2)(x+3)$，拆成 $\frac1{x+2}-\frac1{x+3}$，两项分别是 $|x|<2$、$|x|<3$。`,
        first: R`$f(x)=\dfrac1{(x+2)(x+3)}=\dfrac1{x+2}-\dfrac1{x+3}=\dfrac12\cdot\dfrac1{1+\frac x2}-\dfrac13\cdot\dfrac1{1+\frac x3}$`,
        steps: [
          R`++分别展开++：$\dfrac12\cdot\dfrac1{1+\frac x2}=\sum\limits_{n=0}^\infty\dfrac{(-1)^nx^n}{2^{n+1}}$（$|x|<2$），$\dfrac13\cdot\dfrac1{1+\frac x3}=\sum\limits_{n=0}^\infty\dfrac{(-1)^nx^n}{3^{n+1}}$（$|x|<3$）`,
          R`++合并++：$f(x)=\sum\limits_{n=0}^\infty(-1)^n\left(\dfrac1{2^{n+1}}-\dfrac1{3^{n+1}}\right)x^n$`,
          R`**++下结论++** 区间取交集 $|x|<2$，即 $(-2,2)$（武忠祥严选题 答案 p93）`
        ],
        pitfall: R`!!$\frac1{x+2}$ 写成 $\frac1{1+\frac x2}$!!，漏了前面的 $\frac12$；!!区间取并集!! $(-3,3)$`,
        practice: "下册 例5（p275），习题12-4 第6题（p278）；武忠祥讲义 题型二 例1(1)(2) p237；武忠祥严选题 解答2、6（p90–91）"
      },
      {
        id: "t2", name: R`在 $x_0$ 处展开：令 $t=x-x_0$`, level: "期末",
        signal: R`题目说"展开成 ==$(x-x_0)$ 的幂级数==""在 $x=x_0$ 处展开"`,
        example: { q: R`将 $f(x)=\dfrac1{x^2+3x+2}$ 展开成 $(x+4)$ 的幂级数。`, src: "下册 习题12-4 第6题 p278（答案 p340）" },
        idea: {
          key: R`先部分分式，再把每个分母==写成 $(a+x_0)+(x-x_0)$==，提出常数后套 $\frac1{1+u}$，区间以 $x_0$ 为中心。`,
          how: [
            R`++部分分式++`,
            R`++换中心++：$x+1=(x+4)-3$，$x+2=(x+4)-2$`,
            R`++提常数套公式++：$\frac1{-3+t}=-\frac13\cdot\frac1{1-\frac t3}$`,
            R`++区间++：各 $|t|<\cdots$ 取交集，再换回 $x$`
          ],
          refs: [
            { src: "下册 例5 p275", text: R`$f(x)=\frac1{2(1+x)}-\frac1{2(3+x)}=\frac1{4\left(1+\frac{x-1}2\right)}-\frac1{8\left(1+\frac{x-1}4\right)}$` }
          ]
        },
        think: R`中心是 $-4$：$x+1=t-3$，$x+2=t-2$，其中 $t=x+4$。两个都是 $\frac{-1}{c-t}$ 型，用 $\frac1{1-u}=\sum u^n$。`,
        first: R`令 $t=x+4$，$f=\dfrac1{x+1}-\dfrac1{x+2}=\dfrac1{t-3}-\dfrac1{t-2}=\dfrac12\cdot\dfrac1{1-\frac t2}-\dfrac13\cdot\dfrac1{1-\frac t3}$`,
        steps: [
          R`++展开++：$\dfrac12\cdot\dfrac1{1-\frac t2}=\sum\dfrac{t^n}{2^{n+1}}$（$|t|<2$），$\dfrac13\cdot\dfrac1{1-\frac t3}=\sum\dfrac{t^n}{3^{n+1}}$（$|t|<3$）`,
          R`++合并++：$f(x)=\sum\limits_{n=0}^\infty\left(\dfrac1{2^{n+1}}-\dfrac1{3^{n+1}}\right)(x+4)^n$`,
          R`**++下结论++** $|x+4|<2$，即 $-6<x<-2$（下册 答案 p340）`
        ],
        pitfall: R`!!符号弄错!!：$\frac1{t-3}=-\frac13\cdot\frac1{1-\frac t3}$，负号要跟着走；!!区间写成 $(-2,2)$!!，没有平移到以 $-4$ 为中心`,
        practice: R`下册 例4、例5（p274–275），习题12-4 第3–6题（p278）；江南期末 2010–2011–2 填空(4) $\frac1{1+x}$ 展开成 $(x-1)$ 的幂级数；武忠祥讲义 题型二 例2 p238；武忠祥严选题 解答1、6、7（p90–92）`
      },
      {
        id: "t3", name: "对数函数：先因式分解拆成两个 ln", level: "期末",
        signal: R`函数是 ==$\ln(\text{二次式})$==，如 $\ln(1-x-2x^2)$、$\ln(2+x-3x^2)$`,
        example: { q: R`将 $f(x)=\ln(2+x-3x^2)$ 在 $x=0$ 处展开为幂级数。`, src: "武忠祥严选题 第10章 解答8 p92（答案 p94）" },
        idea: {
          key: R`真数==因式分解==，$\ln(AB)=\ln A+\ln B$，每个化成 ==$\ln(1+u)$==，套 $\sum\frac{(-1)^{n-1}u^n}n$；区间是各个 $u$ 的 $(-1,1]$ 的交集。`,
          how: [
            R`++因式分解++，提出常数使每个因子为 $1+u$ 的形式`,
            R`++拆成 ln 的和++`,
            R`++分别套 $\ln(1+u)$++，注意 $u=-x$ 时端点方向反过来`,
            R`++合并、写区间++`
          ],
          refs: [
            { src: "武忠祥讲义 题型二 例1(6) p238", text: R`$f(x)=\ln[(1+x)(1-2x)]=\ln(1+x)+\ln(1-2x)$……$x\in\left[-\frac12,\frac12\right)$` }
          ]
        },
        think: R`$2+x-3x^2=(1-x)(2+3x)=2(1-x)\left(1+\frac32x\right)$；$\ln(1-x)$ 要 $-1\leqslant x<1$，$\ln\left(1+\frac32x\right)$ 要 $-\frac23<x\leqslant\frac23$。`,
        first: R`$f(x)=\ln2+\ln(1-x)+\ln\left(1+\dfrac32x\right)$`,
        steps: [
          R`++分别展开++：$\ln(1-x)=-\sum\limits_{n=1}^\infty\dfrac{x^n}n$（$-1\leqslant x<1$），$\ln\left(1+\dfrac32x\right)=\sum\limits_{n=1}^\infty\dfrac{(-1)^{n-1}}n\left(\dfrac32\right)^nx^n$（$-\dfrac23<x\leqslant\dfrac23$）`,
          R`++合并++：$f(x)=\ln2+\sum\limits_{n=1}^\infty\dfrac{(-1)^{n-1}\left(\frac32\right)^n-1}nx^n$`,
          R`**++下结论++** 区间取交集 $-\dfrac23<x\leqslant\dfrac23$（武忠祥严选题 答案 p94）`
        ],
        pitfall: R`!!忘了提出常数 $\ln2$!!；!!端点开闭弄反!!：$\ln(1-x)$ 在 $x=-1$ 成立、$x=1$ 不成立`,
        practice: "下册 习题12-4 第2(2)题、第3(2)题（p277–278）；武忠祥讲义 题型二 例1(6)(7) p238；武忠祥严选题 解答5、8（p91–92）"
      },
      {
        id: "t4", name: "先求导再积分：arctan、ln 型", level: "期末",
        signal: R`函数是 ==$\arctan(\cdots)$、$\ln(\cdots)$== 等，直接展开难，但==导数是有理函数==`,
        example: { q: R`将 $f(x)=\arctan\dfrac{1-x}{1+x}$ 展开成 $x$ 的幂级数，并求 $\sum\limits_{n=0}^\infty\dfrac{(-1)^n}{2n+1}$ 的和。`, src: "江南期末 2009–2010–2 下册卷 六（10 分）；武忠祥严选题 解答4 同类" },
        idea: {
          key: R`==求导变成有理函数==，展开后==从 0 到 $x$ 逐项积分==，加上 ==$f(0)$==；积分后端点单独判，函数在端点有定义且级数收敛才能包含。`,
          how: [
            R`++求导++：化成 $\frac{c}{1+x^2}$ 等`,
            R`++展开导数++`,
            R`++积分++：$f(x)=f(0)+\int_0^xf'(t)\,\mathrm dt$`,
            R`++定区间++：级数收敛且 $f$ 在该点连续`
          ],
          refs: [
            { src: "武忠祥讲义 题型二 例1(3) p237–238", text: R`$f'(x)=\frac1{1+x^2}=\sum(-1)^nx^{2n}$……又 $f(0)=\arctan1=\frac\pi4$，则 $f(x)=\frac\pi4+\sum\frac{(-1)^nx^{2n+1}}{2n+1}$，$x\in[-1,1)$` }
          ]
        },
        think: R`$\left(\arctan\frac{1-x}{1+x}\right)'=-\frac1{1+x^2}$，$f(0)=\frac\pi4$；$x=-1$ 时原函数无定义，$x=1$ 时级数收敛且 $f(1)=0$。`,
        first: R`$f'(x)=\dfrac1{1+\left(\frac{1-x}{1+x}\right)^2}\cdot\dfrac{-2}{(1+x)^2}=-\dfrac1{1+x^2}=-\sum\limits_{n=0}^\infty(-1)^nx^{2n}$，$|x|<1$`,
        steps: [
          R`++积分++：$f(x)=f(0)+\int_0^xf'(t)\,\mathrm dt=\dfrac\pi4-\sum\limits_{n=0}^\infty\dfrac{(-1)^nx^{2n+1}}{2n+1}$`,
          R`++定区间++：$x=1$ 时级数收敛且 $f$ 连续，成立；$x=-1$ 时 $f$ 无定义。区间 $(-1,1]$`,
          R`++代 $x=1$++：$f(1)=\arctan0=0$，所以 $\dfrac\pi4-\sum\dfrac{(-1)^n}{2n+1}=0$`,
          R`**++下结论++** $f(x)=\dfrac\pi4-\sum\limits_{n=0}^\infty\dfrac{(-1)^n}{2n+1}x^{2n+1}$，$x\in(-1,1]$；$\sum\limits_{n=0}^\infty\dfrac{(-1)^n}{2n+1}=\dfrac\pi4$`
        ],
        pitfall: R`!!积分后忘了加 $f(0)=\frac\pi4$!!；!!把 $x=-1$ 也包含进来!!（级数在 $-1$ 收敛，但原函数在 $-1$ 没有定义）`,
        practice: R`下册 p274 $\arctan x$ 的展开，总习题十二 第12(1)题（p314）；江南期末 2009–2010–2 六；武忠祥讲义 题型二 例1(3)(4)(5) p237–238；武忠祥严选题 解答3、4（p91）`
      },
      {
        id: "t5", name: "三角函数：先降幂或和角，再代换", level: "期末",
        signal: R`函数是 ==$\sin^2x$、$\cos^2x$、$\sin x\cos x$== 或要在 $x_0\neq0$ 处展开 $\sin x$、$\cos x$`,
        example: { q: R`将 $\sin^2x$ 展开成 $x$ 的幂级数，并求展开式成立的区间。`, src: "下册 习题12-4 第2(4)题 p277（答案 p339）" },
        idea: {
          key: R`用==降幂、积化和差、和角公式==变成 $\sin(ax+b)$、$\cos(ax+b)$ 的线性组合，再把 $x$ 换成 $ax$ 代入基本展开。`,
          how: [
            R`++恒等变形++：$\sin^2x=\frac{1-\cos2x}2$`,
            R`++代换++：$\cos2x=\sum\frac{(-1)^n(2x)^{2n}}{(2n)!}$`,
            R`++整理++：常数项抵消，下标从 1 开始`
          ],
          refs: [
            { src: "下册 例4 p274–275", text: R`$\sin x=\sin\left[\frac\pi4+\left(x-\frac\pi4\right)\right]=\frac1{\sqrt2}\left[\cos\left(x-\frac\pi4\right)+\sin\left(x-\frac\pi4\right)\right]$` }
          ]
        },
        think: R`降幂后只剩 $\cos2x$，把 $\cos u$ 的展开中 $u$ 换成 $2x$；$n=0$ 的项是 1，和前面的 $\frac12$ 抵消。`,
        first: R`$\sin^2x=\dfrac12-\dfrac12\cos2x$`,
        steps: [
          R`++代换++：$\cos2x=\sum\limits_{n=0}^\infty\dfrac{(-1)^n(2x)^{2n}}{(2n)!}=1+\sum\limits_{n=1}^\infty\dfrac{(-1)^n(2x)^{2n}}{(2n)!}$`,
          R`++代回++：$\sin^2x=-\dfrac12\sum\limits_{n=1}^\infty\dfrac{(-1)^n(2x)^{2n}}{(2n)!}=\sum\limits_{n=1}^\infty\dfrac{(-1)^{n-1}(2x)^{2n}}{2\cdot(2n)!}$`,
          R`**++下结论++** 成立区间 $(-\infty,+\infty)$（下册 答案 p339）`
        ],
        pitfall: R`!!常数项没处理!!，留下 $\frac12-\frac12$；!!$(2x)^{2n}$ 写成 $2x^{2n}$!!`,
        practice: "下册 例4（p274–275），习题12-4 第1、2(1)(3)(4)、4题（p277）；武忠祥讲义 题型二 例2(1) p238"
      },
      {
        id: "t6", name: "多项式乘已知展开：对齐下标合并", level: "期末",
        signal: R`函数是==多项式 × 基本函数==，如 $(1+x)\ln(1+x)$、$(1-x)\ln(1+x)$、$x\mathrm e^x$、$x^2\ln(1+x)$`,
        example: { q: R`将 $(1+x)\ln(1+x)$ 展开成 $x$ 的幂级数，并求展开式成立的区间。`, src: "下册 习题12-4 第2(5)题 p277（答案 p339）" },
        idea: {
          key: R`先展开基本函数，==乘进去后把两个级数的指数对齐==（改下标），再合并同次幂。`,
          how: [
            R`++展开基本函数++`,
            R`++分配++：$(1+x)\sum=\sum+x\sum$`,
            R`++改下标++：$x\sum\frac{(-1)^{n-1}x^n}n=\sum\frac{(-1)^nx^n}{n-1}$（$n$ 从 2 开始）`,
            R`++合并++：单独写出对不齐的头几项`
          ],
          refs: [
            { src: "下册 例3 p274", text: R`$=\sum\frac{(-1)^{n-1}}nx^n-\sum_{n=2}^\infty\frac{(-1)^n}{n-1}x^n=x+\sum_{n=2}^\infty\frac{(-1)^{n-1}(2n-1)}{n(n-1)}x^n$` }
          ]
        },
        think: R`第一个级数从 $x^1$ 开始，乘 $x$ 后的从 $x^2$ 开始；$x^1$ 单独写，$n\geqslant2$ 合并：$\frac{(-1)^{n-1}}n+\frac{(-1)^n}{n-1}=\frac{(-1)^n}{n(n-1)}$。`,
        first: R`$(1+x)\ln(1+x)=\sum\limits_{n=1}^\infty\dfrac{(-1)^{n-1}x^n}n+\sum\limits_{n=1}^\infty\dfrac{(-1)^{n-1}x^{n+1}}n$`,
        steps: [
          R`++改下标++：第二个令 $n+1\to n$，得 $\sum\limits_{n=2}^\infty\dfrac{(-1)^nx^n}{n-1}$`,
          R`++合并++：$x+\sum\limits_{n=2}^\infty\left[\dfrac{(-1)^{n-1}}n+\dfrac{(-1)^n}{n-1}\right]x^n=x+\sum\limits_{n=2}^\infty\dfrac{(-1)^nx^n}{n(n-1)}$`,
          R`**++下结论++** 成立区间 $(-1,1]$（下册 答案 p339）`
        ],
        pitfall: R`!!改下标时符号 $(-1)^{n-1}$ 没跟着变!!；!!忘了单独写 $n=1$ 的项 $x$!!`,
        practice: "下册 例3（p274），习题12-4 第2(5)题、第3(3)题（p277–278）；武忠祥讲义 题型二 例3 p239"
      },
      {
        id: "t7", name: R`先积分再求导：$\frac1{(a-x)^2}$ 型`, level: "期末",
        signal: R`函数是 ==$\frac1{(a\pm x)^2}$==，或能看成某个已知函数的导数`,
        example: { q: R`将 $\dfrac1{(2-x)^2}$ 展开成 $x$ 的幂级数。`, src: "下册 总习题十二 第12(2)题 p314（答案 p343）" },
        idea: {
          key: R`==$\frac1{(a-x)^2}=\left(\frac1{a-x}\right)'$==：先展开 $\frac1{a-x}$，再==逐项求导==，半径不变。`,
          how: [
            R`++认出导数++：$\frac1{(2-x)^2}=\left(\frac1{2-x}\right)'$`,
            R`++展开原函数++：$\frac1{2-x}=\frac12\cdot\frac1{1-\frac x2}=\sum\frac{x^n}{2^{n+1}}$`,
            R`++逐项求导++，写区间`
          ],
          refs: [
            { src: "武忠祥讲义 题型二 例2(3) p238", text: R`$f(x)=-\left(\frac1{x+2}\right)'=-\left(\frac1{1+(x+1)}\right)'=-\left(\sum(-1)^n(x+1)^n\right)'$` }
          ]
        },
        think: R`$\left(\frac1{2-x}\right)'=\frac1{(2-x)^2}$，符号正好是正的；$\frac1{2-x}$ 的展开半径 2。`,
        first: R`$\dfrac1{2-x}=\sum\limits_{n=0}^\infty\dfrac{x^n}{2^{n+1}}$，$|x|<2$`,
        steps: [
          R`++逐项求导++：$\dfrac1{(2-x)^2}=\left(\dfrac1{2-x}\right)'=\sum\limits_{n=1}^\infty\dfrac{nx^{n-1}}{2^{n+1}}$`,
          R`++区间++：求导后半径不变，端点 $x=\pm2$ 一般项不趋于 0`,
          R`**++下结论++** $\dfrac1{(2-x)^2}=\sum\limits_{n=1}^\infty\dfrac n{2^{n+1}}x^{n-1}$，$x\in(-2,2)$（下册 答案 p343）`
        ],
        pitfall: R`!!求导时符号弄错!!：$\left(\frac1{2+x}\right)'=-\frac1{(2+x)^2}$，要补负号；!!求导后下标还从 0 开始!!（$n=0$ 项求导为 0）`,
        practice: "下册 总习题十二 第12(2)题（p314）；武忠祥讲义 题型二 例2(3) p238；武忠祥严选题 解答7（p92）"
      },
      {
        id: "t8", name: R`用 $\mathrm e^x$、$\sin x$ 的展开求数项级数的和`, level: "期末",
        signal: R`数项级数里有 ==$n!$、$(2n+1)!$==，如 $\sum\frac{n^2}{n!}$、$\sum\frac{2^n}{n!}$、$\sum(-1)^n\frac{n+1}{(2n+1)!}$`,
        example: { q: R`求 $\sum\limits_{n=1}^\infty\dfrac{n^2}{n!}$ 的和。`, src: "下册 总习题十二 第11(1)题 p314（答案 p343）" },
        idea: {
          key: R`把分子的 $n$ 的多项式==拆成 $n(n-1)$、$n$、常数==，分别和 $n!$ 约分，化成 ==$\sum\frac1{k!}=\mathrm e$== 的样子；带 $(2n+1)!$ 的对应 $\sin1$、$\cos1$。`,
          how: [
            R`++拆分子++：$n^2=n(n-1)+n$`,
            R`++约分++：$\frac{n(n-1)}{n!}=\frac1{(n-2)!}$，$\frac n{n!}=\frac1{(n-1)!}$`,
            R`++改下标++：都变成 $\sum\frac1{k!}=\mathrm e$`
          ],
          refs: [
            { src: "武忠祥讲义 题型三 例1(3) p241", text: R`$\sum\frac{n^2+1}{n!}\left(\frac x2\right)^n=\sum_{n=2}^\infty\frac1{(n-2)!}\left(\frac x2\right)^n+\sum_{n=1}^\infty\frac1{(n-1)!}\left(\frac x2\right)^n+\mathrm e^{\frac x2}$` }
          ]
        },
        think: R`$\frac{n^2}{n!}=\frac n{(n-1)!}$，分子再写成 $(n-1)+1$。`,
        first: R`$\dfrac{n^2}{n!}=\dfrac n{(n-1)!}=\dfrac{(n-1)+1}{(n-1)!}$`,
        steps: [
          R`++拆开++：$\sum\limits_{n=1}^\infty\dfrac{n^2}{n!}=\sum\limits_{n=2}^\infty\dfrac1{(n-2)!}+\sum\limits_{n=1}^\infty\dfrac1{(n-1)!}$`,
          R`++改下标++：两个都等于 $\sum\limits_{k=0}^\infty\dfrac1{k!}=\mathrm e$`,
          R`**++下结论++** 和为 $2\mathrm e$（下册 答案 p343）`
        ],
        pitfall: R`!!$n=1$ 时 $\frac{n-1}{(n-1)!}=0$，下标要从 2 开始!!，否则出现 $(-1)!$；$\sum_{n=1}^\infty\frac{2^n}{n!}=\mathrm e^2-1$，!!别忘了减去 $n=0$ 项!!`,
        practice: "下册 总习题十二 第11题（p314）；武忠祥讲义 题型三 例1(3)(4) p241；武忠祥严选题 填空10、12（p89）"
      },
      {
        id: "t9", name: R`用展开式求 $f^{(n)}(0)$`, level: "拔高",
        signal: R`求 ==$f^{(n)}(0)$== 的一般表达式，$f$ 是多项式乘基本函数，或 $\frac{\sin x}x$ 这种`,
        example: { q: R`将 $f(x)=x^2\ln(1+x)$ 展开为 $x$ 的幂级数，并求 $f^{(n)}(0)$（$n>2$）。`, src: "武忠祥讲义 题型二 例3 p239" },
        idea: {
          key: R`间接展开后==找 $x^n$ 的系数 $a_n$==，由唯一性 ==$f^{(n)}(0)=n!\,a_n$==。`,
          how: [
            R`++间接展开++`,
            R`++改写成 $x^n$ 的形式++，读出 $a_n$`,
            R`++乘 $n!$++`
          ],
          refs: [
            { src: "武忠祥讲义 题型二 例3 p239", text: R`于是 $x^n(n>2)$ 项系数 $a_n=\frac{(-1)^{n-3}}{n-2}$，从而有 $\frac{f^{(n)}(0)}{n!}=\frac{(-1)^{n-1}}{n-2}$` }
          ]
        },
        think: R`$x^2\ln(1+x)=\sum\frac{(-1)^{k-1}}kx^{k+2}$，$x^n$ 对应 $k=n-2$。`,
        first: R`$f(x)=x^2\sum\limits_{k=1}^\infty\dfrac{(-1)^{k-1}x^k}k=\sum\limits_{k=1}^\infty\dfrac{(-1)^{k-1}x^{k+2}}k$`,
        steps: [
          R`++读系数++：令 $k+2=n$，$x^n$ 的系数 $a_n=\dfrac{(-1)^{n-3}}{n-2}=\dfrac{(-1)^{n-1}}{n-2}$（$n\geqslant3$）`,
          R`++乘 $n!$++：$f^{(n)}(0)=n!\,a_n$`,
          R`**++下结论++** $f^{(n)}(0)=\dfrac{(-1)^{n-1}n!}{n-2}$（$n>2$）（武忠祥讲义 p239）`
        ],
        pitfall: R`!!忘了乘 $n!$!!，把系数当成导数；!!下标换算错!!：$x^{k+2}$ 中 $k=n-2$，不是 $n+2$`,
        practice: "武忠祥讲义 题型二 例3、例4 p239；下册 p270 系数公式"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$\dfrac1{x^2+5x+6}=\sum(-1)^n\left(\dfrac1{2^{n+1}}-\dfrac1{3^{n+1}}\right)x^n$，$|x|<3$`, why: R`两个部分分式的展开区间分别是 $|x|<2$ 和 $|x|<3$，相加后的式子要两个都成立`, right: R`取交集 $|x|<2$（武忠祥严选题 解答2 答案 p93）`, test: R`$\ln(1-x-2x^2)$ 展开式的成立区间？`, ans: R`$=\ln(1+x)+\ln(1-2x)$，$(-1,1]\cap\left[-\frac12,\frac12\right)=\left[-\frac12,\frac12\right)$（武忠祥讲义 例1(6) p238）`, link: "题型 1、题型 3、知识点 6" },
      { id: "e2", wrong: R`$\arctan x=\sum\dfrac{(-1)^nx^{2n+1}}{2n+1}$ 由 $\dfrac1{1+x^2}=\sum(-1)^nx^{2n}$（$|x|<1$）积分得到，所以只在 $(-1,1)$ 成立`, why: R`逐项积分后半径不变，但端点要重新判：$x=\pm1$ 时级数是收敛的交错级数，且 $\arctan x$ 在端点连续`, right: R`成立区间 $[-1,1]$（下册 p274）；反过来要检查函数在端点是否有定义，如 $\arctan\frac{1-x}{1+x}$ 在 $x=-1$ 无定义`, test: R`$\ln(1+x)$ 由 $\frac1{1+x}$ 积分得到，区间是什么？`, ans: R`$(-1,1]$：$x=1$ 收敛，$x=-1$ 时 $\ln0$ 无意义、级数发散`, link: "知识点 4、知识点 6、题型 4" },
      { id: "e3", wrong: R`把 $\dfrac1x$ 展开成 $(x-3)$ 的幂级数：$\dfrac1x=\dfrac1{1-(1-x)}=\sum(1-x)^n$`, why: R`这是以 1 为中心的展开；要的是 $x-3$ 的幂，中心必须是 3`, right: R`$\frac1x=\frac1{3+(x-3)}=\frac13\cdot\frac1{1+\frac{x-3}3}=\sum\frac{(-1)^n(x-3)^n}{3^{n+1}}$，$0<x<6$（下册 习题12-4 第5题 答案 p340）`, test: R`$\dfrac1{1+x}$ 展开成 $(x-1)$ 的幂级数，区间是什么？`, ans: R`$\frac1{2+(x-1)}=\sum\frac{(-1)^n(x-1)^n}{2^{n+1}}$，$-1<x<3$`, link: "知识点 7、题型 2" },
      { id: "e4", wrong: R`$\dfrac1{3+x}=\sum\limits_{n=0}^\infty(-1)^n\dfrac{x^n}{3^n}$`, why: R`$\frac1{3+x}=\frac13\cdot\frac1{1+\frac x3}$，前面的 $\frac13$ 漏了`, right: R`$\frac1{3+x}=\sum\frac{(-1)^nx^n}{3^{n+1}}$，$|x|<3$；检验：$x=0$ 时两边都应为 $\frac13$`, test: R`$\dfrac1{2-x}$ 的展开式？`, ans: R`$\sum\frac{x^n}{2^{n+1}}$，$|x|<2$`, link: "题型 1、题型 7" },
      { id: "e5", wrong: R`$f$ 在 0 处任意阶可导，所以它的麦克劳林级数在收敛区间内等于 $f(x)$`, why: R`泰勒级数收敛到 $f$ 的充要条件是余项趋于 0，任意阶可导不够`, right: R`反例 $f(x)=\mathrm e^{-\frac1{x^2}}$（$x\neq0$），$f(0)=0$：$f^{(n)}(0)=0$，麦克劳林级数恒为 0，但 $x\neq0$ 时 $f(x)>0$（下册 定理 p271）`, test: R`用直接法展开时，第四步要验证什么？`, ans: R`$|x|<R$ 时余项 $R_n(x)\to0$（下册 p272）`, link: "知识点 2、知识点 3" },
      { id: "e6", wrong: R`$\mathrm e^{x^2}=\sum\dfrac{x^{2n}}{n!}$，所以 $f^{(10)}(0)=\dfrac1{5!}$`, why: R`$\frac1{5!}$ 是 $x^{10}$ 的系数 $a_{10}$，导数要乘 $10!$`, right: R`$f^{(10)}(0)=10!\cdot\frac1{5!}=30240$（下册 (4-2) p270）`, test: R`$\dfrac{\sin x}x$（补充 $f(0)=1$）的 $f^{(5)}(0)$ 是多少？`, ans: R`0：展开式只有偶次项（武忠祥讲义 例4 p239）`, link: "知识点 8、题型 9" }
    ]
  });
})();
