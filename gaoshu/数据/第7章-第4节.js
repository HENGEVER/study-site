/*
类型: 题型
标题: 高等数学 第7章 第4节 一阶线性微分方程 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-08
更新日期: 2026-12-08
状态: 完成

页码一律是印刷页，转换稿页码标记在每页末尾（标记前面的内容属于该页）。
教材 = 同济第八版上册（7.4 在 p308–314：定义、齐次方程通解 p308，常数变易法、通解公式、例1 p309，例2 p310，例3 p311，
*伯努利方程 p312–313，例4、习题7-4 第1、2题 p313，第3–8题 p314）。
武忠祥讲义 = 第4章（线性方程、伯努利方程 p155，题型一 例1 p158–159）。
武忠祥严选题 = 第7章（填空7、8 p55，解答3 p58，解答12 p60，答案 p62）。
张宇30讲 = 第15讲（一阶线性 p383–385，例15.7 p384，例15.8 p385；伯努利 p386）。
吉米 = 第12章 一阶线性【1224】–【1236】，伯努利【1237】–【1239】。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "7.4",
    chapter: 7,
    title: "一阶线性微分方程",
    pages: "教材 p308–314",
    sources: [
      "教材 第七章第四节 p308–314",
      "武忠祥讲义 第4章 线性方程、伯努利方程 p155",
      "武忠祥严选题 第7章 填空7、8（p55），解答3（p58），解答12（p60），答案 p62",
      "张宇30讲 第15讲 一阶线性 p383–386",
      "吉米 第12章【1224】–【1239】"
    ],
    updated: "2026-12-08",

    framework: {
      main: R`==$y'+P(x)y=Q(x)$== 对 $y$、$y'$ 都是一次的，叫一阶线性方程。先解齐次 $y'+Py=0$ 得 $y=C\mathrm e^{-\int P\,\mathrm dx}$，再==常数变易==（把 $C$ 换成 $u(x)$）得通解公式 $$y=\mathrm e^{-\int P\,\mathrm dx}\left[\int Q\mathrm e^{\int P\,\mathrm dx}\,\mathrm dx+C\right].$$结构是==齐次通解 + 非齐次特解==。$y$ 的次数不对时==把 $x$ 当未知函数==试试；伯努利方程 $y'+Py=Qy^n$ ==令 $z=y^{1-n}$== 化成线性。`,
      nodes: [
        { id: "LIN", go: "p1", col: 0, row: 0, kind: "func", label: "一阶线性", sub: R`$y'+P(x)y=Q(x)$` },
        { id: "HOMO", go: "p2", col: 1, row: 0, kind: "build", label: "齐次通解", sub: R`$C\mathrm e^{-\int P\,\mathrm dx}$` },
        { id: "VAR", go: "p3", col: 2, row: 0, kind: "build", label: "常数变易", sub: R`$C\to u(x)$` },
        { id: "FORM", go: "p4", col: 2, row: 1, kind: "func", label: "通解公式", sub: "齐次通解 + 特解" },
        { id: "XFUN", go: "p5", col: 1, row: 1, kind: "prop", label: R`$x$ 当未知函数`, sub: R`$\frac{\mathrm dx}{\mathrm dy}+P(y)x=Q(y)$` },
        { id: "BER", go: "p6", col: 0, row: 1, kind: "map", label: "伯努利方程", sub: R`令 $z=y^{1-n}$` }
      ],
      edges: [
        { from: "LIN", to: "HOMO", label: "先令 Q=0" },
        { from: "HOMO", to: "VAR", label: "C 换成 u(x)" },
        { from: "VAR", to: "FORM", label: "积出 u" },
        { from: "XFUN", to: "FORM", label: "同一公式" },
        { from: "BER", to: "LIN", label: "化成" }
      ],
      keys: [
        { q: R`一阶线性方程的通解公式？`, a: R`$y'+P(x)y=Q(x)$ 的通解 ==$y=\mathrm e^{-\int P(x)\,\mathrm dx}\left[\int Q(x)\mathrm e^{\int P(x)\,\mathrm dx}\,\mathrm dx+C\right]$==，公式中的不定积分只取一个原函数（教材 p309 及脚注 p308）。` },
        { q: R`常数变易法的步骤？`, a: R`① 解齐次方程得 $y=C\mathrm e^{-\int P\,\mathrm dx}$；② ==把 $C$ 换成 $u(x)$==，代入原方程，消去后得 $u'=Q\mathrm e^{\int P\,\mathrm dx}$；③ 积分求 $u$ 再代回（教材 p309）。` },
        { q: R`伯努利方程怎样化成线性？`, a: R`$y'+Py=Qy^n$（$n\neq0,1$）两边除以 $y^n$，==令 $z=y^{1-n}$==，得 $z'+(1-n)Pz=(1-n)Q$（教材 p312–313）。` }
      ]
    },

    points: [
      {
        group: "一、线性方程",
        items: [
          {
            id: "p1", kind: "定义", name: "一阶线性方程", page: "教材 p308",
            body: R`方程 $$\frac{\mathrm dy}{\mathrm dx}+P(x)y=Q(x)$$叫做==一阶线性微分方程==（对未知函数 $y$ 及其导数是一次的）。$Q(x)\equiv0$ 时称为==齐次的==，$Q(x)\not\equiv0$ 时称为==非齐次的==。`,
            notes: [
              R`先==化成标准形==：$y'$ 的系数必须是 1。$xy'+2y=\sin x$ 要先除以 $x$：$P=\frac2x$，$Q=\frac{\sin x}x$`,
              R`$yy'+y^2=x$ 对 $y$ 不是线性；令 $z=y^2$ 后才是`
            ],
            quiz: R`$y'\cos x+y\sin x=1$ 的 $P$、$Q$ 是什么？`
          },
          {
            id: "p2", kind: "公式", name: "齐次线性方程的通解", page: "教材 p308–309",
            body: R`$y'+P(x)y=0$ 可分离变量：$\frac{\mathrm dy}y=-P(x)\,\mathrm dx$，通解 $$y=C\mathrm e^{-\int P(x)\,\mathrm dx}.$$`,
            notes: [
              R`这里 $\int P(x)\,\mathrm dx$ 表示 $P$ 的==某一个确定的原函数==，不再加常数（教材 p308 脚注）`
            ],
            quiz: R`$y'+\frac yx=0$ 的通解？`
          },
          {
            id: "p3", kind: "方法", name: "常数变易法", page: "教材 p309，例1 p309",
            body: R`把齐次通解中的 $C$ 换成未知函数 $u(x)$：令 $y=u\mathrm e^{-\int P\,\mathrm dx}$，代入原方程，含 $u$ 的两项抵消，得 $$u'=Q(x)\mathrm e^{\int P\,\mathrm dx}\Rightarrow u=\int Q\mathrm e^{\int P\,\mathrm dx}\,\mathrm dx+C.$$`,
            notes: [
              R`代入后==含 $u$ 的项一定抵消==，没抵消说明算错了`,
              R`教材例1：$y'-\frac{2y}{x+1}=(x+1)^{\frac52}$，通解 $y=(x+1)^2\left[\frac23(x+1)^{\frac32}+C\right]$`
            ],
            quiz: R`常数变易后 $u'$ 等于什么？`
          },
          {
            id: "p4", kind: "公式", name: "通解公式与解的结构", page: "教材 p309；张宇30讲 p383",
            body: R`$$y=\mathrm e^{-\int P\,\mathrm dx}\left[\int Q\mathrm e^{\int P\,\mathrm dx}\,\mathrm dx+C\right]=\underbrace{C\mathrm e^{-\int P\,\mathrm dx}}_{\text{齐次通解}}+\underbrace{\mathrm e^{-\int P\,\mathrm dx}\int Q\mathrm e^{\int P\,\mathrm dx}\,\mathrm dx}_{\text{非齐次特解}}.$$==一阶非齐次线性方程的通解 = 对应齐次方程的通解 + 非齐次方程的一个特解==。`,
            notes: [
              R`==$\mathrm e^{\int P\,\mathrm dx}$ 是积分因子==：方程两边乘它，左边变成 $\left(y\mathrm e^{\int P\,\mathrm dx}\right)'$，直接积分最快`,
              R`$\mathrm e^{\ln|x|}=|x|$，一般约定在 $x>0$ 上讨论，直接写 $x$`
            ],
            quiz: R`$xy'+2y=\sin x$ 的积分因子是什么？`
          },
          {
            id: "p5", kind: "方法", name: R`把 x 当未知函数的线性方程`, page: "教材 例3 p311",
            body: R`若 $\frac{\mathrm dy}{\mathrm dx}=\frac1{x+y}$ 之类对 $y$ 不是线性，倒过来 $$\frac{\mathrm dx}{\mathrm dy}=x+y$$却是 $x$ 关于 $y$ 的一阶线性方程 $x'-x=y$，用同一个公式（$x$ 与 $y$ 对调）。`,
            notes: [
              R`信号：方程里 ==$x$ 是一次的而 $y$ 次数高==，如 $\frac{\mathrm dy}{\mathrm dx}=\frac y{x+y^4}$`,
              R`教材例3 也可以令 $u=x+y$ 化为可分离（见 7.2）`
            ],
            quiz: R`$y\,\mathrm dx+(x-3y^2)\,\mathrm dy=0$ 该把谁当未知函数？`
          }
        ]
      },
      {
        group: "二、伯努利方程",
        items: [
          {
            id: "p6", kind: "方法", name: "伯努利方程", page: "教材 p312–313，例4 p313",
            body: R`$$\frac{\mathrm dy}{\mathrm dx}+P(x)y=Q(x)y^n\quad(n\neq0,1)$$叫伯努利方程。两端除以 $y^n$：$y^{-n}y'+Py^{1-n}=Q$，==令 $z=y^{1-n}$==，$z'=(1-n)y^{-n}y'$，得线性方程 $$z'+(1-n)P(x)z=(1-n)Q(x).$$`,
            notes: [
              R`$n>0$ 时 $y=0$ 也是解`,
              R`教材例4：$y'+\frac yx=a(\ln x)y^2$，$z=y^{-1}$，通解 $yx\left[C-\frac a2(\ln x)^2\right]=1$`,
              R`教材标 *，数一要求`
            ],
            quiz: R`$xy'+y=2\sqrt{xy}$ 是伯努利方程吗？$n$ 等于几？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "一阶线性：套通解公式", level: "期末",
        signal: R`能整理成 $y'+P(x)y=Q(x)$`,
        example: { q: R`求方程 $\dfrac{\mathrm dy}{\mathrm dx}-\dfrac{2y}{x+1}=(x+1)^{\frac52}$ 的通解。`, src: "教材 例1 p309" },
        idea: {
          key: R`标准形下读出 $P$、$Q$，先算 ==$\mathrm e^{\int P\,\mathrm dx}$==，再代公式。`,
          how: [R`++化标准形++ 读出 $P$、$Q$`, R`++算积分因子++ $\mathrm e^{\int P\,\mathrm dx}$`, R`++代公式++`],
          refs: [{ src: "教材 p309", text: R`便得非齐次线性方程(4-1)的通解 $y=\mathrm e^{-\int P(x)\mathrm dx}\left[\int Q(x)\mathrm e^{\int P(x)\mathrm dx}\mathrm dx+C\right]$.` }]
        },
        think: R`$P=-\frac2{x+1}$，$\int P\,\mathrm dx=-2\ln(x+1)$。`,
        first: R`$\mathrm e^{\int P\,\mathrm dx}=(x+1)^{-2}$，$\mathrm e^{-\int P\,\mathrm dx}=(x+1)^2$`,
        steps: [
          R`++积分++：$\int(x+1)^{\frac52}(x+1)^{-2}\,\mathrm dx=\int(x+1)^{\frac12}\,\mathrm dx=\dfrac23(x+1)^{\frac32}$`,
          R`**++下结论++** $y=(x+1)^2\left[\dfrac23(x+1)^{\frac32}+C\right]$`
        ],
        pitfall: R`!!$P$ 的符号读错!!：方程是 $y'-\frac{2y}{x+1}$，$P=-\frac2{x+1}$，不是 $+\frac2{x+1}$`,
        practice: "教材 习题7-4 第1题（p313）；武忠祥严选题 填空7（p55）；吉米【1224】–【1236】"
      },
      {
        id: "t2", name: "一阶线性：求特解", level: "期末",
        signal: R`线性方程附初值条件，$y'$ 前有系数`,
        example: { q: R`求方程 $xy'+2y=\sin x$ 满足条件 $y|_{x=\pi}=\dfrac1\pi$ 的特解。`, src: "武忠祥严选题 第7章 填空8 p55（答案 p62）" },
        idea: {
          key: R`==先除以 $x$ 化标准形==；积分因子 $x^2$，两边乘后左边是 $(x^2y)'$。`,
          how: [R`++标准形++ $y'+\frac2xy=\frac{\sin x}x$`, R`++乘积分因子++ $x^2$`, R`++积分并代初值++`],
          refs: [{ src: "武忠祥严选题 p62", text: R`$y=\frac1{x^2}(\sin x-x\cos x)$` }]
        },
        think: R`$\mathrm e^{\int\frac2x\,\mathrm dx}=x^2$。`,
        first: R`$(x^2y)'=x\sin x$`,
        steps: [
          R`++积分++：$x^2y=\sin x-x\cos x+C$`,
          R`++代初值++：$\pi^2\cdot\dfrac1\pi=0+\pi+C$，$C=0$`,
          R`**++下结论++** $y=\dfrac{\sin x-x\cos x}{x^2}$`
        ],
        pitfall: R`!!不化标准形就读 $P=2$!!`,
        practice: "教材 习题7-4 第2、3题（p313–314）；张宇30讲 例15.7（p384）"
      },
      {
        id: "t3", name: R`对 y 不线性：把 x 当未知函数`, level: "期末",
        signal: R`$\frac{\mathrm dy}{\mathrm dx}=\frac{\ldots}{x+y^k}$，==$x$ 只出现一次方==`,
        example: { q: R`求方程 $\dfrac{\mathrm dy}{\mathrm dx}=\dfrac y{x+y^4}$ 的通解。`, src: "武忠祥严选题 第7章 解答3 p58（答案 p62）" },
        idea: {
          key: R`倒过来 ==$\frac{\mathrm dx}{\mathrm dy}=\frac xy+y^3$==，是 $x$ 关于 $y$ 的一阶线性方程。`,
          how: [R`++倒置++ 写成 $x'-\frac1yx=y^3$`, R`++积分因子++ $\mathrm e^{-\int\frac1y\,\mathrm dy}=\frac1y$`, R`++积分++`],
          refs: [{ src: "教材 p311", text: R`若把所给方程变形为 $\frac{\mathrm dx}{\mathrm dy}=x+y$，即为一阶线性方程` }]
        },
        think: R`乘 $\frac1y$ 后左边是 $\left(\frac xy\right)'$。`,
        first: R`$\left(\dfrac xy\right)'=y^2$`,
        steps: [
          R`++积分++：$\dfrac xy=\dfrac{y^3}3+C$`,
          R`**++下结论++** $x=y\left(\dfrac13y^3+C\right)$`
        ],
        pitfall: R`硬当 $y$ 的方程做，!!既不是线性也不是齐次，做不下去!!`,
        practice: "教材 例3（p311）；张宇30讲 例15.8（p385）"
      },
      {
        id: "t4", name: R`伯努利方程：令 z = y^(1−n)`, level: "期末",
        signal: R`$y'+P(x)y=Q(x)y^n$，右边多一个 $y$ 的幂`,
        example: { q: R`求方程 $\dfrac{\mathrm dy}{\mathrm dx}+\dfrac yx=a(\ln x)y^2$ 的通解。`, src: "教材 例4 p313（教材标 *）" },
        idea: {
          key: R`$n=2$，两边除以 $y^2$，==令 $z=y^{-1}$==，$z'=-y^{-2}y'$。`,
          how: [R`++除以 $y^n$++`, R`++换元++ $z=y^{1-n}$`, R`++解线性方程++`, R`++回代++`],
          refs: [{ src: "教材 p313", text: R`求出这方程的通解后，以 $y^{1-n}$ 代换 $z$ 便得到伯努利方程的通解.` }]
        },
        think: R`$-z'+\frac1xz=a\ln x$，即 $z'-\frac zx=-a\ln x$。`,
        first: R`$z'-\dfrac1xz=-a\ln x$，积分因子 $\dfrac1x$`,
        steps: [
          R`++积分++：$\left(\dfrac zx\right)'=-\dfrac{a\ln x}x$，$\dfrac zx=C-\dfrac a2(\ln x)^2$`,
          R`**++下结论++** $yx\left[C-\dfrac a2(\ln x)^2\right]=1$`
        ],
        pitfall: R`!!$z'=(1-n)y^{-n}y'$ 的系数 $1-n$ 漏乘!!，$P$、$Q$ 都要乘 $(1-n)$`,
        practice: "教材 习题7-4 第8题（p314）；武忠祥严选题 填空6（p55）；吉米【1237】–【1239】"
      },
      {
        id: "t5", name: "积分方程：求导化成线性方程", level: "拔高",
        signal: R`未知函数在变限积分里：$\int_0^xg(f(t))\,\mathrm dt=h(f(x))$`,
        example: { q: R`设 $f(x)$ 连续且满足 $\int_0^x[2f(t)-1]\,\mathrm dt=f(x)-1$，求 $f(x)$。`, src: "武忠祥严选题 第7章 解答12 p60（答案 p62）" },
        idea: {
          key: R`==两边求导得微分方程==；==令 $x=0$ 得初值条件==（变限积分在 0 处为 0）。`,
          how: [R`++求导++`, R`++找初值++ 代 $x=0$`, R`++解线性方程++`],
          refs: [{ src: "武忠祥讲义 题型二 例1 p162", text: R`由题设可知 $f(0)=0$，则 $C=-1$ 故 $f(x)=1-\mathrm e^x$` }]
        },
        think: R`$f$ 连续，右边 $f(x)-1$ 等于可导的变限积分，所以 $f$ 可导。`,
        first: R`求导：$2f(x)-1=f'(x)$；令 $x=0$：$0=f(0)-1$，$f(0)=1$`,
        steps: [
          R`++解方程++：$f'-2f=-1$，$f=\dfrac12+C\mathrm e^{2x}$`,
          R`++代初值++：$C=\dfrac12$`,
          R`**++下结论++** $f(x)=\dfrac12\left(1+\mathrm e^{2x}\right)$`
        ],
        pitfall: R`!!只求导不找初值!!，结果多一个任意常数`,
        practice: "武忠祥讲义 题型二 例1（p162）、例2、例3（p163）；武忠祥严选题 解答9、11（p59–60）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$xy'+2y=\sin x$ 中 $P=2$，$Q=\sin x$`, why: R`通解公式要求 $y'$ 的系数是 1`, right: R`先除以 $x$：$P=\frac2x$，$Q=\frac{\sin x}x$`, test: R`$(x^2+1)y'+2xy=1$ 的 $P$、$Q$？`, ans: R`$P=\frac{2x}{x^2+1}$，$Q=\frac1{x^2+1}$`, link: "题型 2、知识点 1" },
      { id: "e2", wrong: R`通解公式里 $\int P\,\mathrm dx$ 每次都加 $C$，结果出现好几个常数`, why: R`公式里的不定积分只取一个原函数，任意常数只在方括号里加一次`, right: R`$y=\mathrm e^{-\int P\,\mathrm dx}\left[\int Q\mathrm e^{\int P\,\mathrm dx}\,\mathrm dx+C\right]$，只有一个 $C$（教材 p308 脚注）`, test: R`$y'+y=1$ 的通解？`, ans: R`$y=1+C\mathrm e^{-x}$`, link: "知识点 2、知识点 4" },
      { id: "e3", wrong: R`伯努利 $y'+Py=Qy^n$ 令 $z=y^{1-n}$ 后得 $z'+Pz=Q$`, why: R`$z'=(1-n)y^{-n}y'$，两边要乘 $(1-n)$`, right: R`$z'+(1-n)Pz=(1-n)Q$（教材 p312–313）`, test: R`$y'-y=y^3$ 令 $z=y^{-2}$ 后方程？`, ans: R`$z'+2z=-2$`, link: "题型 4、知识点 6" }
    ]
  });
})();
