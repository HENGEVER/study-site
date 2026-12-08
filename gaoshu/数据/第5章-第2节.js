/*
类型: 题型
标题: 高等数学 第5章 第2节 微积分基本公式 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-07
更新日期: 2026-12-07
状态: 完成

页码一律是印刷页，转换稿页码标记在每页末尾（标记前面的内容属于该页）。
教材 = 同济第八版上册（5.2 在 p233–241：积分上限的函数 p233–234，定理1 p234–235，定理2、定理3 p235，牛顿-莱布尼茨公式和例1–3 p236，
例4–6 p237，例7–8 p238–239，习题5-2 p239–241）；变限积分的奇偶性在 习题5-3 第6题 p250。
武忠祥讲义 = 武忠祥高等数学辅导讲义（强化）第3章第二节（牛顿-莱布尼茨公式 p117，变上限积分与求导三类型、例 p118，
题型三 变上限积分函数及其应用：连续性、可导性 p126–127，奇偶性和例1–例4 p127–128，例5–例6 p128–129，例7 p130，例9–例11 p132；
题型二 例10 p125）；
武忠祥严选题 = 武忠祥基础篇高等数学基础严选题 第5章（题目 p37–45，答案 p46，只有答案没有过程）；
吉米 = 吉米多维奇习题精选精解 第5章 §2【473】–【494】、§1【461】–【468】（转换稿页码识别不清，只写题号，以纸质书为准）。
恆期末只用武忠祥，张宇的书不列页码。本节没有考研增量（考研内容放章末）。
计算都用 sympy 验算过（/home/user/verify/5.2.py）。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "5.2",
    chapter: 5,
    title: "微积分基本公式",
    pages: "教材 p233–241",
    sources: [
      "教材 第五章第二节 p233–241；习题5-3 第6题 p250（变限积分的奇偶性）",
      "武忠祥讲义 第3章第二节 牛顿-莱布尼茨公式 p117；变上限积分求导三类型 p118；题型二 例10 p125；题型三 变上限积分函数及其应用 p126–132",
      "武忠祥严选题 第5章 选择2、3、8、9，填空6、8，解答4、6、7、10（p37–45，答案 p46）",
      "吉米 第5章 §2【473】–【494】；§1【461】–【468】"
    ],
    updated: "2026-12-07",

    framework: {
      main: R`连续函数 $f$ 的==积分上限函数== $\Phi(x)=\int_a^xf(t)\,\mathrm dt$ 可导且 ==$\Phi'(x)=f(x)$==，所以它就是 $f$ 的一个原函数（==连续函数必有原函数==）；由此得到==牛顿-莱布尼茨公式== $\int_a^bf(x)\,\mathrm dx=F(b)-F(a)$，把定积分的计算化成求原函数。变限积分本身是一个新函数，可以求导、求极限、讨论单调极值和连续可导性。`,
      nodes: [
        { id: "PHI", go: "p1", col: 0, row: 1, kind: "map", label: "积分上限函数", sub: R`$\Phi(x)=\int_a^xf(t)\,\mathrm dt$` },
        { id: "D", go: "p2", col: 1, row: 1, kind: "func", label: "求导定理", sub: R`$\Phi'(x)=f(x)$` },
        { id: "CHAIN", go: "p3", col: 1, row: 0, kind: "build", label: "上下限是函数", sub: R`$f(\psi)\psi'-f(\varphi)\varphi'$` },
        { id: "INX", go: "p4", col: 0, row: 0, kind: "build", label: "被积函数含 x", sub: "先拆出或换元" },
        { id: "EXIST", go: "p5", col: 2, row: 1, kind: "prop", label: "原函数存在定理", sub: "连续必有原函数" },
        { id: "NL", go: "p6", col: 2, row: 2, kind: "func", label: "牛顿-莱布尼茨公式", sub: R`$F(b)-F(a)$` },
        { id: "PROP", go: "p7", col: 0, row: 2, kind: "prop", label: "变限积分的性态", sub: "连续、可导、奇偶" },
        { id: "USE", go: "t3", col: 1, row: 2, kind: "build", label: "求极限、单调、极值", sub: "当成普通函数" }
      ],
      edges: [
        { from: "PHI", to: "D", label: "f 连续时" },
        { from: "CHAIN", to: "D", label: "复合求导" },
        { from: "INX", to: "CHAIN", label: "化成标准形" },
        { from: "D", to: "EXIST", label: "所以" },
        { from: "EXIST", to: "NL", label: "推出" },
        { from: "PHI", to: "PROP", label: "f 可积、奇偶" },
        { from: "D", to: "USE", label: "求导后" }
      ],
      keys: [
        { q: R`$\frac{\mathrm d}{\mathrm dx}\int_{\varphi(x)}^{\psi(x)}f(t)\,\mathrm dt$ 等于什么？要什么条件？`, a: R`$f$ 连续、$\varphi,\psi$ 可导时，等于 ==$f[\psi(x)]\psi'(x)-f[\varphi(x)]\varphi'(x)$==：==上限代入乘上限的导数，减去下限代入乘下限的导数==（武忠祥讲义 p118 类型(1)；教材 例8 p238）。` },
        { q: R`被积函数里含求导变量 $x$ 时怎样求导？`, a: R`==不能直接套公式==。$x$ 能和 $t$ 分开的，把 $x$ ==提到积分号外==再用乘积法则；分不开的（如 $f(x-t)$），先==换元 $u=x-t$== 把 $x$ 移到积分限上（武忠祥讲义 p118 例(2)–(4)）。` },
        { q: R`牛顿-莱布尼茨公式的条件是什么？`, a: R`$f$ 在 $[a,b]$ 上==连续==，$F$ 是 $f$ ==在整个 $[a,b]$ 上==的一个原函数（教材 p235；p237 特别注意）。区间内有间断点、或 $F$ 在区间内某点不连续，都不能直接代上下限。` },
        { q: R`$F(x)=\int_a^xf(t)\,\mathrm dt$ 的连续性、可导性怎样由 $f$ 判断？`, a: R`$f$ 可积 $\Rightarrow F$ ==连续==；$f$ 在 $x_0$ 连续 $\Rightarrow F'(x_0)=f(x_0)$；$x_0$ 是 $f$ 的可去间断点 $\Rightarrow F$ 可导；==跳跃间断点 $\Rightarrow F$ 连续但不可导==（武忠祥讲义 p126–127）。` },
        { q: R`变限积分的极限题常用哪三种方法？`, a: R`==洛必达法则==（最常用，分子分母都含变限积分时）、==等价无穷小代换==（$f(0)\neq0$ 时 $\int_0^xf(t)\,\mathrm dt\sim f(0)x$）、==积分中值定理==（武忠祥讲义 题型三 例6 注(2) p129）。` }
      ]
    },

    points: [
      {
        group: "一、积分上限的函数及其导数",
        items: [
          {
            id: "p1", kind: "定义", name: "积分上限的函数", page: "教材 p233–234",
            body: R`设 $f(x)$ 在 $[a,b]$ 上==可积==，对每个 $x\in[a,b]$，$\int_a^xf(t)\,\mathrm dt$ 有一个确定的值，这样定义的函数$$\Phi(x)=\int_a^xf(t)\,\mathrm dt\quad(a\leqslant x\leqslant b)$$称为==积分上限的函数==（变上限积分）。`,
            notes: [
              R`积分变量改用 $t$，是为了和上限 $x$ 区分：==积分时 $x$ 看成常数，$t$ 才是变量==`,
              R`$\Phi(a)=0$；$x<a$ 时 $\Phi(x)=-\int_x^af(t)\,\mathrm dt$`,
              R`它和 5.1 的"定积分是常数"不矛盾：上限固定时是数，上限变动时是函数`
            ],
            quiz: R`$\Phi(x)=\int_1^x\ln t\,\mathrm dt$，$\Phi(1)$ 等于多少？$\Phi(x)$ 中 $t$ 和 $x$ 谁是积分变量？`
          },
          {
            id: "p2", kind: "定理", name: "积分上限函数的求导定理", page: "教材 p234–235",
            body: R`定理1 若 $f(x)$ 在 $[a,b]$ 上==连续==，则 $\Phi(x)=\int_a^xf(t)\,\mathrm dt$ 在 $[a,b]$ 上可导，且$$\Phi'(x)=\frac{\mathrm d}{\mathrm dx}\int_a^xf(t)\,\mathrm dt=f(x)\quad(a\leqslant x\leqslant b).$$`,
            notes: [
              R`证明思路：$\Delta\Phi=\int_x^{x+\Delta x}f(t)\,\mathrm dt=f(\xi)\Delta x$（积分中值定理），再令 $\Delta x\to0$，用 $f$ 的连续性（教材 p234）`,
              R`端点处是单侧导数：$\Phi'_+(a)=f(a)$，$\Phi'_-(b)=f(b)$（教材 p235）`,
              R`"连续函数取变上限积分再求导，结果还原为 $f(x)$ 本身"（教材 p235）`
            ],
            quiz: R`$\frac{\mathrm d}{\mathrm dx}\int_0^x\mathrm e^{-t^2}\,\mathrm dt$ 等于什么？$\frac{\mathrm d}{\mathrm dx}\int_0^1\mathrm e^{-t^2}\,\mathrm dt$ 呢？`
          },
          {
            id: "p3", kind: "公式", name: "上下限都是函数时的求导公式", page: "武忠祥讲义 p118；教材 例8 p238–239",
            body: R`$f$ 连续，$\varphi(x)$、$\psi(x)$ 可导，则$$\frac{\mathrm d}{\mathrm dx}\int_{\varphi(x)}^{\psi(x)}f(t)\,\mathrm dt=f[\psi(x)]\psi'(x)-f[\varphi(x)]\varphi'(x).$$`,
            notes: [
              R`本质是==复合函数求导==：$\int_a^{\psi(x)}f(t)\,\mathrm dt=\Phi(u)\big|_{u=\psi(x)}$，求导得 $f(\psi(x))\psi'(x)$（教材 例8 p238）`,
              R`下限是变量时先翻成上限：$\int_{\cos x}^1=-\int_1^{\cos x}$，所以下限那一项带负号`,
              R`!!最常漏的是乘上限的导数 $\psi'(x)$!!：$\frac{\mathrm d}{\mathrm dx}\int_0^{x^2}f(t)\,\mathrm dt=2xf(x^2)$，不是 $f(x^2)$`
            ],
            quiz: R`$\frac{\mathrm d}{\mathrm dx}\int_{\mathrm e^x}^{x^2}f(t)\,\mathrm dt$ 等于什么？`
          },
          {
            id: "p4", kind: "方法", name: "被积函数含 x：先拆出或换元", page: "武忠祥讲义 p118；吉米【474】【475】",
            body: R`求导公式要求==被积函数里不含求导变量 $x$==。含 $x$ 时：① $x$ 与 $t$ 能分离，就把 $x$ 提到积分号外，如$$\int_0^x(t-x)f(t)\,\mathrm dt=\int_0^xtf(t)\,\mathrm dt-x\int_0^xf(t)\,\mathrm dt;$$② 分不开（如 $f(x-t)$、$\sin(x-t)^2$），令 ==$u=x-t$== 换元，把 $x$ 移到积分限上。`,
            notes: [
              R`①拆出后用乘积法则：$\frac{\mathrm d}{\mathrm dx}\int_0^x(t-x)f(t)\,\mathrm dt=xf(x)-\int_0^xf(t)\,\mathrm dt-xf(x)=-\int_0^xf(t)\,\mathrm dt$（武忠祥讲义 p118 例(2)）`,
              R`②换元时 $t$ 是积分变量、==$x$ 当常数==：$\mathrm dt=-\mathrm du$，$t=0\to u=x$，$t=x\to u=0$；$\int_0^x\sin(x-t)^2\,\mathrm dt=\int_0^x\sin u^2\,\mathrm du$（武忠祥讲义 p118 例(3)）`,
              R`$\int_1^2f(x+t)\,\mathrm dt\overset{u=x+t}{=}\int_{x+1}^{x+2}f(u)\,\mathrm du$，导数为 $f(x+2)-f(x+1)$（武忠祥讲义 p118 例(4)）`
            ],
            quiz: R`$\frac{\mathrm d}{\mathrm dx}\int_0^xf(x-t)\,\mathrm dt$ 等于什么？`
          },
          {
            id: "p5", kind: "定理", name: "原函数存在定理", page: "教材 p235",
            body: R`定理2 若 $f(x)$ 在 $[a,b]$ 上==连续==，则 $\Phi(x)=\int_a^xf(t)\,\mathrm dt$ 就是 $f(x)$ 在 $[a,b]$ 上的==一个原函数==。`,
            notes: [
              R`意义：①==连续函数的原函数一定存在==；②初步揭示了定积分与原函数的联系（教材 p235）`,
              R`所以 $\int f(x)\,\mathrm dx=\int_a^xf(t)\,\mathrm dt+C$；$\mathrm e^{-x^2}$ 的原函数虽然不是初等函数，但可以写成 $\int_0^x\mathrm e^{-t^2}\,\mathrm dt$`,
              R`$f$ 连续时，$f$ 的原函数的奇偶性：$f$ 奇 $\Rightarrow$ ==所有原函数都是偶函数==；$f$ 偶 $\Rightarrow$ 只有 $\int_0^xf(t)\,\mathrm dt$ 是奇函数（武忠祥讲义 题型三 例3 p127）`
            ],
            quiz: R`$f$ 是连续的偶函数，它的原函数一定是奇函数吗？`
          }
        ]
      },
      {
        group: "二、牛顿-莱布尼茨公式",
        items: [
          {
            id: "p6", kind: "定理", name: "牛顿-莱布尼茨公式（微积分基本定理）", page: "教材 p235–237",
            body: R`定理3 如果 $F(x)$ 是==连续函数== $f(x)$ 在区间 $[a,b]$ 上的一个原函数，那么$$\int_a^bf(x)\,\mathrm dx=F(b)-F(a)=[F(x)]_a^b.$$`,
            notes: [
              R`证明：$F(x)$ 与 $\Phi(x)=\int_a^xf(t)\,\mathrm dt$ 都是原函数，差一个常数 $C$；令 $x=a$ 得 $C=F(a)$，再令 $x=b$（教材 p235）`,
              R`!!$F$ 必须是 $f$ 在该积分区间上的原函数!!（教材 p237）：$\int_{-2}^{-1}\frac{\mathrm dx}x=[\ln|x|]_{-2}^{-1}=-\ln2$，不能写 $\ln x$（教材 例3 p236）`,
              R`被积函数分段或含绝对值，先用区间可加性在分段点、零点处拆开，再分别用公式（吉米【461】【462】）`,
              R`$a>b$ 时公式同样成立（教材 p236）`
            ],
            quiz: R`$\int_0^{2\pi}|\sin x|\,\mathrm dx$ 怎样用牛顿-莱布尼茨公式计算？`
          },
          {
            id: "p7", kind: "结论", name: "变限积分函数的连续性、可导性和奇偶性", page: "武忠祥讲义 p126–127；教材 习题5-3 第6题 p250",
            body: R`设 $F(x)=\int_a^xf(t)\,\mathrm dt$。==连续性==：$f$ 在 $[a,b]$ 上可积 $\Rightarrow F$ 在 $[a,b]$ 上连续。==可导性==：$f$ 除 $x_0$ 外连续时，若 $x_0$ 是 $f$ 的连续点则 $F'(x_0)=f(x_0)$；是可去间断点则 $F$ 可导，$F'(x_0)=\lim\limits_{x\to x_0}f(x)$；是==跳跃间断点则 $F$ 连续但不可导==，$F'_\pm(x_0)=f(x_0^\pm)$。==奇偶性==：$f$ 连续，$f$ 奇 $\Rightarrow\int_0^xf(t)\,\mathrm dt$ 偶；$f$ 偶 $\Rightarrow\int_0^xf(t)\,\mathrm dt$ 奇。`,
            notes: [
              R`积分把函数"变光滑一级"：可积 → 连续，连续 → 可导`,
              R`奇偶性的结论要求下限是 0；下限不是 0 时，$\int_a^xf(t)\,\mathrm dt=\int_0^xf(t)\,\mathrm dt-\int_0^af(t)\,\mathrm dt$，奇函数加上一个常数就不再是奇函数`,
              R`判别奇偶：令 $t=-u$ 换元，比较 $F(-x)$ 与 $F(x)$（教材 习题5-3 第6题）`
            ],
            quiz: R`$f(x)=\begin{cases}\sin x,&0\leqslant x<\pi\\2,&\pi\leqslant x\leqslant2\pi\end{cases}$，$F(x)=\int_0^xf(t)\,\mathrm dt$ 在 $x=\pi$ 处连续吗？可导吗？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "变限积分求导：上下限是函数", level: "期末",
        signal: R`求 $\frac{\mathrm d}{\mathrm dx}\int_{\varphi(x)}^{\psi(x)}f(t)\,\mathrm dt$，==被积函数里没有 $x$==`,
        example: { q: R`求 $\dfrac{\mathrm d}{\mathrm dx}\int_{\sin x}^{\cos x}\cos(\pi t^2)\,\mathrm dt$。`, src: "教材 习题5-2 第5(3)题 p239" },
        idea: {
          key: R`==上限代入 × 上限导数 − 下限代入 × 下限导数==。`,
          how: [
            R`++检查被积函数++里没有 $x$（有就先按题型 2 处理）`,
            R`++套公式++：$f[\psi(x)]\psi'(x)-f[\varphi(x)]\varphi'(x)$`,
            R`++化简++：能用三角恒等式合并的合并`
          ],
          refs: [
            { src: "武忠祥讲义 p118 变上限求导的三个类型(1)", text: R`$\left(\int_{\varphi(x)}^{\psi(x)}f(t)\,\mathrm dt\right)'=f(\psi(x))\psi'(x)-f(\varphi(x))\varphi'(x)$` },
            { src: "吉米 §2 要点1(3)", text: R`实际上，这是一个求复合函数的导数问题.` }
          ]
        },
        think: R`被积函数只含 $t$，上限 $\cos x$、下限 $\sin x$，直接套公式；最后 $\cos(\pi\cos^2x)=\cos(\pi-\pi\sin^2x)=-\cos(\pi\sin^2x)$ 可以合并。`,
        first: R`原式 $=\cos(\pi\cos^2x)\cdot(\cos x)'-\cos(\pi\sin^2x)\cdot(\sin x)'$`,
        steps: [
          R`++套公式++：原式 $=-\sin x\cos(\pi\cos^2x)-\cos x\cos(\pi\sin^2x)$（武忠祥讲义 p118）`,
          R`++化简++：$\cos(\pi\cos^2x)=\cos(\pi-\pi\sin^2x)=-\cos(\pi\sin^2x)$`,
          R`**++下结论++** 原式 $=(\sin x-\cos x)\cos(\pi\sin^2x)$`
        ],
        pitfall: R`!!漏乘 $(\cos x)'=-\sin x$!!；下限那一项前面是减号`,
        practice: "教材 习题5-2 第1、5题（p239）；吉米【473】；武忠祥严选题 第5章 填空6（p41）"
      },
      {
        id: "t2", name: "被积函数含 x：先拆出或换元再求导", level: "期末",
        signal: R`变限积分的被积函数里出现==求导变量 $x$==：$\int_0^x(x-t)f(t)\,\mathrm dt$、$\int_0^xf(x-t)\,\mathrm dt$、$\int_0^xtf(x-t)\,\mathrm dt$`,
        example: { q: R`设 $f$ 连续，求导数：(1) $\int_0^x(t-x)f(t)\,\mathrm dt$；(2) $\int_0^x\sin(x-t)^2\,\mathrm dt$。`, src: "武忠祥讲义 第3章 p118 例(2)(3)" },
        idea: {
          key: R`==让被积函数里只剩 $t$==：能分离的把 $x$ 提到积分号外，不能分离的令 $u=x-t$ 换元把 $x$ 移到积分限。`,
          how: [
            R`++判断 $x$ 能否和 $t$ 分开++：$(x-t)f(t)$ 可以展开分开；$f(x-t)$ 分不开`,
            R`++能分开++：拆成 $x\int_0^xf(t)\,\mathrm dt-\int_0^xtf(t)\,\mathrm dt$，用乘积法则求导`,
            R`++分不开++：令 $u=x-t$（换元时 $x$ 是常数），积分限 $t:0\to x$ 变为 $u:x\to0$`,
            R`++再用变限求导公式++`
          ],
          refs: [
            { src: "吉米【474】点评", text: R`在使用变上限函数求导公式时应注意被积函数中不能含上限变量 $x$，故本题应把被积函数中的 $x$ 提到积分符号外面来，然后使用乘积的求导法则` },
            { src: "武忠祥讲义 p118 例(3)", text: R`$\int_0^x\sin(x-t)^2\,\mathrm dt\overset{x-t=u}{=}\int_0^x\sin u^2\,\mathrm du$` }
          ]
        },
        think: R`(1) $t-x$ 可以展开，$x$ 提出来；(2) $\sin(x-t)^2$ 里 $x,t$ 缠在一起，换元 $u=x-t$。`,
        first: R`(1) $\int_0^x(t-x)f(t)\,\mathrm dt=\int_0^xtf(t)\,\mathrm dt-x\int_0^xf(t)\,\mathrm dt$`,
        steps: [
          R`++(1) 乘积法则求导++：$xf(x)-\left[\int_0^xf(t)\,\mathrm dt+xf(x)\right]$`,
          R`++(1) 结果++：$\dfrac{\mathrm d}{\mathrm dx}\int_0^x(t-x)f(t)\,\mathrm dt=-\int_0^xf(t)\,\mathrm dt$`,
          R`++(2) 换元++：令 $u=x-t$，$\mathrm dt=-\mathrm du$，$t=0$ 时 $u=x$，$t=x$ 时 $u=0$：$\int_0^x\sin(x-t)^2\,\mathrm dt=-\int_x^0\sin u^2\,\mathrm du=\int_0^x\sin u^2\,\mathrm du$`,
          R`**++(2) 求导++** $\dfrac{\mathrm d}{\mathrm dx}\int_0^x\sin(x-t)^2\,\mathrm dt=\sin x^2$（武忠祥讲义 p118）`
        ],
        pitfall: R`(1) 直接写成 $(x-x)f(x)=0$ 是!!把含 $x$ 的被积函数当成只含 $t$!!；拆出后对 $x\int_0^xf$ 求导要用乘积法则，两项都要`,
        practice: "武忠祥讲义 p118 例(2)–(4)、题型二 例10（p125）；吉米【474】【475】；武忠祥严选题 第5章 选择8、填空8（p39、p42）"
      },
      {
        id: "t3", name: "含变限积分的极限", level: "期末",
        signal: R`$\lim\frac{\int_a^{\varphi(x)}f(t)\,\mathrm dt}{g(x)}$，==$x\to a$ 时分子趋于 0==，是 $\frac00$ 型`,
        example: { q: R`求 $\lim\limits_{x\to0}\dfrac{\int_{\cos x}^1\mathrm e^{-t^2}\,\mathrm dt}{x^2}$。`, src: "教材 第五章第二节 例8 p238–239" },
        idea: {
          key: R`确认 $\frac00$ 后==用洛必达法则==，分子用变限求导公式；能先用等价无穷小简化分母的先简化。`,
          how: [
            R`++判型++：上下限趋于同一个数时变限积分趋于 0`,
            R`++化简++：分母先做等价代换；被积函数含 $x$ 的先拆出或换元`,
            R`++洛必达++：分子按变限求导公式求导`,
            R`++算极限++，需要时再用一次洛必达或等价代换`
          ],
          refs: [
            { src: "教材 p238 例8", text: R`易知这是一个 $\frac00$ 型的未定式，我们利用洛必达法则来计算.` },
            { src: "武忠祥讲义 p129 注(2)", text: R`本题中所用的三种解法是处理变上限积分有关极限问题常用的三种方法：① 洛必达法则；② 等价无穷小代换；③ 积分中值定理.` }
          ]
        },
        think: R`$x\to0$ 时 $\cos x\to1$，分子 $\int_1^1=0$，是 $\frac00$ 型。下限是 $\cos x$，求导时带负号和 $(\cos x)'$。`,
        first: R`判型：$x\to0$ 时分子 $\to\int_1^1\mathrm e^{-t^2}\,\mathrm dt=0$，分母 $\to0$`,
        steps: [
          R`++分子求导++：$\dfrac{\mathrm d}{\mathrm dx}\int_{\cos x}^1\mathrm e^{-t^2}\,\mathrm dt=-\mathrm e^{-\cos^2x}\cdot(-\sin x)=\sin x\,\mathrm e^{-\cos^2x}$`,
          R`++洛必达++：原式 $=\lim\limits_{x\to0}\dfrac{\sin x\,\mathrm e^{-\cos^2x}}{2x}$`,
          R`**++算极限++** $\dfrac{\sin x}x\to1$，$\mathrm e^{-\cos^2x}\to\mathrm e^{-1}$，原式 $=\dfrac1{2\mathrm e}$（教材 p239）`
        ],
        pitfall: R`!!下限求导的负号和 $(\cos x)'=-\sin x$ 的负号!!要都写上，两个负号抵消；忘一个就得 $-\frac1{2\mathrm e}$`,
        practice: "教材 例8（p238–239）、习题5-2 第12题（p240）；武忠祥讲义 题型三 例6 及类似题1–3（p128–130）；吉米【486】–【488】；武忠祥严选题 第5章 选择8、解答6（p39、p43）"
      },
      {
        id: "t4", name: "变限积分函数的单调性、极值和最值", level: "期末",
        signal: R`函数由变限积分定义，问==单调区间、极值、最值==或证明单调`,
        example: { q: R`求函数 $f(x)=\int_0^{x^2}(2-t)\mathrm e^{-t}\,\mathrm dt$ 的最大值和最小值。`, src: "吉米【480】" },
        idea: {
          key: R`==把变限积分当普通函数==：求导找驻点、判符号；最值还要比较端点值或 $x\to\infty$ 时的极限。`,
          how: [
            R`++求导++：用变限求导公式`,
            R`++找驻点++，列表判断导数符号`,
            R`++算极值++：代回变限积分，用牛顿-莱布尼茨公式算出具体值`,
            R`++比较++：与端点值或无穷远处的极限比较，得最大最小值`
          ],
          refs: [
            { src: "吉米【480】解", text: R`因为 $f(x)$ 是偶函数，故只需求 $f(x)$ 在 $[0,+\infty)$ 的最大值与最小值` }
          ]
        },
        think: R`上限 $x^2$ 关于 $x$ 是偶的，所以 $f$ 是偶函数，只看 $x\geqslant0$。$f'(x)=2x(2-x^2)\mathrm e^{-x^2}$。`,
        first: R`$f'(x)=(2-x^2)\mathrm e^{-x^2}\cdot2x$；$f(x)$ 是偶函数，只需讨论 $x\geqslant0$`,
        steps: [
          R`++驻点++：在 $(0,+\infty)$ 内 $f'(x)=0$ 只有 $x=\sqrt2$；$0<x<\sqrt2$ 时 $f'>0$，$x>\sqrt2$ 时 $f'<0$`,
          R`++最大值++：$f(\sqrt2)=\int_0^2(2-t)\mathrm e^{-t}\,\mathrm dt=\left[-(2-t)\mathrm e^{-t}\right]_0^2-\int_0^2\mathrm e^{-t}\,\mathrm dt=2+(\mathrm e^{-2}-1)=1+\mathrm e^{-2}$（分部积分）`,
          R`++比较两端++：$f(0)=0$；$x\to+\infty$ 时 $f(x)\to\int_0^{+\infty}(2-t)\mathrm e^{-t}\,\mathrm dt=1$`,
          R`**++下结论++** 最大值 $f(\pm\sqrt2)=1+\mathrm e^{-2}$，最小值 $f(0)=0$（吉米【480】）`
        ],
        pitfall: R`求导时!!漏乘上限的导数 $2x$!!，就会漏掉驻点 $x=0$；最小值要和 $x\to\infty$ 的极限比较，不能只看驻点`,
        practice: "教材 例7（p238）、习题5-2 第4、6、15、16题（p239–241）；吉米【478】–【481】；武忠祥严选题 第5章 解答10（p44）；武忠祥讲义 题型三 例8（p130）"
      },
      {
        id: "t5", name: "隐函数、参数方程里含变限积分", level: "期末",
        signal: R`方程或参数式中含 $\int_0^{y}\cdots$、$\int_0^{t}\cdots$，求 $\frac{\mathrm dy}{\mathrm dx}$ 或二阶导`,
        example: { q: R`设可导函数 $y=y(x)$ 由方程 $\int_0^{x+y}\mathrm e^{-t^2}\,\mathrm dt=\int_0^xx\sin t^2\,\mathrm dt$ 确定，求 $\left.\dfrac{\mathrm dy}{\mathrm dx}\right|_{x=0}$。`, src: "武忠祥严选题 第5章 填空8 p42（答案 p46）" },
        idea: {
          key: R`==两边对 $x$ 求导==：变限积分按复合函数求导（上限里的 $y$ 是 $x$ 的函数）；被积函数含 $x$ 的先提出来。`,
          how: [
            R`++先求特殊点的函数值++：如 $x=0$ 时的 $y(0)$`,
            R`++整理++：被积函数里的 $x$ 提到积分号外`,
            R`++两边对 $x$ 求导++：$\frac{\mathrm d}{\mathrm dx}\int_0^{y(x)}g(t)\,\mathrm dt=g(y)y'$`,
            R`++代值解出 $y'$++`
          ],
          refs: [
            { src: "吉米 §2 要点1(2)", text: R`若 $f(x)$ 在 $[a,b]$ 上连续，$g(x)$ 是可微的，则 $\frac{\mathrm d}{\mathrm dx}\left(\int_a^{g(x)}f(t)\,\mathrm dt\right)=f[g(x)]g'(x)$` }
          ]
        },
        think: R`右边被积函数 $x\sin t^2$ 含 $x$，先提出 $x$；$x=0$ 时右边为 0，左边 $\int_0^{y(0)}\mathrm e^{-t^2}\,\mathrm dt=0$，被积函数恒正，所以 $y(0)=0$。`,
        first: R`方程化为 $\int_0^{x+y}\mathrm e^{-t^2}\,\mathrm dt=x\int_0^x\sin t^2\,\mathrm dt$；令 $x=0$ 得 $y(0)=0$`,
        steps: [
          R`++两边对 $x$ 求导++：$\mathrm e^{-(x+y)^2}(1+y')=\int_0^x\sin t^2\,\mathrm dt+x\sin x^2$`,
          R`++代入 $x=0$，$y=0$++：$\mathrm e^0\,(1+y'(0))=0+0$`,
          R`**++下结论++** $\left.\dfrac{\mathrm dy}{\mathrm dx}\right|_{x=0}=-1$（武忠祥严选题 答案 p46）`
        ],
        pitfall: R`右边!!直接写成 $x\sin x^2$!!（没先提出 $x$）会漏掉 $\int_0^x\sin t^2\,\mathrm dt$ 一项；本题恰好在 $x=0$ 时这项为 0，换个点就错`,
        practice: "教材 习题5-2 第2、3题（p239）；吉米【483】【484】；武忠祥严选题 第5章 填空8、解答7（p42、p44）"
      },
      {
        id: "t6", name: "分段函数的变限积分：求表达式、讨论连续可导", level: "期末",
        signal: R`$f(x)$ 分段给出，求 $\Phi(x)=\int_0^xf(t)\,\mathrm dt$ 的表达式，或判断 $\Phi$ 在分段点的连续性、可导性`,
        example: { q: R`设 $f(x)=\begin{cases}\frac12\sin x,&0\leqslant x\leqslant\pi,\\0,&x<0\text{ 或 }x>\pi,\end{cases}$ 求 $\Phi(x)=\int_0^xf(t)\,\mathrm dt$ 在 $(-\infty,+\infty)$ 内的表达式。`, src: "教材 习题5-2 第14题 p240" },
        idea: {
          key: R`==按上限 $x$ 落在哪一段分情况==：$x$ 越过分段点时，积分在分段点拆开，前面的段用完整的定积分值。`,
          how: [
            R`++按 $x$ 的位置分段++：$x$ 在第一段、第二段……`,
            R`++每种情况拆积分++：$\int_0^x=\int_0^{c}+\int_c^x$，$c$ 是分段点`,
            R`++讨论分段点++：$\Phi$ 一定连续（$f$ 可积）；可导看 $f$ 在该点是连续点、可去还是跳跃间断点`
          ],
          refs: [
            { src: "吉米【464】解", text: R`本题是求分段函数的某个原函数，这时要注意分段点和分段区间的选择` },
            { src: "武忠祥讲义 p127", text: R`(3) 跳跃 → 连续但不可导，且 $F'_-(x_0)=f(x_0^-)$，$F'_+(x_0)=f(x_0^+)$` }
          ]
        },
        think: R`分段点是 0 和 $\pi$。$x<0$ 时积分区间 $[x,0]$ 上 $f=0$；$x>\pi$ 时要把 $[0,\pi]$ 那一整段算上。`,
        first: R`按 $x<0$、$0\leqslant x\leqslant\pi$、$x>\pi$ 三种情况`,
        steps: [
          R`++$x<0$++：$\Phi(x)=\int_0^x0\,\mathrm dt=0$`,
          R`++$0\leqslant x\leqslant\pi$++：$\Phi(x)=\int_0^x\dfrac12\sin t\,\mathrm dt=\dfrac12(1-\cos x)$`,
          R`++$x>\pi$++：$\Phi(x)=\int_0^\pi\dfrac12\sin t\,\mathrm dt+\int_\pi^x0\,\mathrm dt=1$`,
          R`**++下结论++** $\Phi(x)=\begin{cases}0,&x<0\\\frac12(1-\cos x),&0\leqslant x\leqslant\pi\\1,&x>\pi\end{cases}$；分段点处左右衔接，$\Phi$ 连续（$f$ 在 0、$\pi$ 处连续，$\Phi$ 也可导）`
        ],
        pitfall: R`!!$x>\pi$ 时写成 $\int_\pi^x f=0$!!，丢了前面 $[0,\pi]$ 上那一段的值 1；表达式写完要检查分段点处左右是否相等`,
        practice: "教材 习题5-2 第13、14题（p240）；吉米【464】–【466】；武忠祥讲义 题型三 例2、例5（p127–128）；武忠祥严选题 第5章 选择2、3（p37–38）"
      },
      {
        id: "t7", name: "牛顿-莱布尼茨公式：分段、绝对值先拆区间", level: "期末",
        signal: R`被积函数==分段给出、含绝对值或 $\sqrt{(\cdots)^2}$==，或原函数里有 $\ln|x|$`,
        example: { q: R`计算 $\int_0^2f(x)\,\mathrm dx$，其中 $f(x)=\begin{cases}x+1,&x\leqslant1,\\\frac12x^2,&x>1.\end{cases}$`, src: "教材 习题5-2 第9(12)题 p240" },
        idea: {
          key: R`==在分段点、绝对值的零点处用区间可加性拆开==，每段用对应的表达式和原函数。`,
          how: [
            R`++找分段点 / 零点++`,
            R`++拆区间++：$\int_a^b=\int_a^c+\int_c^b$`,
            R`++各段分别用牛顿-莱布尼茨公式++，原函数必须在该段上成立`
          ],
          refs: [
            { src: "教材 p237", text: R`公式(2-4)中的函数 $F(x)$ 必须是 $f(x)$ 在该积分区间 $[a,b]$ 上的原函数.` }
          ]
        },
        think: R`分段点 $x=1$ 在 $[0,2]$ 内，拆成 $[0,1]$ 和 $[1,2]$。`,
        first: R`$\int_0^2f(x)\,\mathrm dx=\int_0^1(x+1)\,\mathrm dx+\int_1^2\frac12x^2\,\mathrm dx$`,
        steps: [
          R`++第一段++：$\int_0^1(x+1)\,\mathrm dx=\left[\dfrac{x^2}2+x\right]_0^1=\dfrac32$`,
          R`++第二段++：$\int_1^2\dfrac12x^2\,\mathrm dx=\left[\dfrac{x^3}6\right]_1^2=\dfrac76$`,
          R`**++相加++** $\int_0^2f(x)\,\mathrm dx=\dfrac32+\dfrac76=\dfrac83$`
        ],
        pitfall: R`!!用同一个表达式积完整个区间!!；含 $|\sin x|$ 的在 $\pi$ 处要拆开，$\int_0^{2\pi}|\sin x|\,\mathrm dx=4$ 而不是 0`,
        practice: "教材 例2–4（p236–237）、习题5-2 第9题（p239–240）；吉米【460】–【463】"
      },
      {
        id: "t8", name: "含变限积分的函数方程：求导求 f", level: "拔高",
        signal: R`已知含 $\int_0^xf(\cdots)\,\mathrm dt$ 的恒等式，求 $f(x)$ 或某个积分值`,
        example: { q: R`已知 $f(x)$ 连续，$\int_0^xtf(x-t)\,\mathrm dt=1-\cos x$，求 $\int_0^{\frac\pi2}f(x)\,\mathrm dx$ 的值。`, src: "武忠祥讲义 第3章 题型二 例10 p125；武忠祥严选题 第5章 解答4 p43" },
        idea: {
          key: R`==换元把 $x$ 移出被积函数==，再==两边求导==，必要时求导两次，得到 $f$ 或 $\int f$。`,
          how: [
            R`++换元++：令 $u=x-t$，把 $f(x-t)$ 变成 $f(u)$`,
            R`++拆出 $x$++：$\int_0^x(x-u)f(u)\,\mathrm du=x\int_0^xf-\int_0^xuf$`,
            R`++两边求导++，看题目要的是 $f$ 还是 $\int f$`,
            R`++代值++`
          ],
          refs: [
            { src: "武忠祥讲义 p125 例10 解", text: R`令 $x-t=u$ 得 $\int_0^xtf(x-t)\,\mathrm dt=\int_0^x(x-u)f(u)\,\mathrm du=x\int_0^xf(u)\,\mathrm du-\int_0^xuf(u)\,\mathrm du$` }
          ]
        },
        think: R`$f(x-t)$ 分不开，先换元；拆出后求一次导就得到 $\int_0^xf(u)\,\mathrm du$，题目恰好要的是它。`,
        first: R`令 $x-t=u$：$\int_0^xtf(x-t)\,\mathrm dt=x\int_0^xf(u)\,\mathrm du-\int_0^xuf(u)\,\mathrm du$`,
        steps: [
          R`++换元++：$t=x-u$，$\mathrm dt=-\mathrm du$，$t:0\to x$ 对应 $u:x\to0$，得 $\int_0^x(x-u)f(u)\,\mathrm du$`,
          R`++两边求导++：$\int_0^xf(u)\,\mathrm du+xf(x)-xf(x)=\sin x$，即 $\int_0^xf(u)\,\mathrm du=\sin x$`,
          R`**++令 $x=\frac\pi2$++** $\int_0^{\frac\pi2}f(x)\,\mathrm dx=\sin\dfrac\pi2=1$（武忠祥讲义 p125）`
        ],
        pitfall: R`!!不换元直接对左边求导得 $xf(0)$!!：被积函数含 $x$ 不能直接套公式`,
        practice: "武忠祥讲义 题型二 例10（p125）、题型三 例9–例11（p132）；吉米【525】；武忠祥严选题 第5章 解答4、9（p43–44）"
      },
      {
        id: "t9", name: "判断变限积分函数的奇偶性", level: "期末",
        signal: R`选择题问"下列函数中必为奇函数（偶函数）的是"，选项都是 $\int_0^x\cdots\,\mathrm dt$`,
        example: { q: R`设 $f(x)$ 连续，下列函数中必为奇函数的是（ ）。(A) $\int_1^xf(t^2)\,\mathrm dt$　(B) $\int_0^xf^2(t)\,\mathrm dt$　(C) $\int_0^xt[f(t)-f(-t)]\,\mathrm dt$　(D) $\int_0^xt[f(t)+f(-t)]\,\mathrm dt$`, src: "武忠祥严选题 第5章 选择9 p40（答案 p46）" },
        idea: {
          key: R`下限为 0 时，==被积函数奇 ⇒ 积分偶，被积函数偶 ⇒ 积分奇==；下限不是 0 的一般不能保证。`,
          how: [
            R`++看下限++：不是 0 的先存疑`,
            R`++判断被积函数 $g(t)$ 的奇偶性++（把 $t$ 换成 $-t$）`,
            R`++用结论++：$g$ 偶 ⇒ $\int_0^xg$ 奇；$g$ 奇 ⇒ $\int_0^xg$ 偶`,
            R`++不确定的选项举反例++`
          ],
          refs: [
            { src: "武忠祥讲义 p127 3.奇偶性", text: R`设 $f(x)$ 连续 (1) 若 $f(x)$ 为奇函数，则 $\int_0^xf(t)\,\mathrm dt$ 为偶函数. (2) 若 $f(x)$ 为偶函数，则 $\int_0^xf(t)\,\mathrm dt$ 为奇函数.` }
          ]
        },
        think: R`(C) 中 $f(t)-f(-t)$ 是奇函数，乘 $t$ 得偶函数，所以积分是奇函数。`,
        first: R`逐个看被积函数的奇偶性，下限 1 的 (A) 先排除`,
        steps: [
          R`++(A)++：下限是 1，$\int_1^xf(t^2)\,\mathrm dt=\int_0^xf(t^2)\,\mathrm dt-\int_0^1f(t^2)\,\mathrm dt$ 是奇函数减常数，一般不是奇函数`,
          R`++(B)++：$f^2(t)$ 奇偶性不定（$f(t)=t+1$ 时 $f^2$ 非奇非偶），积分不一定是奇函数`,
          R`++(C)++：$g(t)=t[f(t)-f(-t)]$，$g(-t)=-t[f(-t)-f(t)]=g(t)$，$g$ 是偶函数，所以 $\int_0^xg(t)\,\mathrm dt$ 是奇函数`,
          R`**++下结论++** 选 (C)；(D) 的被积函数是奇函数，积分是偶函数（武忠祥严选题 答案 p46）`
        ],
        pitfall: R`!!下限不是 0!!时结论不成立；"$f$ 偶 ⇒ 原函数奇"也不对，只有 $\int_0^xf$ 这一个原函数是奇的`,
        practice: "教材 习题5-3 第6题（p250）；武忠祥讲义 题型三 例1、例3、例4（p127–128）；吉米【477】；武忠祥严选题 第5章 选择9（p40）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$\dfrac{\mathrm d}{\mathrm dx}\int_0^x(x-t)f(t)\,\mathrm dt=(x-x)f(x)=0$`, why: R`被积函数含求导变量 $x$，求导公式 $\left(\int_0^xg(t)\,\mathrm dt\right)'=g(x)$ 要求 $g$ 里没有 $x$`, right: R`拆出 $x$：$x\int_0^xf(t)\,\mathrm dt-\int_0^xtf(t)\,\mathrm dt$，导数为 $\int_0^xf(t)\,\mathrm dt$（武忠祥讲义 p118）`, test: R`$\dfrac{\mathrm d}{\mathrm dx}\int_{x^2}^0x\cos t^2\,\mathrm dt=$？`, ans: R`$\int_{x^2}^0\cos t^2\,\mathrm dt-2x^2\cos x^4$（吉米【474】）`, link: "题型 2、知识点 4" },
      { id: "e2", wrong: R`$\dfrac{\mathrm d}{\mathrm dx}\int_0^{x^2}\sqrt{1+t^2}\,\mathrm dt=\sqrt{1+x^4}$`, why: R`上限是 $x^2$，是复合函数，要乘上限的导数`, right: R`$=2x\sqrt{1+x^4}$（教材 习题5-2 第5(1)题）`, test: R`$\lim\limits_{x\to0}\dfrac{\int_0^{x^2}\sin t\,\mathrm dt}{x^4}=$？`, ans: R`$\dfrac12$（分子求导 $2x\sin x^2$）`, link: "题型 1、知识点 3" },
      { id: "e3", wrong: R`$\int_0^{2\pi}\dfrac{\mathrm dx}{2+\cos x}$：原函数 $F(x)=\dfrac2{\sqrt3}\arctan\left(\dfrac1{\sqrt3}\tan\dfrac x2\right)$，所以积分 $=F(2\pi)-F(0)=0$`, why: R`这个 $F$ 在 $x=\pi$ 处没有定义、有跳跃，不是 $[0,2\pi]$ 上的原函数，不能直接用牛顿-莱布尼茨公式；而被积函数恒正，积分不可能为 0`, right: R`在 $\pi$ 处拆开取极限，或用周期性和对称性化到 $(-\pi,\pi)$ 上：$=\int_{-\pi}^\pi\dfrac{\mathrm dx}{2+\cos x}=\dfrac{2\pi}{\sqrt3}$（教材 p237"原函数必须在该区间上"）`, test: R`$\int_{-2}^{-1}\dfrac{\mathrm dx}x$ 能写成 $[\ln x]_{-2}^{-1}$ 吗？`, ans: R`不能，$\ln x$ 在负数处没定义；应为 $[\ln|x|]_{-2}^{-1}=-\ln2$（教材 例3 p236）`, link: "知识点 6、题型 7" },
      { id: "e4", wrong: R`$F(x)=\int_0^xf(t)\,\mathrm dt$，所以处处有 $F'(x)=f(x)$`, why: R`$F'(x)=f(x)$ 只在 $f$ 的连续点成立；$f$ 有跳跃间断点时 $F$ 在该点连续但不可导`, right: R`先看 $f$ 在该点的类型：连续 → 可导且 $F'=f$；可去 → 可导；跳跃 → 不可导（武忠祥讲义 p126–127；武忠祥严选题 选择3，答案 B）`, test: R`$f(x)=\begin{cases}x\mathrm e^x,&x\geqslant0\\1+x,&x<0\end{cases}$，$F(x)=\int_0^xf(t)\,\mathrm dt$ 在 $x=0$ 处可导吗？`, ans: R`不可导：$f(0^-)=1$，$f(0^+)=0$，$x=0$ 是跳跃间断点，$F'_-(0)=1\neq F'_+(0)=0$`, link: "知识点 7、题型 6" },
      { id: "e5", wrong: R`$f(x)$ 是连续的偶函数，所以它的原函数 $F(x)$ 都是奇函数`, why: R`原函数之间差一个常数，奇函数加非零常数就不再是奇函数；只有 $\int_0^xf(t)\,\mathrm dt$ 是奇函数`, right: R`$f$ 奇 ⇒ 所有原函数都是偶函数；$f$ 偶 ⇒ 原函数中只有 $\int_0^xf(t)\,\mathrm dt+0$ 是奇函数（武忠祥讲义 题型三 例3、例4 p127–128）`, test: R`$\cos x$ 的原函数 $\sin x+1$ 是奇函数吗？`, ans: R`不是`, link: "知识点 5、题型 9" }
    ]
  });
})();
