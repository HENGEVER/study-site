/*
类型: 题型
标题: 高等数学 第12章 第1节 常数项级数的概念和性质 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-17
更新日期: 2026-12-17
状态: 完成

下册 = 同济第八版下册（转换稿在 Drive 学习仓库/知识库/高等数学/教材-同济第8版下/，页码标记在每页开头，标记后面的内容属于该页）。
12.1 在下册 p241–248：引入 p241，级数和部分和 p242，收敛定义、余项 p242，级数与数列互化 p242–243，例1 等比级数、例2、例3 题目 p243，
例3 解、性质1、性质2 p244，性质3、性质4 p245，注意（加括号）、推论、性质5、调和级数 p246，*柯西审敛原理、例4、习题12-1 第1题 p247，习题 第2–5题 p248；答案 p338。
武忠祥讲义 = 武忠祥高等数学辅导讲义（强化）第7章第一节（转换稿页码标记在每页末尾，标记前面的内容属于该页）：级数概念与性质 p219–220。
武忠祥严选题 = 武忠祥基础篇高等数学基础严选题 第10章（选择5、9 p84–85，填空11 p89，答案 p93）。
江南期末 = Drive「高数下-无穷级数题摘录」里的往年下册卷（级数部分）。
恆期末只用武忠祥，张宇的书不列页码。柯西审敛原理（*）不考，本页不收。
计算都用 mpmath、sympy 验算过（/home/user/verify/c12.py）。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "12.1",
    chapter: 12,
    title: "常数项级数的概念和性质",
    pages: "下册 p241–248",
    sources: [
      "教材（同济第八版下册）第十二章第一节 p241–248，习题12-1 答案 p338",
      "武忠祥讲义 第7章第一节 级数的概念与性质 p219–220",
      "武忠祥严选题 第10章 选择5、9（p84–85），填空11（p89），答案 p93"
    ],
    updated: "2026-12-17",

    framework: {
      main: R`级数 $\sum u_n$ 的意思由==部分和数列 $\{s_n\}$== 决定：==$s_n$ 有极限就收敛，极限就是和==，没有极限就发散。所以判断级数，本质上是判断一个数列的极限。两个标尺先记住：==等比级数 $|q|<1$ 收敛==、==调和级数 $\sum\frac1n$ 发散==。性质里最常用的是两条底线：==收敛必有 $u_n\to0$==（反过来不成立），以及==收敛 ± 发散 = 发散==。`,
      nodes: [
        { id: "SN", go: "p1", col: 1, row: 0, kind: "map", label: "部分和 $s_n$", sub: "收敛 ⇔ $s_n$ 有极限" },
        { id: "GEO", go: "p2", col: 0, row: 0, kind: "prop", label: "等比级数", sub: R`$|q|<1$ 收敛，和 $\frac{a}{1-q}$` },
        { id: "TEL", go: "p3", col: 2, row: 0, kind: "build", label: "裂项相消", sub: R`$s_n$ 能写出来` },
        { id: "LIN", go: "p4", col: 0, row: 1, kind: "prop", label: "线性性质", sub: "收敛 ± 发散 = 发散" },
        { id: "FIN", go: "p5", col: 1, row: 1, kind: "prop", label: "改有限项", sub: "敛散性不变" },
        { id: "BRA", go: "p6", col: 2, row: 1, kind: "prop", label: "加括号", sub: "收敛 ⇒ 加括号仍收敛" },
        { id: "NEC", go: "p7", col: 0, row: 2, kind: "func", label: "必要条件", sub: R`收敛 ⇒ $u_n\to0$` },
        { id: "HAR", go: "p8", col: 1, row: 2, kind: "prop", label: "调和级数", sub: R`$u_n\to0$ 也发散` }
      ],
      edges: [
        { from: "SN", to: "GEO", label: "求出 $s_n$" },
        { from: "SN", to: "TEL", label: "求出 $s_n$" },
        { from: "SN", to: "LIN", label: "对 $s_n$ 取极限" },
        { from: "SN", to: "FIN", label: "$s_n$ 差常数" },
        { from: "SN", to: "BRA", label: "子数列" },
        { from: "SN", to: "NEC", label: "$u_n=s_n-s_{n-1}$" },
        { from: "NEC", to: "HAR", label: "反例" }
      ],
      keys: [
        { q: R`级数收敛、发散、和、余项怎样定义？`, a: R`部分和 $s_n=u_1+\cdots+u_n$；==$\lim_{n\to\infty}s_n=s$ 存在则收敛，$s$ 叫和；不存在则发散==；余项 $r_n=s-s_n$（下册 p242）。` },
        { q: R`等比级数 $\sum_{n=0}^\infty aq^n$（$a\neq0$）何时收敛？和是多少？`, a: R`==$|q|<1$ 收敛，和 $\dfrac{a}{1-q}$（首项除以 1 减公比）==；$|q|\geqslant1$ 发散（下册 例1 p243）。` },
        { q: R`两个级数相加，敛散性怎样？`, a: R`==收敛 + 收敛 = 收敛==（和相加）；==收敛 + 发散 = 发散==；发散 + 发散不一定（下册 性质2 p244；武忠祥讲义 p220）。` },
        { q: R`$u_n\to0$ 和级数收敛是什么关系？`, a: R`==收敛 ⇒ $u_n\to0$==，所以 ==$u_n\not\to0$ 直接判发散==；但 $u_n\to0$ 推不出收敛，反例调和级数 $\sum\frac1n$（下册 性质5、调和级数 p246）。` },
        { q: R`加括号对敛散性有什么影响？`, a: R`==收敛级数加括号仍收敛，和不变==；加括号后收敛，原级数不一定收敛（如 $1-1+1-1+\cdots$）；==加括号后发散，原级数一定发散==（下册 性质4 p245–246）。` }
      ]
    },

    points: [
      {
        group: "一、级数及其收敛",
        items: [
          {
            id: "p1", kind: "定义", name: "级数、部分和、收敛与发散", page: "下册 定义 p242",
            body: R`数列 $\{u_n\}$ 构成的式子 $u_1+u_2+\cdots+u_n+\cdots$ 叫==（常数项）无穷级数==，记 $\sum\limits_{n=1}^\infty u_n$，$u_n$ 叫一般项。==部分和== $s_n=\sum\limits_{i=1}^nu_i$。若 ==$\lim\limits_{n\to\infty}s_n=s$ 存在，称级数收敛，$s$ 为级数的和==；若 $\{s_n\}$ 没有极限，称级数发散。收敛时 $r_n=s-s_n=u_{n+1}+u_{n+2}+\cdots$ 叫==余项==，用 $s_n$ 近似 $s$ 的误差是 $|r_n|$。`,
            notes: [
              R`级数和数列可以互化：给定 $\{s_n\}$，令 $u_1=s_1$、$u_n=s_n-s_{n-1}$，就得到以它为部分和的级数，==级数与 $\{s_n\}$ 同敛散==（下册 p242–243）`,
              R`于是 ==$\sum(a_{n+1}-a_n)$ 收敛 ⇔ $\{a_n\}$ 收敛==，因为部分和就是 $a_{n+1}-a_1$（武忠祥讲义 p229 题型四 例1 用到）`,
              R`"发散"包括 $s_n\to\infty$ 和 $s_n$ 振荡两种：$1-1+1-1+\cdots$ 的 $s_n$ 在 1 和 0 之间跳，也是发散`
            ],
            quiz: R`$\sum_{n=1}^\infty(\sqrt{n+1}-\sqrt n)$ 的部分和 $s_n$ 是多少？级数收敛吗？`
          },
          {
            id: "p2", kind: "结论", name: "等比级数（几何级数）", page: "下册 例1 p243",
            body: R`$$\sum_{n=0}^\infty aq^n=a+aq+aq^2+\cdots\ (a\neq0)\ \begin{cases}=\dfrac{a}{1-q},&|q|<1\text{ 收敛},\\[2mm]\text{发散},&|q|\geqslant1.\end{cases}$$`,
            notes: [
              R`证：$q\neq1$ 时 $s_n=\dfrac{a(1-q^n)}{1-q}$，看 $q^n$ 的极限；$q=1$ 时 $s_n=na\to\infty$；$q=-1$ 时 $s_n$ 在 $a$、0 之间跳（下册 p243）`,
              R`==和 = 首项 ÷ (1 − 公比)==，首项是级数的第一项，不一定是 $a$：$\sum_{n=1}^\infty\frac1{2^n}=\frac{1/2}{1-1/2}=1$`,
              R`它是比较判别法、比值法、根值法背后的标尺（12.2），也是幂级数 $\frac1{1-x}=\sum x^n$ 的来源（12.3）`
            ],
            quiz: R`$\sum_{n=2}^\infty\left(-\dfrac13\right)^n$ 收敛吗？和是多少？`
          },
          {
            id: "p3", kind: "方法", name: "裂项相消求部分和", page: "下册 例3 p243–244",
            body: R`一般项能写成 ==$u_n=b_n-b_{n+1}$== 时，$s_n=b_1-b_{n+1}$，于是==级数收敛 ⇔ $\lim b_n$ 存在==，和为 $b_1-\lim\limits_{n\to\infty}b_n$。典型：$\dfrac1{n(n+1)}=\dfrac1n-\dfrac1{n+1}$，$\sum\limits_{n=1}^\infty\dfrac1{n(n+1)}=1$。`,
            notes: [
              R`有理式先==部分分式==：$\dfrac1{(2n-1)(2n+1)}=\dfrac12\left(\dfrac1{2n-1}-\dfrac1{2n+1}\right)$，和为 $\frac12$（下册 习题12-1 第2(2)题）`,
              R`根式、对数也能裂项：$\sqrt{n+1}-\sqrt n$ 的 $s_n=\sqrt{n+1}-1\to\infty$；$\ln\left(1+\frac1n\right)=\ln(n+1)-\ln n$ 的 $s_n=\ln(n+1)\to\infty$，都发散（下册 习题12-1 第2(1)(4)题）`,
              R`!!$b_n$ 和 $b_{n+1}$ 间隔不是 1 时!!（如 $\frac1n-\frac1{n+2}$），会剩下开头两项和结尾两项`
            ],
            quiz: R`$\sum_{n=1}^\infty\dfrac1{n(n+2)}$ 等于多少？`
          }
        ]
      },
      {
        group: "二、收敛级数的基本性质",
        items: [
          {
            id: "p4", kind: "性质", name: "线性性质（性质1、2）", page: "下册 性质1、2 p244–245；武忠祥讲义 p219–220",
            body: R`$\sum u_n=s$ 收敛 ⇒ $\sum ku_n=ks$；==$k\neq0$ 时每项乘 $k$ 不改变敛散性==。$\sum u_n=s$、$\sum v_n=\sigma$ 都收敛 ⇒ $\sum(u_n\pm v_n)=s\pm\sigma$，即==两个收敛级数可以逐项相加减==。`,
            notes: [
              R`推论：==$\sum u_n$ 收敛、$\sum v_n$ 发散 ⇒ $\sum(u_n\pm v_n)$ 必发散==（否则 $v_n=(u_n+v_n)-u_n$ 两个收敛相减会收敛）（武忠祥讲义 p220 注①）`,
              R`!!两个都发散，和不一定发散!!：$\sum\frac1n$ 与 $\sum\left(-\frac1n\right)$ 都发散，相加得 $\sum0=0$（武忠祥讲义 p220 注②）`,
              R`反过来，$\sum(u_n+v_n)$ 收敛!!不能拆成两个级数!!，除非事先知道其中一个收敛`
            ],
            quiz: R`$\sum\left(\dfrac1{2^n}+\dfrac1n\right)$ 收敛吗？为什么不用算？`
          },
          {
            id: "p5", kind: "性质", name: "去掉、加上或改变有限项（性质3）", page: "下册 性质3 p245",
            body: R`在级数中==去掉、加上或改变有限项，不改变敛散性==（收敛时和可能改变）。证：去掉前 $k$ 项后部分和 $\sigma_n=s_{k+n}-s_k$，$s_k$ 是常数。`,
            notes: [
              R`所以判敛时==只看"$n$ 充分大以后"==：比较判别法只要 $n\geqslant N$ 时不等式成立就行（12.2 推论）`,
              R`$\sum_{n=1}^\infty u_n$ 和 $\sum_{n=100}^\infty u_n$ 同敛散，但和差 $u_1+\cdots+u_{99}$`
            ],
            quiz: R`把调和级数的前 100 项去掉，剩下的级数收敛吗？`
          },
          {
            id: "p6", kind: "性质", name: "加括号（性质4）", page: "下册 性质4 p245，注意、推论 p245–246",
            body: R`==收敛级数任意加括号后仍收敛，且和不变==（加括号后的部分和是原部分和的子数列）。推论：==加括号后发散，则原级数发散==。但==加括号后收敛，原级数不一定收敛==：$(1-1)+(1-1)+\cdots=0$，而 $1-1+1-1+\cdots$ 发散。`,
            notes: [
              R`去括号要条件：若 ==$u_n\to0$ 且成对加括号 $\sum(u_{2k-1}+u_{2k})$ 收敛==，则原级数收敛（因为 $s_{2k+1}=s_{2k}+u_{2k+1}$，奇偶子列极限相同）（下册 习题12-1 第3题）`,
              R`正项级数加括号不影响敛散性：部分和单调，子列有界 ⇔ 整个有界`
            ],
            quiz: R`$\sum(u_{2n-1}+u_{2n})$ 收敛，能推出 $\sum u_n$ 收敛吗？还要补什么条件？`
          },
          {
            id: "p7", kind: "定理", name: "级数收敛的必要条件（性质5）", page: "下册 性质5 p246",
            body: R`==$\sum u_n$ 收敛 ⇒ $\lim\limits_{n\to\infty}u_n=0$==。证：$u_n=s_n-s_{n-1}\to s-s=0$。逆否：==$u_n\not\to0$ ⇒ 级数发散==，这是判发散最快的一步。`,
            notes: [
              R`例：$\sum(-1)^{n-1}\dfrac{n}{n+1}$ 的一般项不趋于 0，发散（下册 p246）`,
              R`$\sum\dfrac1{\sqrt[n]3}$：$\sqrt[n]3\to1$，一般项 $\to1\neq0$，发散（下册 习题12-1 第4(3)题）`,
              R`!!必要不充分!!：$u_n\to0$ 只说明"可能收敛"，还要用别的方法判（下册 总习题十二 第1(1)题）`
            ],
            quiz: R`$\sum\left(1-\dfrac1n\right)^n$ 收敛吗？一步说明理由。`
          },
          {
            id: "p8", kind: "结论", name: "调和级数发散", page: "下册 p246",
            body: R`==调和级数 $\sum\limits_{n=1}^\infty\dfrac1n$ 发散==，虽然一般项 $\frac1n\to0$。证（反证）：若收敛于 $s$，则 $s_{2n}-s_n\to0$；但 ==$s_{2n}-s_n=\frac1{n+1}+\cdots+\frac1{2n}>n\cdot\frac1{2n}=\frac12$==，矛盾。`,
            notes: [
              R`它是 $p$ 级数 $p=1$ 的情形，是"收敛与发散的分界线"：$\sum\frac1{n^p}$ 当 $p>1$ 收敛（12.2）`,
              R`$\sum\frac1{3n}=\frac13\sum\frac1n$ 也发散（性质1）；$\sum\frac1{2n-1}$ 发散（12.2 比较）`
            ],
            quiz: R`证明调和级数发散时，$s_{2n}-s_n$ 是怎样放缩的？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "用定义判敛并求和：裂项相消", level: "期末",
        signal: R`一般项是==分母为两个一次因式之积==的分式，或是 $\sqrt{n+1}-\sqrt n$、$\ln\frac{n+1}n$ 这种==相邻项之差==；题目说"按定义判定"或"求和"`,
        example: { q: R`按定义判定 $\dfrac1{1\times3}+\dfrac1{3\times5}+\cdots+\dfrac1{(2n-1)(2n+1)}+\cdots$ 的收敛性，收敛时求和。`, src: "下册 习题12-1 第2(2)题 p248（答案 p338）" },
        idea: {
          key: R`==把 $u_n$ 拆成 $b_n-b_{n+1}$==，部分和只剩头尾 $s_n=b_1-b_{n+1}$，再看 $n\to\infty$ 的极限。`,
          how: [
            R`++拆项++：部分分式、分子有理化、对数相减`,
            R`++写部分和++：前后抵消，只剩头尾`,
            R`++求极限++：存在则收敛，极限就是和；不存在则发散`
          ],
          refs: [
            { src: "下册 例3 p244", text: R`$s_n=\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\cdots+\left(\frac1n-\frac1{n+1}\right)=1-\frac1{n+1}$` }
          ]
        },
        think: R`分母 $2n-1$、$2n+1$ 相差 2，部分分式 $\frac1{(2n-1)(2n+1)}=\frac12\left(\frac1{2n-1}-\frac1{2n+1}\right)$，相邻两项正好抵消。`,
        first: R`裂项：$u_n=\dfrac12\left(\dfrac1{2n-1}-\dfrac1{2n+1}\right)$`,
        steps: [
          R`++写部分和++：$s_n=\dfrac12\left[\left(1-\dfrac13\right)+\left(\dfrac13-\dfrac15\right)+\cdots+\left(\dfrac1{2n-1}-\dfrac1{2n+1}\right)\right]=\dfrac12\left(1-\dfrac1{2n+1}\right)$`,
          R`++求极限++：$\lim\limits_{n\to\infty}s_n=\dfrac12$`,
          R`**++下结论++** 级数收敛，和为 $\dfrac12$（下册 答案 p338）`
        ],
        pitfall: R`!!忘了提出系数 $\frac12$!!；或者裂项后!!把两个发散级数 $\sum\frac1{2n-1}-\sum\frac1{2n+1}$ 分开写!!（$\infty-\infty$），要在部分和里抵消`,
        practice: "下册 例3（p243–244），习题12-1 第2(1)(2)(4)题（p248）；武忠祥讲义 p219 级数概念"
      },
      {
        id: "t2", name: "等比级数及其线性组合", level: "期末",
        signal: R`一般项是 ==$aq^n$== 或几个等比项的和差，如 $\frac1{2^n}+\frac1{3^n}$、$(-1)^n\frac{8^n}{9^n}$`,
        example: { q: R`判定 $\left(\dfrac12+\dfrac13\right)+\left(\dfrac1{2^2}+\dfrac1{3^2}\right)+\cdots+\left(\dfrac1{2^n}+\dfrac1{3^n}\right)+\cdots$ 的收敛性，收敛时求和。`, src: "下册 习题12-1 第4(5)题 p248（答案 p338）" },
        idea: {
          key: R`认出公比，==$|q|<1$ 收敛、$|q|\geqslant1$ 发散==；几项相加时==两个都收敛才能拆开==，和用"首项 ÷ (1 − 公比)"。`,
          how: [
            R`++找公比++：写成 $aq^n$ 的形式`,
            R`++判敛++：每个等比级数看 $|q|$`,
            R`++拆开求和++：都收敛时用性质2 逐项相加`
          ],
          refs: [
            { src: "下册 例1 p243", text: R`如果等比级数的公比的绝对值 $|q|<1$，那么级数收敛；如果 $|q|\geqslant1$，那么级数发散` }
          ]
        },
        think: R`两个等比级数，公比 $\frac12$、$\frac13$ 都小于 1，各自收敛，所以和收敛，可以拆开。`,
        first: R`$\sum\limits_{n=1}^\infty\dfrac1{2^n}$、$\sum\limits_{n=1}^\infty\dfrac1{3^n}$ 公比 $\dfrac12$、$\dfrac13$，都收敛`,
        steps: [
          R`++分别求和++：$\sum\limits_{n=1}^\infty\dfrac1{2^n}=\dfrac{\frac12}{1-\frac12}=1$，$\sum\limits_{n=1}^\infty\dfrac1{3^n}=\dfrac{\frac13}{1-\frac13}=\dfrac12$`,
          R`++逐项相加++（性质2）：原级数 $=1+\dfrac12$`,
          R`**++下结论++** 收敛，和为 $\dfrac32$`
        ],
        pitfall: R`!!首项取错!!：$\sum_{n=1}^\infty\frac1{2^n}$ 的首项是 $\frac12$ 不是 1；$\sum\frac{3^n}{2^n}$ 公比 $\frac32>1$ 发散，不能套公式得 $-3$`,
        practice: "下册 例1（p243），习题12-1 第4(1)(4)(5)题（p248）"
      },
      {
        id: "t3", name: "一般项不趋于零，直接判发散", level: "期末",
        signal: R`一般项像 $\frac{n}{n+1}$、$\sqrt[n]a$、$\left(1+\frac1n\right)^n$、$\left(\frac{n}{n+1}\right)^n$，==极限一眼看出不是 0==`,
        example: { q: R`判定 $\dfrac13+\dfrac1{\sqrt3}+\dfrac1{\sqrt[3]3}+\cdots+\dfrac1{\sqrt[n]3}+\cdots$ 的收敛性。`, src: "下册 习题12-1 第4(3)题 p248（答案 p338）" },
        idea: {
          key: R`判敛第一步先看 ==$\lim u_n$==：不是 0（或不存在）就发散，不用再往下判。`,
          how: [
            R`++求 $\lim u_n$++：常用 $\sqrt[n]a\to1$、$\sqrt[n]n\to1$、$\left(1+\frac1n\right)^n\to\mathrm e$`,
            R`++下结论++：$\neq0$ 或不存在 ⇒ 发散；$=0$ 则换别的方法`
          ],
          refs: [
            { src: "下册 性质5 p246", text: R`如果级数的一般项不趋于零，那么该级数必定发散` }
          ]
        },
        think: R`$\frac1{\sqrt[n]3}=3^{-\frac1n}$，指数 $-\frac1n\to0$，一般项趋于 1。`,
        first: R`$u_n=3^{-\frac1n}$，$\lim\limits_{n\to\infty}u_n=3^0=1$`,
        steps: [
          R`++对照必要条件++：$\lim u_n=1\neq0$`,
          R`**++下结论++** 级数发散（下册 性质5 p246；答案 p338）`
        ],
        pitfall: R`!!反过来用!!：看到 $u_n\to0$ 就说收敛（调和级数是反例）；!!$\left(\frac n{n+1}\right)^n$ 的极限误算成 1!!，实际是 $\frac1{\mathrm e}$，也不为 0`,
        practice: "下册 p246 例子，习题12-1 第4(3)题（p248）；武忠祥讲义 p222 题型一 例1(1) $a=1$ 的情形"
      },
      {
        id: "t4", name: "由性质判断和、差的敛散性（选择题）", level: "期末",
        signal: R`选择题给出"$\sum a_n$ 收敛、$\sum b_n$ 发散"之类的抽象条件，问 $\sum(a_n\pm b_n)$、$\sum a_nb_n$、$\sum a_n^2$ 的敛散性`,
        example: { q: R`设 $\sum a_n$ 收敛，$\sum b_n$ 发散，则（　）。(A) $\sum a_nb_n$ 必发散　(B) $\sum a_n^2$ 必收敛　(C) $\sum b_n^2$ 必发散　(D) $\sum(a_n+|b_n|)$ 必发散`, src: "武忠祥严选题 第10章 选择5 p84（答案 p93）" },
        idea: {
          key: R`能用==线性性质"收敛 ± 发散 = 发散"==直接推的选项是对的；乘积、平方这类==性质里没有的运算，找反例排除==。`,
          how: [
            R`++先找能直接用性质的选项++：收敛 ± 发散 ⇒ 发散；发散 + 发散 不定`,
            R`++其余选项举反例++：常用 $\frac{(-1)^n}{\sqrt n}$（收敛，平方后发散）、$\frac1n$、$\frac1{n^2}$`
          ],
          refs: [
            { src: "武忠祥讲义 p220 注", text: R`若 $\sum u_n$ 收敛，$\sum v_n$ 发散，则 $\sum(u_n\pm v_n)$ 必发散；若 $\sum u_n$ 和 $\sum v_n$ 都发散，则 $\sum(u_n\pm v_n)$ 敛散性不定` }
          ]
        },
        think: R`(D) 里的 $\sum|b_n|$：若它收敛，$\sum b_n$ 就绝对收敛从而收敛（12.2），与条件矛盾，所以它发散，(D) 正是"收敛 + 发散"。`,
        first: R`$\sum b_n$ 发散 ⇒ $\sum|b_n|$ 发散（否则 $\sum b_n$ 绝对收敛，从而收敛）`,
        steps: [
          R`++看 (D)++：$\sum a_n$ 收敛 + $\sum|b_n|$ 发散 ⇒ $\sum(a_n+|b_n|)$ 发散（性质2 推论），(D) 对`,
          R`++反例排除++：$a_n=\frac{(-1)^n}{\sqrt n}$ 收敛但 $\sum a_n^2=\sum\frac1n$ 发散，(B) 错；$a_n=\frac1{n^2}$、$b_n=1$ 时 $\sum a_nb_n$ 收敛，(A) 错；$b_n=\frac1n$ 时 $\sum b_n^2$ 收敛，(C) 错`,
          R`**++下结论++** 选 (D)（武忠祥严选题 答案 p93）`
        ],
        pitfall: R`!!把"收敛级数平方后收敛"当成性质!!：只对正项（或绝对收敛）级数成立；!!"发散 + 发散 = 发散"!!也不是性质`,
        practice: "武忠祥严选题 第10章 选择5、9（p84–85）；武忠祥讲义 p220 注①②；下册 总习题十二 第1题（p313）"
      },
      {
        id: "t5", name: "加括号与去括号", level: "期末",
        signal: R`题目给出 ==$\sum(u_{2n-1}+u_{2n})$ 收敛==之类"成组"的条件，问原级数；或级数本身三项、两项一组`,
        example: { q: R`设 $\sum u_n$ 满足：(1) $\lim\limits_{n\to\infty}u_n=0$；(2) $\sum\limits_{k=1}^\infty(u_{2k-1}+u_{2k})$ 收敛。证明 $\sum u_n$ 收敛。`, src: "下册 习题12-1 第3题 p248" },
        idea: {
          key: R`加括号后的部分和是原部分和的==子数列==：要推原级数收敛，就要证明==奇、偶两个子列极限相同==。`,
          how: [
            R`++用条件(2)++：$s_{2k}=\sum_{i=1}^k(u_{2i-1}+u_{2i})\to\sigma$`,
            R`++用条件(1)++：$s_{2k+1}=s_{2k}+u_{2k+1}\to\sigma+0$`,
            R`++奇偶子列极限相同++ ⇒ $s_n\to\sigma$`
          ],
          refs: [
            { src: "下册 p245–246", text: R`如果加括号后所成的级数收敛，那么不能断定去括号后原来的级数也收敛` }
          ]
        },
        think: R`缺的是奇数项部分和，它比偶数项部分和多一项 $u_{2k+1}$，而这一项趋于 0。`,
        first: R`记 $s_n=\sum_{i=1}^nu_i$，则 $s_{2k}=\sum\limits_{i=1}^k(u_{2i-1}+u_{2i})$`,
        steps: [
          R`++偶子列++：由 (2)，$\lim\limits_{k\to\infty}s_{2k}=\sigma$ 存在`,
          R`++奇子列++：$s_{2k+1}=s_{2k}+u_{2k+1}$，由 (1)，$\lim\limits_{k\to\infty}s_{2k+1}=\sigma+0=\sigma$`,
          R`++合并++：奇偶子列都收敛于 $\sigma$，所以 $\lim\limits_{n\to\infty}s_n=\sigma$`,
          R`**++下结论++** $\sum u_n$ 收敛，和为 $\sigma$`
        ],
        pitfall: R`!!只用条件 (2) 就下结论!!：$(1-1)+(1-1)+\cdots$ 收敛，但 $1-1+1-\cdots$ 发散，缺的正是 $u_n\to0$`,
        practice: "下册 习题12-1 第3题（p248）、性质4 注意（p245–246）；武忠祥讲义 p227–228 题型三 例6 选项 (C)"
      },
      {
        id: "t6", name: R`$\sum(a_{n+1}-a_n)$ 型：部分和就是数列`, level: "期末",
        signal: R`一般项是==同一个数列的相邻两项之差== $a_{n+1}-a_n$，题目给出 $\lim a_n$ 或数列的递推`,
        example: { q: R`设 $a_1=1$，$\lim\limits_{n\to\infty}a_n=2028$，则级数 $\sum\limits_{n=1}^\infty(a_{n+1}-a_n)$ 的和为 ______。`, src: "武忠祥严选题 第10章 填空11 p89（答案 p93）" },
        idea: {
          key: R`部分和 ==$s_n=a_{n+1}-a_1$==，所以级数收敛 ⇔ $\{a_n\}$ 收敛，和为 $\lim a_n-a_1$。`,
          how: [
            R`++写部分和++：逐项抵消得 $a_{n+1}-a_1$`,
            R`++取极限++：$\lim a_{n+1}=\lim a_n$`
          ],
          refs: [
            { src: "武忠祥讲义 p229 题型四 例1", text: R`$S_n=(a_2-a_1)+(a_3-a_2)+\cdots+(a_{n+1}-a_n)=a_{n+1}-a_1$ 有极限，从而数列 $\{a_n\}$ 收敛` }
          ]
        },
        think: R`相邻差的和就是"终点减起点"。`,
        first: R`$s_n=(a_2-a_1)+(a_3-a_2)+\cdots+(a_{n+1}-a_n)=a_{n+1}-a_1$`,
        steps: [
          R`++取极限++：$\lim\limits_{n\to\infty}s_n=2028-1$`,
          R`**++下结论++** 和为 $2027$（武忠祥严选题 答案 p93）`
        ],
        pitfall: R`!!把和写成 $\lim a_n$!!，忘了减去起点 $a_1$；下标从 $n=2$ 开始时起点是 $a_2$`,
        practice: "武忠祥严选题 第10章 填空11（p89）；武忠祥讲义 p229 题型四 例1、p230 例4(2)；下册 p242–243 级数与数列互化"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$\lim\limits_{n\to\infty}\ln\left(1+\dfrac1n\right)=0$，所以 $\sum\ln\left(1+\dfrac1n\right)$ 收敛`, why: R`$u_n\to0$ 只是收敛的必要条件；这个级数的部分和 $s_n=\ln(n+1)\to+\infty$`, right: R`$u_n\to0$ 时还要另判：裂项求 $s_n$，或用 12.2 的比较法（$\ln\left(1+\frac1n\right)\sim\frac1n$），结论是发散（下册 习题12-1 第2(4)题）`, test: R`$\sum\dfrac1{\sqrt n}$ 的一般项趋于 0，它收敛吗？`, ans: R`发散（$p=\frac12\leqslant1$；也可由 $\frac1{\sqrt n}\geqslant\frac1n$ 比较）`, link: "知识点 7、知识点 8、题型 3" },
      { id: "e2", wrong: R`$(1-1)+(1-1)+\cdots=0$ 收敛，所以 $1-1+1-1+\cdots$ 也收敛于 0`, why: R`性质4 只保证"收敛 ⇒ 加括号后收敛"，反方向不成立；原级数的 $s_n$ 在 1 和 0 之间跳`, right: R`去括号要额外条件：一般项趋于 0 且成对加括号收敛（下册 p245–246，习题12-1 第3题）`, test: R`$\sum\limits_{n=1}^\infty(-1)^{n-1}$ 加括号成 $1+(-1+1)+(-1+1)+\cdots$ 后和是多少？原级数呢？`, ans: R`加括号后是 1；原级数发散`, link: "知识点 6、题型 5" },
      { id: "e3", wrong: R`$\sum a_n$、$\sum b_n$ 都发散，所以 $\sum(a_n+b_n)$ 发散`, why: R`线性性质只说"收敛 ± 收敛 = 收敛""收敛 ± 发散 = 发散"，两个发散的和不确定`, right: R`举 $a_n=\frac1n$、$b_n=-\frac1n$：和为 0 收敛；$a_n=b_n=\frac1n$：和发散（武忠祥讲义 p220 注②）`, test: R`$\sum a_n$、$\sum b_n$ 都发散，下列哪个一定发散？(A) $\sum(a_n+b_n)$　(B) $\sum a_nb_n$　(C) $\sum(|a_n|+|b_n|)$　(D) $\sum(a_n^2+b_n^2)$`, ans: R`(C)：$\sum|a_n|$ 发散（否则 $\sum a_n$ 绝对收敛），正项级数 $\sum(|a_n|+|b_n|)\geqslant\sum|a_n|$ 发散（武忠祥严选题 选择9，答案 p93）`, link: "知识点 4、题型 4" },
      { id: "e4", wrong: R`$\sum\limits_{n=1}^\infty\dfrac1{2^n}=\dfrac1{1-\frac12}=2$`, why: R`公式 $\frac{a}{1-q}$ 中的 $a$ 是级数的第一项；$n$ 从 1 开始时第一项是 $\frac12$`, right: R`和 = 首项 ÷ (1 − 公比) $=\dfrac{1/2}{1-1/2}=1$（下册 例1 p243）`, test: R`$\sum\limits_{n=2}^\infty\left(-\dfrac13\right)^n=$？`, ans: R`首项 $\frac19$，公比 $-\frac13$，和 $\dfrac{1/9}{1+1/3}=\dfrac1{12}$`, link: "知识点 2、题型 2" }
    ]
  });
})();
