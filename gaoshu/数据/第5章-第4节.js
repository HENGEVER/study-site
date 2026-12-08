/*
类型: 题型
标题: 高等数学 第5章 第4节 反常积分 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-07
更新日期: 2026-12-07
状态: 完成

页码一律是印刷页，转换稿页码标记在每页末尾（标记前面的内容属于该页）。
教材 = 同济第八版上册（5.4 在 p250–257：引入 p250，定义1 p251，牛顿-莱布尼茨记号、例1、例2 p252，例3 p 积分、瑕点和定义2(1) p253，
定义2(2)(3)、例4 题目 p254，例4 解、例5、例6 p255，换元说明、例7、习题5-4 第1–3题 p256，习题5-4 第4、5题 p257）。
武忠祥讲义 = 武忠祥高等数学辅导讲义（强化）第3章第三节 反常积分（定义 p136–138，比较判别和常用结论 p137–138，
题型一 敛散性 例1–例4 p138–140，题型二 计算 例1–例4 p141）；
武忠祥严选题 = 武忠祥基础篇高等数学基础严选题 第5章（选择6、7 p39，填空4、5 p41，解答3 p43，答案 p46，只有答案没有过程）；
吉米 = 吉米多维奇习题精选精解 第5章 §4【527】–【549】（转换稿页码识别不清，只写题号，以纸质书为准）。
恆期末只用武忠祥，张宇的书不列页码。复习总纲：反常积分计算是期末常考，判敛可跳，所以判敛题型标「拔高」。
计算都用 mpmath、sympy 验算过（/home/user/verify/5.4.py）。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "5.4",
    chapter: 5,
    title: "反常积分",
    pages: "教材 p250–257",
    sources: [
      "教材 第五章第四节 p250–257",
      "武忠祥讲义 第3章第三节 反常积分 p136–141（题型一 敛散性 p138–140，题型二 计算 p141）",
      "武忠祥严选题 第5章 选择6、7（p39），填空4、5（p41），解答3（p43），答案 p46",
      "吉米 第5章 §4【527】–【549】"
    ],
    updated: "2026-12-07",

    framework: {
      main: R`反常积分就是==定积分取极限==：区间无穷时让端点趋于无穷，函数无界时让端点趋于瑕点，==极限存在叫收敛，不存在叫发散==。计算照样用牛顿-莱布尼茨公式、换元、分部，只是==在无穷远或瑕点那一端代入的是极限值== $F(+\infty)$、$F(b^-)$。两条底线：==两端都"反常"或瑕点在内部，必须拆开，每一段都收敛才收敛==；==p 积分、q 积分的结论==是判断敛散的标尺。`,
      nodes: [
        { id: "INF", go: "p1", col: 0, row: 0, kind: "func", label: "无穷限积分", sub: R`$\lim_{t\to+\infty}\int_a^t$` },
        { id: "BOTH", go: "p2", col: 0, row: 1, kind: "prop", label: R`$(-\infty,+\infty)$`, sub: "拆开，两个都收敛" },
        { id: "NL", go: "p3", col: 1, row: 0, kind: "build", label: "牛顿-莱布尼茨记号", sub: R`$F(+\infty)-F(a)$` },
        { id: "P", go: "p4", col: 0, row: 2, kind: "prop", label: "p 积分", sub: R`$\int_1^{+\infty}\frac{\mathrm dx}{x^p}$：$p>1$ 收敛` },
        { id: "FLAW", go: "p5", col: 2, row: 0, kind: "func", label: "瑕积分", sub: R`$\lim_{t\to a^+}\int_t^b$` },
        { id: "INNER", go: "p6", col: 2, row: 1, kind: "prop", label: "内部瑕点", sub: "拆开，两个都收敛" },
        { id: "Q", go: "p7", col: 2, row: 2, kind: "prop", label: "q 积分", sub: R`$\int_0^1\frac{\mathrm dx}{x^q}$：$q<1$ 收敛` },
        { id: "METHOD", go: "p8", col: 1, row: 1, kind: "build", label: "换元与分部", sub: "和定积分一样，端点取极限" }
      ],
      edges: [
        { from: "INF", to: "NL", label: "简记" },
        { from: "FLAW", to: "NL", label: "简记" },
        { from: "INF", to: "BOTH", label: "两端都无穷" },
        { from: "FLAW", to: "INNER", label: "瑕点在内部" },
        { from: "BOTH", to: "P", label: "每段判敛" },
        { from: "INNER", to: "Q", label: "每段判敛" },
        { from: "NL", to: "METHOD", label: "照样换元分部" }
      ],
      keys: [
        { q: R`无穷限积分和瑕积分怎样定义？什么叫收敛？`, a: R`$\int_a^{+\infty}f(x)\,\mathrm dx=\lim_{t\to+\infty}\int_a^tf(x)\,\mathrm dx$；$a$ 为瑕点时 $\int_a^bf(x)\,\mathrm dx=\lim_{t\to a^+}\int_t^bf(x)\,\mathrm dx$。==极限存在就收敛，极限值就是积分值；不存在就发散==（教材 定义1 p251，定义2 p253–254）。` },
        { q: R`$\int_{-\infty}^{+\infty}f$ 和瑕点在内部的积分怎样处理？`, a: R`==拆成两个反常积分，两个都收敛才收敛==，有一个发散整个就发散（教材 p251、p254）。不能用 $\lim_{t\to+\infty}\int_{-t}^t$，也不能因为被积函数是奇函数就说等于 0。` },
        { q: R`p 积分、q 积分的结论？`, a: R`$a>0$ 时 ==$\int_a^{+\infty}\frac{\mathrm dx}{x^p}$ 当 $p>1$ 收敛、$p\leqslant1$ 发散==（教材 例3 p253）；==$\int_a^b\frac{\mathrm dx}{(x-a)^q}$ 当 $q<1$ 收敛、$q\geqslant1$ 发散==（教材 例6 p255）。记法：无穷远处要衰减得快（$p>1$），瑕点附近要涨得慢（$q<1$）；$p=q=1$ 两边都发散。` },
        { q: R`反常积分计算的步骤？`, a: R`① ==先找"反常"的地方==：无穷端点、瑕点（分母为 0、$\ln$ 在 0 处等），瑕点在内部就拆开；② 求原函数，可以换元（换元函数要单调）、分部；③ ==在反常端代极限值==，如 $F(+\infty)=\lim_{x\to+\infty}F(x)$，未定式用洛必达（教材 p252、p256；武忠祥讲义 题型二 p141）。` }
      ]
    },

    points: [
      {
        group: "一、无穷限的反常积分",
        items: [
          {
            id: "p1", kind: "定义", name: "无穷限反常积分", page: "教材 定义1 p251",
            body: R`设 $f(x)$ 在 $[a,+\infty)$ 上连续，任取 $t>a$，称 ==$\lim_{t\to+\infty}\int_a^tf(x)\,\mathrm dx$== 为 $f$ 在 $[a,+\infty)$ 上的反常积分，记作 $\int_a^{+\infty}f(x)\,\mathrm dx$。==极限存在称收敛==，极限值为积分值；==极限不存在称发散==。$\int_{-\infty}^bf(x)\,\mathrm dx=\lim_{t\to-\infty}\int_t^bf(x)\,\mathrm dx$ 类似。`,
            notes: [
              R`几何意义：收敛时表示曲线下方==向右无限延伸的区域面积有限==，如 $\int_{-\infty}^{+\infty}\frac{\mathrm dx}{1+x^2}=\pi$（教材 例1 p252）`,
              R`"发散"包括极限为 $\infty$ 和极限振荡不存在两种，如 $\int_0^{+\infty}\cos x\,\mathrm dx$ 发散`,
              R`$\int_a^{+\infty}f$ 收敛!!不能推出 $f(x)\to0$!!，但若 $\lim_{x\to+\infty}f(x)=A\neq0$，积分一定发散`
            ],
            quiz: R`$\int_0^{+\infty}\mathrm e^{-x}\,\mathrm dx$ 按定义写成什么极限？等于多少？`
          },
          {
            id: "p2", kind: "定义", name: "两端都无穷的反常积分", page: "教材 定义1(3) p251",
            body: R`$$\int_{-\infty}^{+\infty}f(x)\,\mathrm dx=\int_{-\infty}^0f(x)\,\mathrm dx+\int_0^{+\infty}f(x)\,\mathrm dx,$$==右边两个都收敛，左边才收敛==；有一个发散，左边就发散。分点 0 可以换成任意实数 $c$，结果不变。`,
            notes: [
              R`!!不能写成 $\lim_{t\to+\infty}\int_{-t}^tf(x)\,\mathrm dx$!!：两端要==各自独立地==趋于无穷`,
              R`!!奇函数在 $(-\infty,+\infty)$ 上的积分不一定是 0!!：如 $\int_{-\infty}^{+\infty}\frac{x}{1+x^2}\,\mathrm dx$ 发散（见易错点 e2）`,
              R`先判断收敛，收敛后才能用奇偶性：$\int_{-\infty}^{+\infty}x\mathrm e^{-x^2}\,\mathrm dx$ 两半都收敛，所以等于 0`
            ],
            quiz: R`$\int_{-\infty}^{+\infty}x\,\mathrm dx$ 收敛吗？$\lim_{t\to+\infty}\int_{-t}^tx\,\mathrm dx$ 等于多少？`
          },
          {
            id: "p3", kind: "公式", name: "反常积分的牛顿-莱布尼茨记号", page: "教材 p252、p254",
            body: R`若 $F$ 是 $f$ 的原函数，记 ==$F(+\infty)=\lim_{x\to+\infty}F(x)$==，$F(-\infty)=\lim_{x\to-\infty}F(x)$，则$$\int_a^{+\infty}f(x)\,\mathrm dx=[F(x)]_a^{+\infty}=F(+\infty)-F(a).$$$F(+\infty)$ 不存在时积分发散。瑕积分同理：$a$ 为瑕点时 $\int_a^bf=F(b)-F(a^+)$。`,
            notes: [
              R`$\int_{-\infty}^{+\infty}f=F(+\infty)-F(-\infty)$ 要求 ==$F(+\infty)$、$F(-\infty)$ 都存在==（教材 p252）`,
              R`代 $+\infty$ 时常遇到未定式，要==真的求极限==，如 $\lim_{t\to+\infty}t\mathrm e^{-pt}=0$ 用洛必达（教材 例2 p252–253）`,
              R`例：$\int_0^{+\infty}t\mathrm e^{-pt}\,\mathrm dt=\frac1{p^2}$（$p>0$），分部后代极限（教材 例2 p252）`
            ],
            quiz: R`$\int_0^{+\infty}\frac{\mathrm dx}{1+x^2}=[\arctan x]_0^{+\infty}$ 中 $\arctan(+\infty)$ 指什么？`
          },
          {
            id: "p4", kind: "结论", name: "p 积分", page: "教材 例3 p253；武忠祥讲义 p137",
            body: R`$$\int_a^{+\infty}\frac{\mathrm dx}{x^p}\ (a>0)\ \begin{cases}=\dfrac{a^{1-p}}{p-1},&p>1\text{ 收敛},\\[2mm]\text{发散},&p\leqslant1.\end{cases}$$`,
            notes: [
              R`证：$p=1$ 时 $[\ln x]_a^{+\infty}=+\infty$；$p\neq1$ 时 $\left[\frac{x^{1-p}}{1-p}\right]_a^{+\infty}$，$p<1$ 为 $+\infty$，$p>1$ 为 $\frac{a^{1-p}}{p-1}$（教材 p253）`,
              R`==临界是 $p=1$==：$\int_1^{+\infty}\frac{\mathrm dx}x$ 发散，比 $\frac1x$ 衰减得更快才收敛`,
              R`推广：$\int_2^{+\infty}\frac{\mathrm dx}{x(\ln x)^k}$ 令 $u=\ln x$ 化成 p 积分，==$k>1$ 收敛==（教材 习题5-4 第3题 p256）`,
              R`它是判断敛散性的标尺：被积函数在 $+\infty$ 处和 $\frac1{x^p}$ 同阶，敛散性就相同（武忠祥讲义 p137）`
            ],
            quiz: R`$\int_1^{+\infty}\frac{\mathrm dx}{\sqrt x}$、$\int_1^{+\infty}\frac{\mathrm dx}{x\sqrt x}$ 各收敛吗？`
          }
        ]
      },
      {
        group: "二、无界函数的反常积分（瑕积分）",
        items: [
          {
            id: "p5", kind: "定义", name: "瑕点和瑕积分", page: "教材 p253–254",
            body: R`若 $f(x)$ 在点 $a$ 的==任一邻域内都无界==，则 $a$ 称为 $f$ 的==瑕点==（也称无界间断点）。设 $f$ 在 $(a,b]$ 上连续，$a$ 为瑕点，任取 $t>a$，$$\int_a^bf(x)\,\mathrm dx=\lim_{t\to a^+}\int_t^bf(x)\,\mathrm dx,$$极限存在称收敛，否则发散。$b$ 为瑕点时取 $\lim_{t\to b^-}\int_a^t$。`,
            notes: [
              R`瑕积分==外表和定积分一样==，!!要先检查区间上有没有瑕点!!：分母为 0 的点、$\ln x$ 的 $x=0$、$\tan x$ 的 $\frac\pi2$ 等`,
              R`可去间断点不是瑕点：$\frac{\sin x}x$ 在 0 附近有界，$\int_0^1\frac{\sin x}x\,\mathrm dx$ 是普通定积分`,
              R`例：$\int_0^a\frac{\mathrm dx}{\sqrt{a^2-x^2}}$ 瑕点为 $a$，$=\left[\arcsin\frac xa\right]_0^{a^-}=\frac\pi2$（教材 例4 p254–255）`
            ],
            quiz: R`$\int_0^1\ln x\,\mathrm dx$ 是定积分还是反常积分？瑕点在哪？`
          },
          {
            id: "p6", kind: "定义", name: "瑕点在区间内部", page: "教材 定义2(3) p254；例5 p255",
            body: R`$f$ 在 $[a,b]$ 上除点 $c\ (a<c<b)$ 外连续，$c$ 为瑕点，则$$\int_a^bf(x)\,\mathrm dx=\int_a^cf(x)\,\mathrm dx+\int_c^bf(x)\,\mathrm dx,$$==两个都收敛才收敛==，否则发散。`,
            notes: [
              R`!!疏忽内部瑕点!!：$\int_{-1}^1\frac{\mathrm dx}{x^2}$ 按定积分算得 $-2$，被积函数为正、结果却为负，显然错；实际 $\int_0^1\frac{\mathrm dx}{x^2}$ 发散，原积分发散（教材 例5 p255）`,
              R`两端和内部都可能有瑕点，也可能一端无穷一端是瑕点：==每个"反常"处单独拆出一段==`,
              R`内部瑕点同样不能用"对称地趋于 $c$"：$\int_{-1}^1\frac{\mathrm dx}x$ 发散，不是 0`
            ],
            quiz: R`$\int_0^2\frac{\mathrm dx}{(1-x)^2}$ 有瑕点吗？收敛吗？`
          },
          {
            id: "p7", kind: "结论", name: "q 积分", page: "教材 例6 p255；武忠祥讲义 p138",
            body: R`$$\int_a^b\frac{\mathrm dx}{(x-a)^q}\ (a<b)\ \begin{cases}=\dfrac{(b-a)^{1-q}}{1-q},&0<q<1\text{ 收敛},\\[2mm]\text{发散},&q\geqslant1.\end{cases}$$`,
            notes: [
              R`==和 p 积分方向相反==：瑕点附近 $q<1$ 收敛，无穷远处 $p>1$ 收敛；$p=q=1$ 都发散`,
              R`特例：$\int_0^1\frac{\mathrm dx}{\sqrt x}=2$ 收敛；$\int_0^1\frac{\mathrm dx}x$、$\int_0^1\frac{\mathrm dx}{x^2}$ 发散`,
              R`瑕点在右端时 $\int_a^b\frac{\mathrm dx}{(b-x)^q}$ 结论相同（武忠祥讲义 p138）`
            ],
            quiz: R`$\int_0^{+\infty}\frac{\mathrm dx}{x^p}$ 对哪些 $p$ 收敛？`
          }
        ]
      },
      {
        group: "三、反常积分的计算方法",
        items: [
          {
            id: "p8", kind: "方法", name: "反常积分的换元法和分部积分法", page: "教材 p256；武忠祥讲义 题型二 p141",
            body: R`在==换元函数单调==的假定下，反常积分可以像定积分一样换元，换元后可能变成定积分，也可能仍是反常积分。分部积分 $\int_a^{+\infty}u\,\mathrm dv=[uv]_a^{+\infty}-\int_a^{+\infty}v\,\mathrm du$ 要求==右边两项都存在==。`,
            notes: [
              R`换元可以把反常积分变成定积分：$\int_0^{+\infty}\frac{\mathrm dx}{\sqrt{x(x+1)^3}}$ 令 $\sqrt x=t$、$t=\tan u$，化为 $2\int_0^{\frac\pi2}\cos u\,\mathrm du=2$（教材 例7 p256）`,
              R`反过来，定积分换元也可能变成反常积分：$\int_0^1\frac{\mathrm dx}{\sqrt{x(1-x)}}$ 本身就是瑕积分，令 $x=\sin^2t$ 得 $\int_0^{\frac\pi2}2\,\mathrm dt=\pi$`,
              R`!!分部后两项都发散（$\infty-\infty$）说明 $v$ 选得不好!!：调整原函数的常数，使 $uv$ 在无穷远处有极限（见易错点 e4）`,
              R`$I_n=\int_0^{+\infty}x^n\mathrm e^{-x}\,\mathrm dx$ 分部得 ==$I_n=nI_{n-1}$==，$I_n=n!$（教材 习题5-4 第4题 p257）`
            ],
            quiz: R`$\int_0^{+\infty}x\mathrm e^{-x}\,\mathrm dx$ 分部积分时，$[-x\mathrm e^{-x}]_0^{+\infty}$ 等于多少？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: "无穷限积分：求原函数再取极限", level: "期末",
        signal: R`积分限里有 ==$+\infty$ 或 $-\infty$==，被积函数在有限区间上连续`,
        example: { q: R`计算 $\int_1^{+\infty}\dfrac{\mathrm dx}{\mathrm e^{1+x}+\mathrm e^{3-x}}$。`, src: "武忠祥严选题 第5章 解答3 p43（答案 p46）" },
        idea: {
          key: R`先当不定积分求出原函数，再==把 $+\infty$ 那端换成极限== $F(+\infty)$。`,
          how: [
            R`++求原函数++：方法和不定积分完全一样`,
            R`++代限++：有限端直接代，无穷端求极限`,
            R`++判断++：极限存在则收敛，值即为结果；否则发散`
          ],
          refs: [
            { src: "教材 p252", text: R`如果 $F(+\infty)$ 不存在，那么反常积分 $\int_a^{+\infty}f(x)\,\mathrm dx$ 发散.` }
          ]
        },
        think: R`分母两项指数 $1+x$ 和 $3-x$ 一正一负，上下同乘 $\mathrm e^{x}$ 变成 $\frac{\mathrm e^x}{\mathrm e\cdot\mathrm e^{2x}+\mathrm e^3}$，就是 $\frac{\mathrm du}{u^2+a^2}$ 型。`,
        first: R`分子分母同乘 $\mathrm e^{x}$：被积函数 $=\dfrac{\mathrm e^x}{\mathrm e\left(\mathrm e^{2x}+\mathrm e^2\right)}$`,
        steps: [
          R`++换元++：令 $u=\mathrm e^x$（单调），$x=1\to u=\mathrm e$，$x\to+\infty\to u\to+\infty$，原式 $=\dfrac1{\mathrm e}\int_{\mathrm e}^{+\infty}\dfrac{\mathrm du}{u^2+\mathrm e^2}$`,
          R`++求原函数++：$\int\dfrac{\mathrm du}{u^2+\mathrm e^2}=\dfrac1{\mathrm e}\arctan\dfrac u{\mathrm e}$`,
          R`++代限++：原式 $=\dfrac1{\mathrm e^2}\left[\arctan\dfrac u{\mathrm e}\right]_{\mathrm e}^{+\infty}=\dfrac1{\mathrm e^2}\left(\dfrac\pi2-\dfrac\pi4\right)$`,
          R`**++下结论++** 原式 $=\dfrac{\pi}{4\mathrm e^2}$（武忠祥严选题 答案 p46）`
        ],
        pitfall: R`代 $+\infty$ 时直接写 $\arctan\infty$ 而不理解它是 $\lim_{u\to+\infty}\arctan\frac u{\mathrm e}=\frac\pi2$；或者!!忘了 $\int\frac{\mathrm du}{u^2+a^2}$ 前面的系数 $\frac1a$!!`,
        practice: "教材 例2（p252）、习题5-4 第1(1)–(5)题（p256）；吉米 §4【527】–【533】"
      },
      {
        id: "t2", name: R`两端都无穷：从中间拆开`, level: "期末",
        signal: R`积分区间是 ==$(-\infty,+\infty)$==`,
        example: { q: R`计算 $\int_{-\infty}^{+\infty}\dfrac{\mathrm dx}{x^2+2x+2}$。`, src: "教材 习题5-4 第1(6)题 p256" },
        idea: {
          key: R`在任一点 $c$ 处拆成两个，==两个都收敛才收敛==；原函数两端极限都存在时可以直接写 $F(+\infty)-F(-\infty)$。`,
          how: [
            R`++求原函数++ $F(x)$`,
            R`++分别求++ $F(+\infty)$ 和 $F(-\infty)$，两个都存在才收敛`,
            R`++相减++ 得结果`
          ],
          refs: [
            { src: "教材 p251", text: R`如果反常积分 $\int_{-\infty}^0f(x)\,\mathrm dx$ 与 $\int_0^{+\infty}f(x)\,\mathrm dx$ 均收敛，那么称反常积分 $\int_{-\infty}^{+\infty}f(x)\,\mathrm dx$ 收敛` }
          ]
        },
        think: R`分母配方 $(x+1)^2+1$，原函数是 $\arctan(x+1)$，两端极限分别是 $\pm\frac\pi2$。`,
        first: R`配方：$x^2+2x+2=(x+1)^2+1$，原函数 $F(x)=\arctan(x+1)$`,
        steps: [
          R`++两端极限++：$F(+\infty)=\lim_{x\to+\infty}\arctan(x+1)=\dfrac\pi2$，$F(-\infty)=-\dfrac\pi2$，都存在，积分收敛`,
          R`++相减++：原式 $=[\arctan(x+1)]_{-\infty}^{+\infty}=\dfrac\pi2-\left(-\dfrac\pi2\right)$`,
          R`**++下结论++** 原式 $=\pi$`
        ],
        pitfall: R`!!用 $\lim_{t\to+\infty}\int_{-t}^{t}$ 代替定义!!，或看到奇函数就写 0：$\int_{-\infty}^{+\infty}\frac{x}{1+x^2}\,\mathrm dx$ 发散，不是 0`,
        practice: "教材 例1（p252）、习题5-4 第1(6)题（p256）；吉米 §4【527】–【533】中 $(-\infty,+\infty)$ 上的题"
      },
      {
        id: "t3", name: "反常积分的分部积分", level: "期末",
        signal: R`被积函数是 ==$\ln$、$\arctan$ 或多项式乘 $\frac1{x^2}$、$\mathrm e^{-x}$== 等，区间到 $+\infty$`,
        example: { q: R`计算 $\int_1^{+\infty}\dfrac{\ln(1+x)}{x^2}\,\mathrm dx$。`, src: "武忠祥严选题 第5章 填空4 p41（答案 p46）" },
        idea: {
          key: R`和定积分分部一样选 $u$、$\mathrm dv$；==$[uv]$ 在无穷端求极限==，剩下的积分常常是有理函数，拆项后==合并成一个对数再取极限==。`,
          how: [
            R`++分部++：$\frac{\mathrm dx}{x^2}=\mathrm d\left(-\frac1x\right)$，让 $\ln$、$\arctan$ 作 $u$`,
            R`++算 $[uv]$++：无穷端用洛必达等求极限`,
            R`++剩下的积分++：拆项后合并成 $\ln\frac{x}{1+x}$ 这样的形式，再代极限`
          ],
          refs: [
            { src: "武忠祥讲义 题型二 例1 p141", text: R`$\int_1^{+\infty}\frac{\arctan x}{x^2}\,\mathrm dx=-\int_1^{+\infty}\arctan x\,\mathrm d\left(\frac1x\right)$，分部后余下 $\int_1^{+\infty}\frac{\mathrm dx}{x(1+x^2)}$` }
          ]
        },
        think: R`$\ln(1+x)$ 求导变成有理函数，$\frac1{x^2}$ 积分得 $-\frac1x$；分部后剩 $\int\frac{\mathrm dx}{x(1+x)}$，拆成 $\frac1x-\frac1{1+x}$。`,
        first: R`原式 $=-\int_1^{+\infty}\ln(1+x)\,\mathrm d\left(\dfrac1x\right)=\left[-\dfrac{\ln(1+x)}x\right]_1^{+\infty}+\int_1^{+\infty}\dfrac{\mathrm dx}{x(1+x)}$`,
        steps: [
          R`++第一项++：$\lim_{x\to+\infty}\dfrac{\ln(1+x)}x=0$（洛必达），所以 $\left[-\dfrac{\ln(1+x)}x\right]_1^{+\infty}=0-(-\ln2)=\ln2$`,
          R`++第二项拆项++：$\dfrac1{x(1+x)}=\dfrac1x-\dfrac1{1+x}$，原函数 $\ln\dfrac x{1+x}$`,
          R`++合并后取极限++：$\left[\ln\dfrac x{1+x}\right]_1^{+\infty}=\ln1-\ln\dfrac12=\ln2$`,
          R`**++下结论++** 原式 $=\ln2+\ln2=2\ln2$（武忠祥严选题 答案 p46）`
        ],
        pitfall: R`第二项!!拆成 $\int_1^{+\infty}\frac{\mathrm dx}x-\int_1^{+\infty}\frac{\mathrm dx}{1+x}$ 两个发散积分!!，写成 $\infty-\infty$；要先合并原函数 $\ln x-\ln(1+x)=\ln\frac x{1+x}$ 再取极限`,
        practice: "武忠祥讲义 题型二 例1、例3（p141）；教材 例2（p252）、习题5-4 第4题（p257）；吉米 §4【534】–【539】"
      },
      {
        id: "t4", name: "瑕积分：先找瑕点", level: "期末",
        signal: R`积分限有限，但被积函数在==端点处无界==：分母为 0、$\sqrt{1-u^2}$ 中 $u\to1$、$\ln x$ 中 $x\to0^+$`,
        example: { q: R`计算 $\int_1^{\mathrm e}\dfrac{\mathrm dx}{x\sqrt{1-\ln^2x}}$。`, src: "教材 习题5-4 第1(10)题 p256" },
        idea: {
          key: R`==先找瑕点并写出来==，再求原函数，在瑕点一端代单侧极限 $F(b^-)$ 或 $F(a^+)$。`,
          how: [
            R`++找瑕点++：逐个检查使分母为 0 或函数无界的点`,
            R`++求原函数++：凑微分、换元都可以`,
            R`++瑕点端代单侧极限++，原函数在瑕点连续时就是直接代入`
          ],
          refs: [
            { src: "教材 p254", text: R`如果 $a$ 为 $f(x)$ 的瑕点，那么 $\int_a^bf(x)\,\mathrm dx=F(b)-F(a^+)=[F(x)]_{a^+}^b$` }
          ]
        },
        think: R`$x=\mathrm e$ 时 $\ln x=1$，根号为 0，这是瑕点；$\frac{\mathrm dx}x=\mathrm d(\ln x)$，凑成 $\frac{\mathrm du}{\sqrt{1-u^2}}$。`,
        first: R`瑕点：$x=\mathrm e$（$1-\ln^2x\to0$）；令 $u=\ln x$，$x:1\to\mathrm e^-$ 对应 $u:0\to1^-$`,
        steps: [
          R`++换元++：原式 $=\int_0^1\dfrac{\mathrm du}{\sqrt{1-u^2}}$，瑕点 $u=1$`,
          R`++求原函数++：$\arcsin u$，它在 $u=1$ 处左连续`,
          R`++代极限++：$[\arcsin u]_0^{1^-}=\lim_{u\to1^-}\arcsin u-0=\dfrac\pi2$`,
          R`**++下结论++** 原式 $=\dfrac\pi2$，收敛`
        ],
        pitfall: R`!!没意识到这是反常积分!!，结果虽然碰巧对，但写法上要体现瑕点；遇到原函数在瑕点处不存在极限时，就会把发散的积分算出一个数`,
        practice: "教材 例4（p254–255）、习题5-4 第1(7)(9)(10)题、第5题（p256–257）；吉米 §4【540】–【545】"
      },
      {
        id: "t5", name: "瑕点在区间内部：拆开分别判断", level: "期末",
        signal: R`看起来是定积分，但区间==内部==有使分母为 0 的点，如 $\int_{-1}^1\frac{\mathrm dx}{x^2}$、$\int_0^2\frac{\mathrm dx}{(1-x)^2}$`,
        example: { q: R`讨论 $\int_{-1}^1\dfrac{\mathrm dx}{x^2}$ 的收敛性。`, src: "教材 例5 p255" },
        idea: {
          key: R`在瑕点 $c$ 处拆成两段，==逐段判断，有一段发散整个就发散==。`,
          how: [
            R`++找内部瑕点++ $c$`,
            R`++拆开++：$\int_a^b=\int_a^c+\int_c^b$`,
            R`++逐段计算++，任一段发散即结束`
          ],
          refs: [
            { src: "教材 p255", text: R`如果疏忽了 $x=0$ 是被积函数的瑕点，就会得到以下的错误结果：$\int_{-1}^1\frac{\mathrm dx}{x^2}=\left[-\frac1x\right]_{-1}^1=-1-1=-2$.` }
          ]
        },
        think: R`被积函数恒正，结果却可能算出负数，这就是没拆开的信号。$\frac1{x^2}$ 在 0 附近是 $q=2\geqslant1$ 的 q 积分。`,
        first: R`$x=0$ 是瑕点，拆成 $\int_{-1}^0\dfrac{\mathrm dx}{x^2}+\int_0^1\dfrac{\mathrm dx}{x^2}$`,
        steps: [
          R`++算一段++：$\int_0^1\dfrac{\mathrm dx}{x^2}=\left[-\dfrac1x\right]_{0^+}^1=-1-\lim_{x\to0^+}\left(-\dfrac1x\right)=+\infty$，发散`,
          R`++判断++：有一段发散，整个积分发散`,
          R`**++下结论++** $\int_{-1}^1\dfrac{\mathrm dx}{x^2}$ 发散`
        ],
        pitfall: R`!!直接代上下限得 $-2$!!：正的被积函数积分得负值，本身就不合理（教材 p255）`,
        practice: "教材 例5（p255）、习题5-4 第1(8)题（p256）；吉米 §4【540】–【545】中瑕点在内部的题"
      },
      {
        id: "t6", name: "换元求反常积分", level: "期末",
        signal: R`被积函数含 ==$\sqrt{x}$、$\sqrt{x^2-1}$、$\sqrt{x(x+1)^3}$== 等根式，或同时有无穷端和瑕点`,
        example: { q: R`计算 $\int_1^{+\infty}\dfrac{\mathrm dx}{x\sqrt{x^2-1}}$。`, src: "武忠祥严选题 第5章 填空5 p41（答案 p46）" },
        idea: {
          key: R`用==单调的代换==去掉根号，同时换限；换完常常==变成普通定积分==，就不用再取极限。`,
          how: [
            R`++找反常处++：无穷端、瑕点都标出来`,
            R`++选单调代换++：$\sqrt{x^2-1}$ 用 $x=\sec t$；$\sqrt x$ 用 $t=\sqrt x$`,
            R`++换限++：无穷端、瑕点对应新变量的值，算新积分`
          ],
          refs: [
            { src: "教材 p256", text: R`反常积分也可以像定积分那样换元（在换元函数单调的假定下）` }
          ]
        },
        think: R`$x=1$ 是瑕点，上限是 $+\infty$，两种反常都有；$x=\sec t$ 时 $\sqrt{x^2-1}=\tan t$，$\mathrm dx=\sec t\tan t\,\mathrm dt$，正好约掉。`,
        first: R`令 $x=\sec t$，$t\in\left[0,\dfrac\pi2\right)$ 上单调，$x=1\to t=0$，$x\to+\infty\to t\to\dfrac\pi2^-$；此时 $\tan t\geqslant0$，$\sqrt{x^2-1}=\tan t$`,
        steps: [
          R`++换元++：$\dfrac{\mathrm dx}{x\sqrt{x^2-1}}=\dfrac{\sec t\tan t\,\mathrm dt}{\sec t\tan t}=\mathrm dt$`,
          R`++变成定积分++：原式 $=\int_0^{\frac\pi2}\mathrm dt$`,
          R`**++下结论++** 原式 $=\dfrac\pi2$（武忠祥严选题 答案 p46）`
        ],
        pitfall: R`代换在区间上!!不单调!!或开根号没看符号；本题 $t\in\left[0,\frac\pi2\right)$ 上 $\tan t\geqslant0$ 才能直接去根号`,
        practice: "教材 例7（p256）；武忠祥讲义 题型二 例2（p141，$x-1=\sec t$）；吉米 §4【546】–【549】"
      },
      {
        id: "t7", name: "用 p 积分、q 积分定参数", level: "期末",
        signal: R`问"$k$（或 $p$）取何值时收敛"，被积函数能化成 ==$\frac1{x^p}$ 或 $\frac1{(x-a)^q}$== 的样子`,
        example: { q: R`当 $k$ 为何值时，反常积分 $\int_2^{+\infty}\dfrac{\mathrm dx}{x(\ln x)^k}$ 收敛？当 $k$ 为何值时发散？`, src: "教材 习题5-4 第3题 p256" },
        idea: {
          key: R`换元化成标准的 p 积分或 q 积分，==直接套结论==；也可以分 $k=1$、$k\neq1$ 求原函数后取极限。`,
          how: [
            R`++化标准形++：换元或直接看被积函数的形状`,
            R`++套结论++：$\int^{+\infty}\frac{\mathrm du}{u^p}$ 是 $p>1$ 收敛；$\int_0\frac{\mathrm du}{u^q}$ 是 $q<1$ 收敛`,
            R`++分情况写结论++，收敛时可顺便求值`
          ],
          refs: [
            { src: "教材 p253", text: R`这反常积分当 $p>1$ 时收敛，其值为 $\frac{a^{1-p}}{p-1}$；当 $p\leqslant1$ 时发散.` }
          ]
        },
        think: R`$\frac{\mathrm dx}x=\mathrm d(\ln x)$，令 $u=\ln x$，就成了 $\int_{\ln2}^{+\infty}\frac{\mathrm du}{u^k}$，下限 $\ln2>0$，正是 p 积分。`,
        first: R`令 $u=\ln x$（单调），$x=2\to u=\ln2$，$x\to+\infty\to u\to+\infty$：原式 $=\int_{\ln2}^{+\infty}\dfrac{\mathrm du}{u^k}$`,
        steps: [
          R`++套 p 积分++：$\ln2>0$，由教材 例3，$k>1$ 收敛，$k\leqslant1$ 发散`,
          R`++求值++：$k>1$ 时 $\int_{\ln2}^{+\infty}\dfrac{\mathrm du}{u^k}=\dfrac{(\ln2)^{1-k}}{k-1}$`,
          R`**++下结论++** $k>1$ 时收敛，值为 $\dfrac{(\ln2)^{1-k}}{k-1}$；$k\leqslant1$ 时发散`
        ],
        pitfall: R`!!把 p 积分和 q 积分的条件记反!!：无穷远处 $p>1$ 收敛，瑕点处 $q<1$ 收敛；$p=1$ 和 $q=1$ 都发散`,
        practice: "教材 例3、例6（p253、p255）、习题5-4 第3题（p256）；武忠祥讲义 题型一 例1(D)（p138–139）"
      },
      {
        id: "t8", name: "判断反常积分的敛散性", level: "拔高",
        signal: R`选择题问"下列反常积分收敛（发散）的是"，或含参数问收敛范围，==原函数不好求==`,
        example: { q: R`下列反常积分中发散的是（　）。(A) $\int_{-1}^1\dfrac{\mathrm dx}{\sin x}$　(B) $\int_{-1}^1\dfrac{\mathrm dx}{\sqrt{1-x^2}}$　(C) $\int_0^{+\infty}\mathrm e^{-x^2}\,\mathrm dx$　(D) $\int_2^{+\infty}\dfrac{\mathrm dx}{x\ln^2x}$`, src: "武忠祥讲义 题型一 例1 p138–139" },
        idea: {
          key: R`找出每个"反常"处，看被积函数在那里和 ==$\frac1{x^p}$ 或 $\frac1{(x-a)^q}$ 同阶==，用 p、q 积分的结论判断（极限形式的比较判别法）。`,
          how: [
            R`++找反常处++：无穷端、瑕点（含内部瑕点）`,
            R`++求等价++：在反常处把被积函数换成等价的幂函数`,
            R`++对照++ p 积分、q 积分，每一处都收敛才收敛`
          ],
          refs: [
            { src: "武忠祥讲义 定理2 p137", text: R`设 $f(x),g(x)$ 在 $[a,+\infty)$ 上非负连续，且 $\lim_{x\to+\infty}\frac{f(x)}{g(x)}=\lambda$（有限或无穷），则 (1) 当 $\lambda>0$ 时，$\int_a^{+\infty}f(x)\,\mathrm dx$ 与 $\int_a^{+\infty}g(x)\,\mathrm dx$ 同敛散` }
          ]
        },
        think: R`(A) 是奇函数，但 0 是内部瑕点，不能直接说是 0；$x\to0$ 时 $\frac1{\sin x}\sim\frac1x$，是 $q=1$ 的情形。`,
        first: R`(A) 中 $x=0$ 是内部瑕点，拆出 $\int_0^1\dfrac{\mathrm dx}{\sin x}$；$x\to0^+$ 时 $\dfrac1{\sin x}\sim\dfrac1x$`,
        steps: [
          R`++判 (A)++：$\int_0^1\dfrac{\mathrm dx}x$ 是 $q=1$，发散，所以 $\int_0^1\dfrac{\mathrm dx}{\sin x}$ 发散，(A) 发散`,
          R`++验 (B)++：$=[\arcsin x]_{-1}^1=\pi$ 收敛；(C)：$x\geqslant1$ 时 $\mathrm e^{-x^2}\leqslant\mathrm e^{-x}$，收敛`,
          R`++验 (D)++：令 $u=\ln x$ 化为 $\int_{\ln2}^{+\infty}\dfrac{\mathrm du}{u^2}=\dfrac1{\ln2}$，收敛`,
          R`**++下结论++** 选 (A)（武忠祥讲义 p139）`
        ],
        pitfall: R`!!看到 (A) 是对称区间上的奇函数就说积分为 0!!：奇偶性只对收敛的积分有用，先找瑕点`,
        practice: "武忠祥讲义 题型一 例1–例4（p138–140）；武忠祥严选题 第5章 选择6、7（p39）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`$\int_{-1}^1\dfrac{\mathrm dx}{x^2}=\left[-\dfrac1x\right]_{-1}^1=-1-1=-2$`, why: R`$x=0$ 是区间内部的瑕点，牛顿-莱布尼茨公式要求被积函数在闭区间上连续；被积函数恒正，结果却为负`, right: R`在 0 处拆开，$\int_0^1\frac{\mathrm dx}{x^2}=+\infty$ 发散，所以原积分发散（教材 例5 p255）`, test: R`$\int_0^2\dfrac{\mathrm dx}{(1-x)^2}$ 等于多少？`, ans: R`发散（$x=1$ 是内部瑕点，$q=2\geqslant1$）；直接代限会错得 $-2$`, link: "题型 5、知识点 6" },
      { id: "e2", wrong: R`$\int_{-\infty}^{+\infty}\dfrac{x}{1+x^2}\,\mathrm dx=0$，因为被积函数是奇函数（或 $\lim_{t\to+\infty}\int_{-t}^t=0$）`, why: R`定义要求拆成 $\int_{-\infty}^0$ 和 $\int_0^{+\infty}$，两个都收敛才收敛；而 $\int_0^{+\infty}\frac{x}{1+x^2}\,\mathrm dx=\left[\frac12\ln(1+x^2)\right]_0^{+\infty}=+\infty$`, right: R`原积分发散；奇偶性只能在确认收敛后使用（教材 定义1(3) p251）`, test: R`$\int_{-\infty}^{+\infty}x\mathrm e^{-x^2}\,\mathrm dx$ 等于多少？`, ans: R`两半都收敛（$\int_0^{+\infty}x\mathrm e^{-x^2}\,\mathrm dx=\frac12$），所以等于 0`, link: "题型 2、知识点 2" },
      { id: "e3", wrong: R`$\int_0^1\ln x\,\mathrm dx=[x\ln x-x]_0^1=-1-(0\cdot\ln0-0)$，"$0\cdot\ln0=0$"`, why: R`$\ln x$ 在 $x\to0^+$ 时无界，这是瑕积分；$\ln 0$ 没有意义，代下限要求极限`, right: R`$=-1-\lim_{x\to0^+}(x\ln x-x)=-1-0=-1$，其中 $\lim_{x\to0^+}x\ln x=0$ 用洛必达（教材 习题5-4 第5题 p257）`, test: R`$\int_0^1\dfrac{\ln x}{\sqrt x}\,\mathrm dx$ 有瑕点吗？在哪？`, ans: R`有，$x=0$；值为 $-4$`, link: "题型 4、知识点 5" },
      { id: "e4", wrong: R`$\int_0^{+\infty}\dfrac{x\mathrm e^{-x}}{(1+\mathrm e^{-x})^2}\,\mathrm dx=\left[\dfrac{x}{1+\mathrm e^{-x}}\right]_0^{+\infty}-\int_0^{+\infty}\dfrac{\mathrm dx}{1+\mathrm e^{-x}}=\infty-\infty$，没法算`, why: R`$\frac{\mathrm e^{-x}}{(1+\mathrm e^{-x})^2}$ 的原函数取成了 $\frac1{1+\mathrm e^{-x}}$，在无穷远处趋于 1，与 $x$ 相乘发散；原函数相差常数，可以换一个在无穷远处趋于 0 的`, right: R`改用 $\frac{\mathrm e^{-x}}{(1+\mathrm e^{-x})^2}=\frac{\mathrm e^{x}}{(1+\mathrm e^{x})^2}$，原函数取 $-\frac1{1+\mathrm e^x}$：原式 $=\left[-\frac{x}{1+\mathrm e^x}\right]_0^{+\infty}+\int_0^{+\infty}\frac{\mathrm dx}{1+\mathrm e^x}=0+\ln2=\ln2$（武忠祥讲义 题型二 例3 p141）`, test: R`分部积分后出现 $\infty-\infty$，说明什么？`, ans: R`不能断定发散；常是原函数常数取得不好或应该先合并再取极限`, link: "题型 3、知识点 8" },
      { id: "e5", wrong: R`$\int_0^1\dfrac{\mathrm dx}{x^2}$ 收敛，因为"$p=2>1$"`, why: R`把无穷限的 p 积分结论搬到了瑕积分上；瑕点附近要 $q<1$ 才收敛，方向正好相反`, right: R`$\int_0^1\frac{\mathrm dx}{x^q}$：$q<1$ 收敛、$q\geqslant1$ 发散，$q=2$ 发散（教材 例6 p255）；$\int_1^{+\infty}\frac{\mathrm dx}{x^2}=1$ 才收敛`, test: R`$\int_0^{+\infty}\dfrac{\mathrm dx}{x^p}$ 对哪些 $p$ 收敛？`, ans: R`没有：拆成 $\int_0^1$（要 $p<1$）和 $\int_1^{+\infty}$（要 $p>1$），不能同时满足`, link: "题型 7、知识点 4、知识点 7" }
    ]
  });
})();
