/*
类型: 题型
标题: 高等数学 第7章 第8节 常系数非齐次线性微分方程 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-08
更新日期: 2026-12-08
状态: 完成

页码一律是印刷页，转换稿页码标记在每页末尾（标记前面的内容属于该页）。
教材 = 同济第八版上册（7.8 在 p340–347：f=e^{λx}P_m(x) 型推导 p340–341（结论 p341），例1、例2 p342，
f=e^{λx}[P_l cos ωx+Q_n sin ωx] 型推导 p343（结论 p343），例3 p344，例4、例5 p345–346，习题7-8 p347）。
武忠祥讲义 = 第4章（常系数非齐次 p157，题型一 例3(1)(3)(8) p161–162）。
武忠祥严选题 = 第7章（选择2、3 p53，解答6 p58，解答7 p59，答案 p62）。
张宇30讲 = 第15讲（二阶常系数非齐次 p391–396，例15.17 p395，例15.18 p396）。
吉米 = 第12章 非齐次【1290】–【1308】。
所有特解都用 sympy 的 dsolve 验算过。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "7.8",
    chapter: 7,
    title: "常系数非齐次线性微分方程",
    pages: "教材 p340–347",
    sources: [
      "教材 第七章第八节 p340–347",
      "武忠祥讲义 第4章 常系数非齐次 p157，题型一 例3 p161–162",
      "武忠祥严选题 第7章 选择2、3（p53），解答6、7（p58–59），答案 p62",
      "张宇30讲 第15讲 p391–396",
      "吉米 第12章【1290】–【1308】"
    ],
    updated: "2026-12-08",

    framework: {
      main: R`$y''+py'+qy=f(x)$ 的通解 = 齐次通解 $Y$（上一节）+ 一个特解 $y^*$。$f$ 是两种常见形式时用==待定系数法==：==$f=\mathrm e^{\lambda x}P_m(x)$ 设 $y^*=x^k\mathrm e^{\lambda x}R_m(x)$，$k$ 是 $\lambda$ 作为特征根的重数（0、1、2）==；==$f=\mathrm e^{\lambda x}[P_l\cos\omega x+Q_n\sin\omega x]$ 设 $y^*=x^k\mathrm e^{\lambda x}[R_m^{(1)}\cos\omega x+R_m^{(2)}\sin\omega x]$，$m=\max\{l,n\}$，$k$ 看 $\lambda+\omega\mathrm i$ 是不是特征根==。设好后代入、比较系数。`,
      nodes: [
        { id: "STR", go: "p1", col: 0, row: 0, kind: "func", label: "通解结构", sub: R`$y=Y+y^*$` },
        { id: "T1", go: "p2", col: 1, row: 0, kind: "build", label: R`$\mathrm e^{\lambda x}P_m(x)$ 型`, sub: R`$y^*=x^k\mathrm e^{\lambda x}R_m(x)$` },
        { id: "K", go: "p3", col: 2, row: 0, kind: "prop", label: R`$k$ 怎么定`, sub: "λ 是几重特征根" },
        { id: "T2", go: "p4", col: 1, row: 1, kind: "build", label: "三角型", sub: R`$x^k\mathrm e^{\lambda x}[R\cos\omega x+S\sin\omega x]$` },
        { id: "SPLIT", go: "p5", col: 0, row: 1, kind: "map", label: "右端分开", sub: "各设各的再相加" },
        { id: "CMP", go: "p3", col: 2, row: 1, kind: "prop", label: "代入比较系数", sub: "定出待定常数" }
      ],
      edges: [
        { from: "STR", to: "T1", label: "求 y*" },
        { from: "T1", to: "K", label: "关键" },
        { from: "T1", to: "T2", label: "λ 换成 λ+ωi" },
        { from: "T2", to: "CMP", label: "设好后" },
        { from: "K", to: "CMP", label: "设好后" },
        { from: "SPLIT", to: "T2", label: "多种右端" }
      ],
      keys: [
        { q: R`$f=\mathrm e^{\lambda x}P_m(x)$ 时特解怎么设？`, a: R`==$y^*=x^k R_m(x)\mathrm e^{\lambda x}$==，$R_m$ 是与 $P_m$ 同次的多项式（系数待定），==$k$ 按 $\lambda$ 不是特征根、是单根、是重根依次取 0、1、2==（教材 p341）。` },
        { q: R`$f=\mathrm e^{\lambda x}[P_l\cos\omega x+Q_n\sin\omega x]$ 时特解怎么设？`, a: R`==$y^*=x^k\mathrm e^{\lambda x}[R_m^{(1)}(x)\cos\omega x+R_m^{(2)}(x)\sin\omega x]$==，$m=\max\{l,n\}$，==$\cos$、$\sin$ 两项都要设==；$k$ 按 $\lambda+\omega\mathrm i$ 不是特征根、是特征根取 0、1（教材 p343）。` },
        { q: R`求非齐次通解的步骤？`, a: R`① 解特征方程写 $Y$；② ==看 $f$ 的类型，读出 $\lambda$（或 $\lambda+\omega\mathrm i$）和多项式次数==，定 $k$，设 $y^*$；③ 代入原方程比较系数；④ $y=Y+y^*$，有初值再定常数（教材 例2 p342）。` }
      ]
    },

    points: [
      {
        group: "一、待定系数法",
        items: [
          {
            id: "p1", kind: "定理", name: "通解结构与方法", page: "教材 p340；7.6 定理3",
            body: R`$y''+py'+qy=f(x)$（$p$、$q$ 为常数）的通解 $y=Y(x)+y^*(x)$。$Y$ 由特征方程得到；求 $y^*$ 时，若 $f$ 是指数、多项式、正余弦的乘积，==特解与 $f$ 同类型==，可以先设出形式再代入定系数，叫==待定系数法==。`,
            notes: [
              R`道理：多项式与指数函数乘积的导数仍是同类函数（教材 p340）`,
              R`$f$ 不是这两种类型（如 $\frac1x\mathrm e^x$、$\sec x$）时要用常数变易法（7.6）`
            ],
            quiz: R`$y''+y=\tan x$ 能用待定系数法吗？`
          },
          {
            id: "p2", kind: "公式", name: R`f = e^{λx}P_m(x) 型`, page: "教材 p340–341，例1、例2 p342",
            body: R`设特解 $$y^*=x^kR_m(x)\mathrm e^{\lambda x},$$$R_m(x)$ 是与 $P_m(x)$ 同次（$m$ 次）的多项式，系数待定；$k$ 按 $\lambda$ 不是特征方程的根、是单根、是重根依次取 0、1、2。`,
            notes: [
              R`==$f$ 是纯多项式时 $\lambda=0$==，看 0 是不是特征根：$y''+y'=2x^2+1$ 中 0 是单根，设 $y^*=x(ax^2+bx+c)$（武忠祥严选题 解答6 p58）`,
              R`$R_m$ 要写成==完整的 $m$ 次多项式== $ax+b$，不能只写 $ax$`,
              R`教材例1：$y''-2y'-3y=3x+1$，$\lambda=0$ 不是根，$y^*=-x+\frac13$`
            ],
            quiz: R`$y''-5y'+6y=x\mathrm e^{2x}$ 的特解形式？`
          },
          {
            id: "p3", kind: "方法", name: R`定 k 和比较系数`, page: "教材 p341–342；武忠祥讲义 p157",
            body: R`$k$ 就是 ==$\lambda$ 作为特征根的重数==：先写特征方程、求出特征根，再拿 $\lambda$ 去对。设好 $y^*$ 后求 $y^{*\prime}$、$y^{*\prime\prime}$ 代入，==两边同类项系数相等==，解出待定常数。`,
            notes: [
              R`技巧：$y^*=\mathrm e^{\lambda x}u(x)$ 时，代入化为 $u''+(2\lambda+p)u'+(\lambda^2+p\lambda+q)u=P_m(x)$，比直接求导省事（教材推导 p340–341 就是这样做的）`,
              R`教材例2：$\lambda=2$ 是单根，$y^*=x(b_0x+b_1)\mathrm e^{2x}$，得 $b_0=-\frac12$，$b_1=-1$`
            ],
            quiz: R`$y''+4y'+4y=\mathrm e^{-2x}$ 中 $k$ 等于几？`
          },
          {
            id: "p4", kind: "公式", name: R`f = e^{λx}[P_l cos ωx + Q_n sin ωx] 型`, page: "教材 p343，例3 p344，例4 p345",
            body: R`设特解 $$y^*=x^k\mathrm e^{\lambda x}\left[R_m^{(1)}(x)\cos\omega x+R_m^{(2)}(x)\sin\omega x\right],$$$R_m^{(1)}$、$R_m^{(2)}$ 是 $m$ 次多项式，$m=\max\{l,n\}$；$k$ 按 ==$\lambda+\omega\mathrm i$== 不是特征根、是特征根依次取 0、1。`,
            notes: [
              R`!!右端只有 $\cos$ 也要设 $\cos$ 和 $\sin$ 两项!!（教材例4：$f=\mathrm e^x\cos2x$，设 $y^*=\mathrm e^x(a\cos2x+b\sin2x)$）`,
              R`教材例3：$y''+y=x\cos2x$，$\lambda+\omega\mathrm i=2\mathrm i$ 不是根，$y^*=-\frac13x\cos2x+\frac49\sin2x$`,
              R`共振：$y''+k^2y=h\sin pt$ 中 $p=k$ 时 $k=1$，特解含 $t\cos kt$，振幅无限增大（教材 例5 p345–346）`
            ],
            quiz: R`$y''+y=\sin x$ 的特解形式？`
          },
          {
            id: "p5", kind: "方法", name: "右端是几种类型之和", page: "教材 定理4 p327；武忠祥讲义 例3(1)(3) p161",
            body: R`$f=f_1+f_2$ 时按 7.6 定理4，==对 $f_1$、$f_2$ 分别设特解再相加==，每一部分各自定 $k$。`,
            notes: [
              R`$y''-y=\mathrm e^x+1$：$\mathrm e^x$ 部分 $\lambda=1$ 是单根，设 $ax\mathrm e^x$；1 部分 $\lambda=0$ 不是根，设 $b$；合起来 $y^*=ax\mathrm e^x+b$（武忠祥讲义 例3(1) p161）`,
              R`$y''+y=x^2+1+\sin x$：$y^*=ax^2+bx+c+x(A\sin x+B\cos x)$（武忠祥讲义 例3(3) p161）`
            ],
            quiz: R`$y''+y=\mathrm e^x+1+\sin x$ 的特解形式？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: R`多项式右端：λ = 0`, level: "期末",
        signal: R`右端是==多项式==`,
        example: { q: R`求微分方程 $y''-2y'-3y=3x+1$ 的一个特解。`, src: "教材 例1 p342" },
        idea: {
          key: R`多项式看成 $\mathrm e^{0x}P_1(x)$，==$\lambda=0$== 不是特征根（$r=-1,3$），$k=0$，设 $y^*=b_0x+b_1$。`,
          how: [R`++特征根++`, R`++定 $k$ 设特解++`, R`++代入比较系数++`],
          refs: [{ src: "教材 p342", text: R`且函数 $f(x)$ 是 $\mathrm e^{\lambda x}P_m(x)$ 型（其中 $\lambda=0$，$P_m(x)=3x+1$）.` }]
        },
        think: R`$y^{*\prime}=b_0$，$y^{*\prime\prime}=0$。`,
        first: R`代入：$-2b_0-3(b_0x+b_1)=3x+1$`,
        steps: [
          R`++比较系数++：$-3b_0=3$，$-2b_0-3b_1=1$，得 $b_0=-1$，$b_1=\dfrac13$`,
          R`**++下结论++** $y^*=-x+\dfrac13$`
        ],
        pitfall: R`!!设成 $y^*=ax$!!，漏了常数项；同次多项式要写全`,
        practice: "教材 习题7-8 第1(3)(7)题（p347）；武忠祥严选题 解答6（p58）；吉米【1290】–【1308】"
      },
      {
        id: "t2", name: R`指数×多项式：λ 是特征根要乘 x`, level: "期末",
        signal: R`右端 $P_m(x)\mathrm e^{\lambda x}$，$\lambda$ 恰好是特征根`,
        example: { q: R`求微分方程 $y''-5y'+6y=x\mathrm e^{2x}$ 的通解。`, src: "教材 例2 p342" },
        idea: {
          key: R`特征根 2、3，==$\lambda=2$ 是单根，$k=1$==：$y^*=x(b_0x+b_1)\mathrm e^{2x}$。`,
          how: [R`++齐次通解++`, R`++定 $k$ 设特解++`, R`++代入比较系数++`, R`++合成通解++`],
          refs: [{ src: "教材 p341", text: R`而 $k$ 按 $\lambda$ 不是特征方程的根、是特征方程的单根或是特征方程的重根依次取为 0，1 或 2.` }]
        },
        think: R`令 $y^*=\mathrm e^{2x}u$，$u=b_0x^2+b_1x$，代入得 $u''+(4-5)u'=x$，即 $u''-u'=x$。`,
        first: R`$Y=C_1\mathrm e^{2x}+C_2\mathrm e^{3x}$；$2b_0-(2b_0x+b_1)=x$`,
        steps: [
          R`++比较系数++：$-2b_0=1$，$2b_0-b_1=0$，$b_0=-\dfrac12$，$b_1=-1$`,
          R`**++下结论++** $y=C_1\mathrm e^{2x}+C_2\mathrm e^{3x}-\dfrac12(x^2+2x)\mathrm e^{2x}$`
        ],
        pitfall: R`!!忘了乘 $x$!!，设成 $(b_0x+b_1)\mathrm e^{2x}$，代入后 $\mathrm e^{2x}$ 那部分会消掉，解不出来`,
        practice: "教材 习题7-8 第1(1)(4)(6)题、第2(3)(4)题（p347）；武忠祥严选题 选择2（p53）、解答7（p59）；张宇30讲 例15.18（p396）"
      },
      {
        id: "t3", name: "三角右端：cos、sin 都要设", level: "期末",
        signal: R`右端含 $\cos\omega x$ 或 $\sin\omega x$`,
        example: { q: R`求微分方程 $y''-y=\mathrm e^x\cos2x$ 的一个特解。`, src: "教材 例4 p345" },
        idea: {
          key: R`$\lambda=1$，$\omega=2$，==$1+2\mathrm i$ 不是特征根==（$r=\pm1$），$k=0$；虽然右端只有 $\cos$，==也要设 $\sin$==。`,
          how: [R`++读出++ $\lambda$、$\omega$、$m$`, R`++看 $\lambda+\omega\mathrm i$ 是否特征根++`, R`++设特解代入++`],
          refs: [{ src: "教材 p345", text: R`由于 $\lambda+\omega\mathrm i=1+2\mathrm i$ 不是特征方程的根，所以应设特解为 $y^*=\mathrm e^x(a\cos2x+b\sin2x)$.` }]
        },
        think: R`令 $y^*=\mathrm e^xu$，$u=a\cos2x+b\sin2x$，代入得 $u''+2u'=\cos2x$。`,
        first: R`$u''+2u'=(-4a+4b)\cos2x+(-4a-4b)\sin2x=\cos2x$`,
        steps: [
          R`++比较系数++：$-4a+4b=1$，$-4a-4b=0$，$a=-\dfrac18$，$b=\dfrac18$`,
          R`**++下结论++** $y^*=\mathrm e^x\left(-\dfrac18\cos2x+\dfrac18\sin2x\right)$`
        ],
        pitfall: R`!!只设 $a\mathrm e^x\cos2x$!!，求导后出现 $\sin2x$ 无法匹配`,
        practice: "教材 例3（p344）、习题7-8 第1(5)(8)(10)题（p347）；张宇30讲 例15.17（p395）"
      },
      {
        id: "t4", name: "判断特解形式（选择题）", level: "期末",
        signal: R`选择题问"特解形式可设为"，右端几项相加`,
        example: { q: R`方程 $y''+y=\mathrm e^x+1+\sin x$ 的特解形式为（ ）(A) $a\mathrm e^x+b+c\sin x$；(B) $a\mathrm e^x+b+c\cos x+d\sin x$；(C) $a\mathrm e^x+b+x(c\cos x+d\sin x)$；(D) $a\mathrm e^x+b+cx\sin x$`, src: "武忠祥严选题 第7章 选择3 p53（答案 p62）" },
        idea: {
          key: R`特征根 $\pm\mathrm i$；==三部分分别定 $k$==：$\mathrm e^x$（1 不是根）、$1$（0 不是根）、$\sin x$（$\mathrm i$ 是根，$k=1$）。`,
          how: [R`++特征根++`, R`++拆右端++ 每部分定 $k$`, R`++相加++`],
          refs: [{ src: "武忠祥严选题 p62", text: R`1.C 2.C 3.C` }]
        },
        think: R`$\sin x$ 对应 $\lambda+\omega\mathrm i=\mathrm i$，正是特征根。`,
        first: R`$\mathrm e^x\to a\mathrm e^x$；$1\to b$；$\sin x\to x(c\cos x+d\sin x)$`,
        steps: [R`**++下结论++** 选 (C)`],
        pitfall: R`选 (D)：!!只设 $\sin$ 不设 $\cos$!!；选 (B)：!!忘了 $\mathrm i$ 是特征根要乘 $x$!!`,
        practice: "教材 习题7-8 第1(9)题（p347）；武忠祥严选题 选择2（p53）；武忠祥讲义 题型一 例3(1)–(3)（p161）"
      },
      {
        id: "t5", name: "含参数的右端：分情况讨论", level: "拔高",
        signal: R`方程系数含参数 $a$，右端是三角函数`,
        example: { q: R`求方程 $y''+a^2y=\sin x$ 的通解，其中常数 $a>0$。`, src: "武忠祥讲义 题型一 例3(8) p161–162" },
        idea: {
          key: R`特征根 $\pm a\mathrm i$；==$\mathrm i$ 是否为特征根取决于 $a$ 是否等于 1==，分两种情况。`,
          how: [R`++齐次通解++ $C_1\cos ax+C_2\sin ax$`, R`++$a\neq1$++：$y^*=A\sin x+B\cos x$`, R`++$a=1$++：$y^*=x(A\sin x+B\cos x)$`],
          refs: [{ src: "武忠祥讲义 p162", text: R`齐次方程特征方程为 $r^2+a^2=0$，特征根为 $r=\pm a\mathrm i$.` }]
        },
        think: R`$a\neq1$ 时代入得 $(a^2-1)A=1$，$B=0$。`,
        first: R`$a\neq1$：$y^*=\dfrac{\sin x}{a^2-1}$`,
        steps: [
          R`++$a=1$++：设 $y^*=x(A\sin x+B\cos x)$，代入得 $2A\cos x-2B\sin x=\sin x$，$A=0$，$B=-\dfrac12$`,
          R`**++下结论++** $a\neq1$：$y=C_1\cos ax+C_2\sin ax+\dfrac{\sin x}{a^2-1}$；$a=1$：$y=C_1\cos x+C_2\sin x-\dfrac x2\cos x$`
        ],
        pitfall: R`!!不讨论 $a=1$!!，直接写 $\frac{\sin x}{a^2-1}$`,
        practice: "教材 例5（p345–346）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$y''-5y'+6y=x\mathrm e^{2x}$ 设 $y^*=(ax+b)\mathrm e^{2x}$`, why: R`$\lambda=2$ 是特征根，$(ax+b)\mathrm e^{2x}$ 里的 $b\mathrm e^{2x}$ 本身是齐次解，代入后系数方程矛盾`, right: R`乘 $x^k$：$y^*=x(ax+b)\mathrm e^{2x}$（教材 例2 p342）`, test: R`$y''-2y'+y=\mathrm e^x$ 的特解形式？`, ans: R`$\lambda=1$ 是二重根，$y^*=ax^2\mathrm e^x$`, link: "题型 2、知识点 3" },
      { id: "e2", wrong: R`$y''-y=\mathrm e^x\cos2x$ 设 $y^*=a\mathrm e^x\cos2x$`, why: R`求导会产生 $\sin2x$，必须同时设 $\cos$、$\sin$`, right: R`$y^*=\mathrm e^x(a\cos2x+b\sin2x)$（教材 例4 p345）`, test: R`$y''+4y=\cos2x$ 的特解形式？`, ans: R`$2\mathrm i$ 是特征根，$y^*=x(a\cos2x+b\sin2x)$`, link: "题型 3、知识点 4" },
      { id: "e3", wrong: R`$y''+y'=2x^2+1$ 设 $y^*=ax^2+bx+c$`, why: R`$\lambda=0$ 是特征根（$r=0,-1$），常数项是齐次解，设的多项式次数不够`, right: R`$y^*=x(ax^2+bx+c)$，解得 $y^*=\frac23x^3-2x^2+5x$（武忠祥严选题 解答6 答案 p62）`, test: R`$y''=x$ 的特解形式？`, ans: R`0 是二重根，$y^*=x^2(ax+b)$`, link: "题型 1、知识点 2" }
    ]
  });
})();
