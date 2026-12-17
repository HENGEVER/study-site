/*
类型: 章末
标题: 高等数学 第12章 无穷级数 —— 章末考研提升
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-17
更新日期: 2026-12-17
状态: 完成

下册 = 同济第八版下册（转换稿页码标记在每页开头）。12.5–12.8（应用、一致收敛、傅里叶）期末不考或可跳，不做网页。
武忠祥 = 武忠祥高等数学辅导讲义（强化）第7章（转换稿页码标记在页末）：审敛准则 p220–221；题型一 正项 例1(4) p222，例3 p223；
题型二 交错 例1(2) p224–225；题型四 证明 例3 p229，例5 p230，例6 p230–231；幂级数求和 题型三 例4 p242–243，例5 p243。
严选题 = 武忠祥基础篇严选题 第10章（选择1–3 p83，4–6 p84，10 p86；填空1 p87，12 p89；解答10 p92；答案 p93–94）。
恆期末只用武忠祥，张宇的书不列页码。所有结果都用 mpmath 或 sympy 验算过。
*/
(function () {
  const R = String.raw;
  KB.addChapterEnd({
    chapter: 12,
    pages: "武忠祥 第7章 p219–243；严选题 第10章 p83–94",
    sources: [
      "武忠祥 第7章 题型一 例1(4)、例3（p222–223），题型二 例1(2)（p224–225），题型四 例3、例5、例6（p229–231），题型三 例4、例5（p242–243）",
      "严选题 第10章 选择1、3、4、6、10，填空1、12，解答10（p83–92，答案 p93–94）",
      "下册 总习题十二 第7(2)、10、11(2)题（p314，答案 p343）"
    ],
    updated: "2026-12-17",

    mindmap: {
      title: "全章思维导图",
      main: R`一条主线：==级数 = 部分和的极限==。常数项级数先看 ==$u_n\to0$==，再按类型判敛（12.1–12.2）：正项用==比较、比值、根值==，交错用==莱布尼茨==，任意项先看==绝对收敛==。幂级数先求==收敛半径、端点单独判==（12.3），再用==逐项求导、逐项积分==和==五个基本展开式==在"函数"和"级数"之间来回转（12.3–12.4）。期末大题固定是==收敛域 + 和函数==。`,
      root: "第十二章 无穷级数",
      go: "12.1",
      branches: [
        { label: "常数项级数", go: "12.1", kids: [
          { label: "12.1 概念和性质", go: "12.1", kids: [
            { label: "等比级数", go: "12.1:p2" },
            { label: "必要条件", go: "12.1:p7" }
          ] },
          { label: "12.2 审敛法", go: "12.2", kids: [
            { label: "比较 · p 级数", go: "12.2:p2" },
            { label: "比值 · 根值", go: "12.2:p5" },
            { label: "莱布尼茨", go: "12.2:p8" },
            { label: "绝对 / 条件收敛", go: "12.2:p9" }
          ] }
        ] },
        { label: "幂级数", go: "12.3", kids: [
          { label: "12.3 幂级数", go: "12.3", kids: [
            { label: "阿贝尔定理", go: "12.3:p3" },
            { label: "收敛半径", go: "12.3:p5" },
            { label: "逐项求导积分", go: "12.3:p8" }
          ] },
          { label: "12.4 展开成幂级数", go: "12.4", kids: [
            { label: "五个基本展开式", go: "12.4:p4" },
            { label: "间接展开法", go: "12.4:p6" },
            { label: "求 f⁽ⁿ⁾(0)", go: "12.4:p8" }
          ] }
        ] },
        { label: "考研提升（本页）", go: "b1", kids: [
          { label: "① 判敛的难点", go: "b1" },
          { label: "② 和函数的难点", go: "b2" },
          { label: "③ 证明题", go: "b3" }
        ] }
      ]
    },

    sectionLinks: {
      "12.1": ["t4"],
      "12.2": ["t1", "t2", "t3", "t4", "t5", "t6"],
      "12.3": ["t7", "t8"],
      "12.4": ["t8"]
    },

    blocks: [
      { id: "b1", name: "① 判敛的难点" },
      { id: "b2", name: "② 和函数的难点" },
      { id: "b3", name: "③ 证明题" }
    ],

    framework: {
      title: "考研题型板块",
      main: R`三个板块：①一般项含 ==$\ln n$、指数里有 $n$、$\sin(\pi\sqrt{\cdots})$== 时，常规比较法不够，要用==积分判别法、泰勒定阶、凑出 $(-1)^n$==；②和函数不是现成形式时，用==递推关系建方程==，或者先把 $a_n$ 算出来再==构造幂级数==；③证明题的套路是==找一个收敛的标尺去压 $|u_n|$==：压缩映射压成等比级数，泰勒公式压成 $\frac1{n^2}$。`,
      nodes: [
        { id: "B1", go: "b1", col: 0, row: 0, kind: "map", label: "① 判敛的难点", sub: "积分判别 · 泰勒定阶" },
        { id: "B2", go: "b2", col: 1, row: 0, kind: "func", label: "② 和函数的难点", sub: "递推建方程 · 先算 aₙ" },
        { id: "B3", go: "b3", col: 2, row: 0, kind: "func", label: "③ 证明题", sub: "找标尺压 |uₙ|" }
      ],
      edges: [
        { from: "B1", to: "B2", label: "先判敛再求和" },
        { from: "B2", to: "B3", label: "放缩的思路" }
      ],
      keys: [
        { q: R`$\sum\frac1{n\ln^pn}$ 为什么比较法判不了？`, a: R`它比任何 $\frac1{n^{1+\varepsilon}}$ 都大、比 $\frac1n$ 小，夹在 $p$ 级数的缝里。要用==积分判别法==：与 $\int_2^{+\infty}\frac{\mathrm dx}{x\ln^px}$ 同敛散，==$p>1$ 收敛，$p\leqslant1$ 发散==（武忠祥 题型一 例1(4) p222）。` },
        { q: R`看到 $\sin(n\pi+\cdots)$ 或 $\sin(\pi\sqrt{n^2+a^2})$ 想到什么？`, a: R`==减掉 $n\pi$ 凑出 $(-1)^n$==：$\sin(n\pi+\theta)=(-1)^n\sin\theta$，变成交错级数，再分别判绝对收敛和莱布尼茨（武忠祥 题型二 例1(2) p224）。` },
        { q: R`证明题"证明 $\sum u_n$ 绝对收敛"一般怎么下手？`, a: R`==找一个收敛的正项级数压住 $|u_n|$==：递推 $u_n=f(u_{n-1})$ 且 $|f'|\leqslant h<1$ 时压成 $h^n$；给了 $f(0)=f'(0)=0$ 时用泰勒压成 $\frac M{n^2}$（武忠祥 题型四 p229–231）。` }
      ]
    },

    points: [
      {
        group: "〇 全章主干",
        items: [
          {
            id: "p1", kind: "方法", name: "判敛总流程", page: "武忠祥 p220–221；下册 p248–257",
            body: R`①先看 ==$u_n\to0$==，不趋于 0 直接发散；②正项级数：==一般项能定阶就比 $p$ 级数==（等价无穷小、泰勒），有阶乘、$a^n$ 用==比值==，整体是 $n$ 次方用==根值==，含 $\ln n$ 且比不出来用==积分判别法==；③交错级数用==莱布尼茨==，单调性用导数证；④任意项先判 ==$\sum|u_n|$==，收敛就绝对收敛，否则再判原级数。`,
            notes: [R`绝对收敛 ± 条件收敛 = 条件收敛；绝对 ± 绝对 = 绝对（武忠祥 题型三 例3 注 p226）`, R`比值、根值判出 $\sum|u_n|$ 发散时，原级数也发散（因为 $u_n\not\to0$）`],
            quiz: R`$\sum\frac{1+(-1)^nn}{n^2}$ 是绝对收敛、条件收敛还是发散？`
          },
          {
            id: "p2", kind: "方法", name: "收敛域与和函数总流程", page: "武忠祥 p235–243；下册 p262–277",
            body: R`①求 ==$R$==（缺项、带 $x-x_0$ 的对通项用比值法）；②==端点代进去单独判==；③求和函数：系数有 $\frac1n$ 型先==求导==再积分，系数有 $n$ 型先==积分==再求导，最后化成 ==$\frac1{1-x}$、$\mathrm e^x$、$\ln(1+x)$== 等基本和；④==$x=0$ 单独写==，端点处的值用和函数在端点的==单侧连续性==。`,
            notes: [R`逐项求导、积分不改变收敛半径，但端点的敛散性可能变`, R`求数项级数 $\sum a_nb^n$ 的和：构造 $\sum a_nx^n$，求出 $S(x)$ 后代 $x=b$`],
            quiz: R`$S(x)=\sum\frac{x^n}{n}$ 在 $x=0$ 处等于多少？$-\frac{\ln(1-x)}x$ 这种写法在 $x=0$ 处要怎么补？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", block: "b1", tag: "研", name: "含 ln n 的正项级数：积分判别法",
        signal: R`一般项形如 $\frac1{n\ln^pn}$、$\frac1{n\ln n\ln\ln n}$，比较法夹不住`,
        example: { q: R`判定 $\sum\limits_{n=2}^\infty\dfrac1{n\ln^pn}$（$p>0$）的敛散性。`, src: "武忠祥 题型一 例1(4)（p222）" },
        idea: {
          key: R`$f(x)=\frac1{x\ln^px}$ 在 $[2,+\infty)$ 上==非负、连续、单调减==，级数与 ==$\int_2^{+\infty}f(x)\,\mathrm dx$ 同敛散==；令 $t=\ln x$ 化成 $\int\frac{\mathrm dt}{t^p}$。`,
          how: [R`++验条件++ 非负、单调减`, R`++换成反常积分++`, R`++换元++ $t=\ln x$`, R`++按 $p$ 下结论++`],
          refs: [{ src: "武忠祥 p222", text: R`则原级数在 $p > 1$ 时收敛，在 $p \leqslant 1$ 时发散.` }]
        },
        think: R`下册没有积分判别法，武忠祥 p221 有；期末遇到 $\frac1{n\ln n}$ 也可以说"与 $\int\frac{\mathrm dx}{x\ln x}$ 同敛散"。`,
        first: R`$\int_2^{+\infty}\dfrac{\mathrm dx}{x\ln^px}\overset{t=\ln x}{=}\int_{\ln2}^{+\infty}\dfrac{\mathrm dt}{t^p}$`,
        steps: [
          R`++反常积分++：$p>1$ 收敛，$p\leqslant1$ 发散`,
          R`**++下结论++** $p>1$ 时级数收敛，$0<p\leqslant1$ 时发散`
        ],
        pitfall: R`!!用比值法!!：$\frac{u_{n+1}}{u_n}\to1$，什么也判不出；!!和 $\frac1n$ 比得 $\frac1{n\ln^pn}<\frac1n$!!，小于发散级数推不出任何结论`,
        practice: "严选题 选择3（p83）；武忠祥 p221 积分判别法"
      },
      {
        id: "t2", block: "b1", tag: "研", name: "指数里含 n：先求指数的极限再放缩",
        signal: R`已知 $\lim n^{g(n)}u_n=1$，或一般项是 $\frac1{n^{g(n)}}$、$3^{-\alpha\ln n}$ 这类`,
        example: { q: R`设 $\lim\limits_{n\to\infty}n^{2n\sin\frac1n}\cdot u_n=1$，试讨论级数 $\sum\limits_{n=1}^\infty u_n$ 的敛散性。`, src: "武忠祥 题型一 例3（p223）" },
        idea: {
          key: R`极限形式比较：$\sum u_n$ 与 $\sum\frac1{n^{2n\sin\frac1n}}$ ==同敛散==；指数 ==$2n\sin\frac1n\to2$==，$n$ 充分大时 ==$>\frac32$==，压成 $\frac1{n^{3/2}}$。`,
          how: [R`++极限比较++ 换成 $\frac1{n^{g(n)}}$`, R`++求指数极限++`, R`++取中间数放缩++`, R`++比 $p$ 级数++`],
          refs: [{ src: "武忠祥 p223", text: R`而 $\lim_{n\to \infty}\left(2n\sin \frac{1}{n}\right) = 2$ ，则当 $n$ 充分大时有 $2n\sin \frac{1}{n} >\frac{3}{2}$` }]
        },
        think: R`指数极限是 2，不能直接说"就是 $\frac1{n^2}$"，要取一个介于 1 和 2 之间的数（如 $\frac32$）放缩。`,
        first: R`$\lim n^{2n\sin\frac1n}u_n=1>0\Rightarrow$ $n$ 充分大时 $u_n>0$，且 $\sum u_n$ 与 $\sum\dfrac1{n^{2n\sin\frac1n}}$ 同敛散`,
        steps: [
          R`++放缩++：$n$ 充分大时 $2n\sin\frac1n>\frac32$，所以 $\dfrac1{n^{2n\sin\frac1n}}<\dfrac1{n^{3/2}}$`,
          R`**++下结论++** $\sum\frac1{n^{3/2}}$ 收敛，所以 $\sum u_n$ 收敛`
        ],
        pitfall: R`!!没说 $u_n>0$ 就用比较法!!：先由极限为正推出 $n$ 充分大时 $u_n>0$；!!$3^{-\alpha\ln n}$ 不会化!!：$3^{-\alpha\ln n}=n^{-\alpha\ln3}$`,
        practice: "严选题 选择4（p84）；武忠祥 题型一 例2(2)（p222）"
      },
      {
        id: "t3", block: "b1", tag: "研", name: "sin(π√(n²+a²))：减掉 nπ 凑出交错级数",
        signal: R`$\sin(n\pi+\theta_n)$、$\sin(\pi\sqrt{n^2+a^2})$、$\sin\frac{n^3\pi}{n^2+1}$，表面看不出正负`,
        example: { q: R`判定 $\sum\limits_{n=1}^\infty\sin\left(\pi\sqrt{n^2+a^2}\right)$（$a\neq0$）的敛散性。`, src: "武忠祥 题型二 例1(2)（p224）" },
        idea: {
          key: R`==$\sin(n\pi+\theta)=(-1)^n\sin\theta$==；$\pi\sqrt{n^2+a^2}-n\pi=\frac{a^2\pi}{\sqrt{n^2+a^2}+n}\to0$（==分子有理化==），得到交错级数。`,
          how: [R`++拆出 $n\pi$++`, R`++有理化++ 求剩下的角`, R`++莱布尼茨++ 判收敛`, R`++取绝对值++ 和 $\frac1n$ 比，判是不是绝对收敛`],
          refs: [{ src: "武忠祥 p224", text: R`$= (- 1) ^ {n} \sin \frac {a ^ {2} \pi}{\sqrt {n ^ {2} + a ^ {2}} + n}$` }]
        },
        think: R`$\sin\frac{a^2\pi}{\sqrt{n^2+a^2}+n}\sim\frac{a^2\pi}{2n}$，所以取绝对值后发散。`,
        first: R`$\sin\left(\pi\sqrt{n^2+a^2}\right)=(-1)^n\sin\dfrac{a^2\pi}{\sqrt{n^2+a^2}+n}$`,
        steps: [
          R`++莱布尼茨++：$\sin\frac{a^2\pi}{\sqrt{n^2+a^2}+n}$ 从某项起单调减且趋于 0，级数收敛`,
          R`++绝对值++：$\sim\frac{a^2\pi}{2n}$，$\sum\frac1n$ 发散`,
          R`**++下结论++** 原级数条件收敛`
        ],
        pitfall: R`!!看到 $\sin$ 就用 $|\sin|\leqslant1$ 放缩!!：$\sum1$ 发散，放缩失效；要先把 $(-1)^n$ 拆出来`,
        practice: "严选题 选择3（p83）；武忠祥 题型二 例1 注（p225）"
      },
      {
        id: "t4", block: "b3", tag: "研", name: "递推数列 uₙ = f(uₙ₋₁)：中值定理压成等比级数",
        signal: R`给了 $|f'(x)|\leqslant h<1$ 和 $u_n=f(u_{n-1})$，证明 $\sum(u_{n+1}-u_n)$ 绝对收敛`,
        example: { q: R`设 $f(x)$ 在 $[a,b]$ 上可导，且 $|f'(x)|\leqslant h<1$，对一切 $x\in[a,b]$，有 $a\leqslant f(x)\leqslant b$，令 $u_n=f(u_{n-1})$（$n=1,2,\cdots$），其中 $u_0\in[a,b]$，证明：$\sum\limits_{n=1}^\infty(u_{n+1}-u_n)$ 绝对收敛。`, src: "武忠祥 题型四 例3（p229）" },
        idea: {
          key: R`==拉格朗日中值定理==：$|u_{n+1}-u_n|=|f'(\xi)||u_n-u_{n-1}|\leqslant h|u_n-u_{n-1}|$，==反复用==得 $\leqslant h^n|u_1-u_0|$，与等比级数比较。`,
          how: [R`++中值定理++ 写出相邻两项的关系`, R`++递推++ 到 $h^n$`, R`++比较++ 等比级数 $\sum h^n$`],
          refs: [{ src: "武忠祥 p229", text: R`而级数 $\sum_{n=1}^{\infty} h^n$ 收敛, 则级数 $\sum_{n=1}^{\infty} (u_{n+1} - u_n)$ 绝对收敛.` }]
        },
        think: R`条件 $a\leqslant f(x)\leqslant b$ 保证每个 $u_n$ 都在 $[a,b]$ 里，中值定理才能用。`,
        first: R`$|u_{n+1}-u_n|=|f(u_n)-f(u_{n-1})|=|f'(\xi_n)||u_n-u_{n-1}|\leqslant h|u_n-u_{n-1}|$`,
        steps: [
          R`++递推++：$|u_{n+1}-u_n|\leqslant h^2|u_{n-1}-u_{n-2}|\leqslant\cdots\leqslant h^n|u_1-u_0|$`,
          R`++比较++：$0\leqslant h<1$，$\sum h^n$ 收敛`,
          R`**++下结论++** $\sum|u_{n+1}-u_n|$ 收敛，即原级数绝对收敛`
        ],
        pitfall: R`!!只证 $u_n$ 收敛就说级数收敛!!：这里要的是==绝对==收敛，必须压 $|u_{n+1}-u_n|$；顺带一提，$\sum(u_{n+1}-u_n)$ 收敛等价于 $\{u_n\}$ 收敛（12.1 题型 6）`,
        practice: "武忠祥 题型四 例3 注（p229）、例4（p229–230）"
      },
      {
        id: "t5", block: "b3", tag: "研", name: "f(1/n) 型：泰勒公式压成 1/n²",
        signal: R`$\sum f\left(\frac1n\right)$，已知 $\lim\limits_{x\to0}\frac{f(x)}x=0$ 和 $f''$ 连续`,
        example: { q: R`设 $f(x)$ 在点 $x=0$ 的某邻域内具有二阶连续导数，且 $\lim\limits_{x\to0}\dfrac{f(x)}x=0$，证明：级数 $\sum\limits_{n=1}^\infty f\left(\dfrac1n\right)$ 绝对收敛。`, src: "武忠祥 题型四 例6（p230–231）" },
        idea: {
          key: R`由条件得 ==$f(0)=0$，$f'(0)=0$==，泰勒展开到二阶：$f(x)=\frac{f''(\theta x)}2x^2$，$f''$ 连续所以==有界==，$|f(\frac1n)|\leqslant\frac M2\cdot\frac1{n^2}$。`,
          how: [R`++挖条件++ $f(0)$、$f'(0)$`, R`++泰勒++ 拉格朗日余项`, R`++有界++ 闭区间上连续`, R`++比较++ $\frac1{n^2}$`],
          refs: [{ src: "武忠祥 p230", text: R`令 $x = \frac{1}{n}$ ，当 $n$ 充分大时，有 $\left|f\left(\frac{1}{n}\right)\right| \leqslant \frac{M}{2} \frac{1}{n^2}$` }]
        },
        think: R`也可以用洛必达：$\lim\frac{f(x)}{x^2}=\frac{f''(0)}2$，于是 $\frac{|f(1/n)|}{1/n^2}\to\frac{|f''(0)|}2$，极限形式比较（武忠祥 方法二 p230–231）。`,
        first: R`$\lim\limits_{x\to0}\dfrac{f(x)}x=0\Rightarrow f(0)=0$，$f'(0)=\lim\limits_{x\to0}\dfrac{f(x)-f(0)}x=0$`,
        steps: [
          R`++泰勒++：$f(x)=\dfrac{f''(\theta x)}{2}x^2$（$0<\theta<1$）`,
          R`++有界++：$f''$ 在 $[-\delta,\delta]$ 上连续，$|f''|\leqslant M$`,
          R`**++下结论++** $n$ 充分大时 $\left|f\left(\frac1n\right)\right|\leqslant\dfrac M2\cdot\dfrac1{n^2}$，$\sum f\left(\frac1n\right)$ 绝对收敛`
        ],
        pitfall: R`!!只由 $f(x)=o(x)$ 就说收敛!!：$f(\frac1n)=o(\frac1n)$ 不能推出 $\sum$ 收敛（如 $\frac1{n\ln n}$），必须用到二阶导数把阶提到 $\frac1{n^2}$`,
        practice: "严选题 选择1（p83，ab 用不等式压）；武忠祥 题型四 例2（p229）"
      },
      {
        id: "t6", block: "b3", tag: "研", name: "方程的根 xₙ 构成级数：先估计 xₙ 的大小",
        signal: R`$x_n$ 是方程 $x^n+nx-1=0$ 之类的正根，问 $\sum x_n^\alpha$ 是否收敛`,
        example: { q: R`设有方程 $x^n+nx-1=0$，其中 $n$ 为正整数，证明此方程存在唯一正实根 $x_n$，并证明：当 $\alpha>1$ 时，级数 $\sum\limits_{n=1}^\infty x_n^\alpha$ 收敛。`, src: "武忠祥 题型四 例5（p230）" },
        idea: {
          key: R`存在唯一用==零点定理 + 单调性==；再由方程本身==解出 $x_n=\frac{1-x_n^n}n<\frac1n$==，与 $p$ 级数比较。`,
          how: [R`++单调性++ 求导`, R`++零点定理++ $f_n(0)<0<f_n(1)$`, R`++用方程估计 $x_n$++`, R`++比较++ $\frac1{n^\alpha}$`],
          refs: [{ src: "武忠祥 p230", text: R`$0 < x _ {n} = \frac {1 - x _ {n} ^ {n}}{n} < \frac {1}{n} \Rightarrow 0 < x _ {n} ^ {\alpha} < \frac {1}{n ^ {\alpha}}$` }]
        },
        think: R`根解不出来，但方程本身就是 $x_n$ 满足的等式，可以拿来估计大小。`,
        first: R`$f_n(x)=x^n+nx-1$，$x>0$ 时 $f_n'(x)=nx^{n-1}+n>0$；$f_n(0)=-1<0$，$f_n(1)=n>0$，所以有唯一正根 $x_n\in(0,1)$`,
        steps: [
          R`++估计++：$nx_n=1-x_n^n<1$，所以 $0<x_n<\frac1n$`,
          R`**++下结论++** $0<x_n^\alpha<\dfrac1{n^\alpha}$，$\alpha>1$ 时 $\sum\frac1{n^\alpha}$ 收敛，故 $\sum x_n^\alpha$ 收敛`
        ],
        pitfall: R`!!只证存在不证唯一!!：题目说"唯一"，单调性那一步不能省`,
        practice: "武忠祥 题型四 例5（p230）"
      },
      {
        id: "t7", block: "b2", tag: "研", name: "系数满足递推：用递推关系建和函数的方程",
        signal: R`$a_{n+1}=a_n+a_{n-1}$ 或 $a_n=\frac{-1}{(n-1)(n-2)}a_{n-2}$ 这类递推，求 $\sum a_nx^n$ 的和函数`,
        example: { q: R`设 $a_1=a_2=1$，$a_{n+1}=a_n+a_{n-1}$（$n=2,3,\cdots$），试证：$\sum\limits_{n=1}^\infty a_nx^{n-1}$ 在 $|x|<\frac12$ 处必收敛，并求其和函数。`, src: "武忠祥 题型三 例5（p243）" },
        idea: {
          key: R`收敛性：$a_n<2^{n-2}$，用==等比级数压==；和函数：把 $S(x)$ 前两项单独写，其余项用递推拆开，==重新凑成 $S(x)$==，得到关于 $S$ 的==代数方程==（或微分方程）。`,
          how: [R`++估计 $a_n$++ 证收敛`, R`++拆前几项++`, R`++代递推++ 凑出 $S(x)$`, R`++解方程++`],
          refs: [{ src: "武忠祥 p243", text: R`则 $S(x) = \frac{1}{1 - x - x^2}, |x| < \frac{1}{2}$ .` }]
        },
        think: R`$\sum_{n\geqslant2}a_nx^n=x[S(x)-a_1]$，$\sum_{n\geqslant2}a_{n-1}x^n=x^2S(x)$，下标对齐是关键。`,
        first: R`$S(x)=1+x+\sum\limits_{n=2}^\infty a_{n+1}x^n=1+x+\sum\limits_{n=2}^\infty(a_n+a_{n-1})x^n$`,
        steps: [
          R`++凑 $S$++：$=1+x+x[S(x)-1]+x^2S(x)=1+(x+x^2)S(x)$`,
          R`**++下结论++** $S(x)=\dfrac1{1-x-x^2}$，$|x|<\frac12$`
        ],
        pitfall: R`!!下标没对齐!!：$\sum_{n\geqslant2}a_nx^n$ 少了 $a_1x$ 这一项，要写成 $x[S(x)-a_1]$`,
        practice: "下册 总习题十二 第10题（p314，答案 x cos x）；武忠祥 题型三 例5 注（p243）"
      },
      {
        id: "t8", block: "b2", tag: "研", name: "先算出 aₙ 再求和：积分型系数",
        signal: R`$a_n=\int_0^{n\pi}x|\sin x|\,\mathrm dx$ 之类给出系数，求 $\sum\frac{a_n}{2^n}$`,
        example: { q: R`设 $a_n=\int_0^{n\pi}x|\sin x|\,\mathrm dx$（$n=1,2,\cdots$），求极限 $\lim\limits_{n\to\infty}\left(\dfrac{a_1}2+\dfrac{a_2}{2^2}+\cdots+\dfrac{a_n}{2^n}\right)$。`, src: "武忠祥 题型三 例4（p242–243）" },
        idea: {
          key: R`先用==区间再现 $x=n\pi-t$== 算出 ==$a_n=n^2\pi$==，问题变成 $\pi\sum\frac{n^2}{2^n}$；再构造 $S(x)=\sum n^2x^n$，==两次"乘 $x$ 求导"==。`,
          how: [R`++区间再现++ 求 $a_n$`, R`++周期性++ $\int_0^{n\pi}|\sin t|\,\mathrm dt=2n$`, R`++构造幂级数++`, R`++代值++ $x=\frac12$`],
          refs: [{ src: "武忠祥 p243", text: R`故 $\lim_{n\to\infty}\left(\frac{a_{1}}{2}+\frac{a_{2}}{2^{2}}+\cdots+\frac{a_{n}}{2^{n}}\right)=\pi S(\frac{1}{2})=6\pi.$` }]
        },
        think: R`$\sum nx^n=\frac x{(1-x)^2}$，$\sum n^2x^n=x\left(\frac x{(1-x)^2}\right)'=\frac{x+x^2}{(1-x)^3}$。`,
        first: R`令 $x=n\pi-t$：$a_n=n\pi\int_0^{n\pi}|\sin t|\,\mathrm dt-a_n$，所以 $a_n=\dfrac{n\pi}2\cdot2n=n^2\pi$`,
        steps: [
          R`++求和++：$S(x)=\sum n^2x^n=\dfrac{x+x^2}{(1-x)^3}$，$S\left(\frac12\right)=\dfrac{3/4}{1/8}=6$`,
          R`**++下结论++** 极限 $=\pi S\left(\frac12\right)=6\pi$`
        ],
        pitfall: R`!!$\sum n^2x^n$ 直接写成 $x^2\left(\sum x^n\right)''$!!：$x^2\left(\sum x^n\right)''=\sum n(n-1)x^n$，差一个 $\sum nx^n$`,
        practice: "下册 总习题十二 第7(2)题（p314）；严选题 填空13（p90）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$\frac1{n\ln n}<\frac1n$，而 $\sum\frac1n$ 发散，所以 $\sum\frac1{n\ln n}$ 发散`, why: R`比较法是"小的发散推大的发散"，比发散级数小推不出任何结论`, right: R`用积分判别法：与 $\int_2^{+\infty}\frac{\mathrm dx}{x\ln x}=+\infty$ 同敛散，确实发散，但理由要对（武忠祥 p222）`, test: R`$\sum\frac1{n\ln^2n}$ 收敛吗？`, ans: R`收敛（$p=2>1$）`, link: "题型 1" },
      { id: "e2", wrong: R`$f\left(\frac1n\right)=o\left(\frac1n\right)$，所以 $\sum f\left(\frac1n\right)$ 收敛`, why: R`比 $\frac1n$ 高阶不等于比 $\frac1{n^{1+\varepsilon}}$ 小，例如 $\frac1{n\ln n}$`, right: R`要用二阶导数把阶提到 $\frac1{n^2}$（武忠祥 题型四 例6 p230）`, test: R`$f(x)=\frac{x}{\ln(1/x)}$（$0<x<1$）满足 $\frac{f(x)}x\to0$，$\sum f(\frac1n)$ 收敛吗？`, ans: R`发散，它就是 $\sum\frac1{n\ln n}$`, link: "题型 5" },
      { id: "e3", wrong: R`$\sum n^2x^n=x^2\left(\sum x^n\right)''$`, why: R`$(x^n)''=n(n-1)x^{n-2}$，求两次导数出来的是 $n(n-1)$，不是 $n^2$`, right: R`$\sum n^2x^n=x\left(x\left(\sum x^n\right)'\right)'$，或拆成 $\sum n(n-1)x^n+\sum nx^n$（武忠祥 例4 p243）`, test: R`$\sum\limits_{n=1}^\infty\frac{n^2}{2^n}$ 等于？`, ans: R`6`, link: "题型 8" }
    ],

    mixed: [
      { id: "m1", block: "b1", level: "选择", q: R`设级数 $\sum a_n^2$ 和 $\sum b_n^2$ 都收敛，则级数 $\sum\limits_{n=1}^\infty a_nb_n(1+a_n+b_n)^{\frac1n}$（　）(A) 绝对收敛；(B) 条件收敛；(C) 发散；(D) 敛散性不能确定`, src: "严选题 第10章 选择1（p83，答案 p93）", hint: R`$|a_nb_n|\leqslant\frac12(a_n^2+b_n^2)$；$a_n,b_n\to0$ 时 $(1+a_n+b_n)^{\frac1n}\to1$。`, ans: R`A`, go: "t5" },
      { id: "m2", block: "b1", level: "选择", q: R`设 $\lambda\neq0$，则级数 $\sum\limits_{n=2}^\infty\sin\left(n\pi+\dfrac\lambda{n\ln n}\right)$（　）(A) 绝对收敛；(B) 条件收敛；(C) 发散；(D) 收敛性与 $\lambda$ 取值有关`, src: "严选题 第10章 选择3（p83，答案 p93）", hint: R`$\sin(n\pi+\theta)=(-1)^n\sin\theta$；取绝对值后 $\sim\frac{|\lambda|}{n\ln n}$，用积分判别法。`, ans: R`B`, go: "t3" },
      { id: "m3", block: "b1", level: "选择", q: R`已知级数 $\sum\limits_{n=1}^\infty3^{-\alpha\ln n}$ 收敛，则必有（　）(A) $\alpha>\ln3$；(B) $\alpha\neq1$；(C) $\alpha>\dfrac1{\ln3}$；(D) $\alpha<\ln3$`, src: "严选题 第10章 选择4（p84，答案 p93）", hint: R`$3^{-\alpha\ln n}=\mathrm e^{-\alpha\ln3\ln n}=n^{-\alpha\ln3}$，是 $p$ 级数。`, ans: R`C（要 $\alpha\ln3>1$）`, go: "t2" },
      { id: "m4", block: "b1", level: "选择", q: R`正项级数 $\sum a_n$ 收敛是级数 $\sum a_n^2$ 收敛的（　）(A) 充分条件；(B) 必要条件；(C) 充要条件；(D) 既非充分条件，又非必要条件`, src: "严选题 第10章 选择6（p84，答案 p93）", hint: R`$a_n\to0$，$n$ 充分大时 $a_n^2\leqslant a_n$；反过来看 $a_n=\frac1n$。`, ans: R`A`, go: "12.2:t11" },
      { id: "m5", block: "b1", level: "选择", q: R`下列命题成立的是（　）(A) 若 $\lim a_nb_n=0$，则 $\sum a_n$ 和 $\sum b_n$ 中至少有一个收敛；(B) 若 $\lim a_nb_n=0$，则 $\sum a_n$ 和 $\sum b_n$ 中至少有一个发散；(C) 若 $\lim\frac{a_n}{b_n}=0$，则 $\sum|b_n|$ 收敛时 $\sum a_n$ 收敛；(D) 若 $\lim\frac{a_n}{b_n}=\infty$，则 $\sum a_n$ 发散时 $\sum b_n$ 发散`, src: "严选题 第10章 选择10（p86，答案 p93）", hint: R`(C) 中 $n$ 充分大时 $|a_n|\leqslant|b_n|$；(A)(B) 取 $a_n=b_n=\frac1n$ 和 $a_n=b_n=\frac1{n^2}$。`, ans: R`C`, go: "12.2:t11" },
      { id: "m6", block: "b1", level: "填空", q: R`已知级数 $\sum\limits_{n=1}^\infty\dfrac{\sqrt{n+1}\arctan(n+1)}{n^\alpha+1}$ 收敛，则 $\alpha$ 应满足 ______。`, src: "严选题 第10章 填空1（p87，答案 p93）", hint: R`$\arctan(n+1)\to\frac\pi2$，一般项 $\sim\frac\pi2\cdot\frac1{n^{\alpha-\frac12}}$。`, ans: R`$\alpha>\frac32$`, go: "12.2:t2" },
      { id: "m7", block: "b2", level: "填空", q: R`级数 $\sum\limits_{n=1}^\infty\dfrac{2^n}{n!}$ 等于 ______。`, src: "严选题 第10章 填空12（p89，答案 p93）", hint: R`$\mathrm e^x=\sum\limits_{n=0}^\infty\frac{x^n}{n!}$，注意这里从 $n=1$ 开始。`, ans: R`$\mathrm e^2-1$`, go: "12.4:t8" },
      { id: "m8", block: "b2", level: "解答", q: R`求 $\sum\limits_{n=1}^\infty\dfrac{(-1)^{n-1}}{n(2n-1)}\cdot\dfrac1{3^n}$ 的和。`, src: "严选题 第10章 解答10（p92，答案 p94）", hint: R`$\frac1{n(2n-1)}=\frac2{2n-1}-\frac1n$；构造 $\sum\frac{(-1)^{n-1}}{2n-1}x^{2n}$，代 $x=\frac1{\sqrt3}$。`, ans: R`$\frac2{\sqrt3}\arctan\frac1{\sqrt3}-\ln\left(1+\frac13\right)=\frac{\pi}{3\sqrt3}-\ln\frac43$`, go: "12.3:t9" },
      { id: "m9", block: "b2", level: "解答", q: R`求 $\lim\limits_{n\to\infty}\left[2^{\frac13}\times4^{\frac19}\times8^{\frac1{27}}\times\cdots\times(2^n)^{\frac1{3^n}}\right]$。`, src: "下册 总习题十二 第7(2)题（p314，答案 p343）", hint: R`化成 $2^{\sum\frac n{3^n}}$，再用 $\sum nx^n=\frac x{(1-x)^2}$ 代 $x=\frac13$。`, ans: R`$\sum\frac n{3^n}=\frac34$，极限 $=2^{\frac34}=\sqrt[4]8$`, go: "t8" },
      { id: "m10", block: "b2", level: "解答", q: R`求 $\sum\limits_{n=0}^\infty(-1)^n\dfrac{n+1}{(2n+1)!}$ 的和。`, src: "下册 总习题十二 第11(2)题（p314，答案 p343）", hint: R`$\frac{n+1}{(2n+1)!}=\frac12\left[\frac1{(2n)!}+\frac1{(2n+1)!}\right]$，分别是 $\cos1$、$\sin1$ 的展开。`, ans: R`$\frac12(\cos1+\sin1)$`, go: "12.4:t8" }
    ]
  });
})();
