/*
类型: 题型
标题: 高等数学 第7章 第3节 齐次方程 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-08
更新日期: 2026-12-08
状态: 完成

页码一律是印刷页，转换稿页码标记在每页末尾（标记前面的内容属于该页）。
教材 = 同济第八版上册（7.3 在 p302–307：齐次方程定义、u=y/x 代换 p302，积分回代、例1 p303，例2 p304–305，*可化为齐次的方程 p305–307，例3、习题7-3 p307）。
武忠祥讲义 = 第4章（齐次方程 p155，题型一 例1(2) p158–159）。
武忠祥严选题 = 第7章（填空4 p54，填空5、6 p55，解答2 p57，解答4 p58，答案 p62）。
张宇30讲 = 第15讲（齐次型 p383，例15.6 p383）。
吉米 = 第12章 齐次【1209】–【1223】。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "7.3",
    chapter: 7,
    title: "齐次方程",
    pages: "教材 p302–307",
    sources: [
      "教材 第七章第三节 p302–307",
      "武忠祥讲义 第4章 齐次方程 p155",
      "武忠祥严选题 第7章 填空4–6（p54–55），解答2、4（p57–58），答案 p62",
      "张宇30讲 第15讲 齐次型 p383",
      "吉米 第12章【1209】–【1223】"
    ],
    updated: "2026-12-08",

    framework: {
      main: R`右端能写成 ==$\varphi\left(\frac yx\right)$== 的一阶方程叫齐次方程。==令 $u=\frac yx$，$y=xu$，$y'=u+xu'$==，代入后得 $xu'=\varphi(u)-u$，变成可分离变量的方程；解出后==用 $\frac yx$ 换回 $u$==。若写成 $\frac xy$ 更方便，就把 $x$ 当未知函数、令 $v=\frac xy$。$\frac{ax+by+c}{a_1x+b_1y+c_1}$ 型平移坐标后也能化成齐次。`,
      nodes: [
        { id: "HOM", go: "p1", col: 0, row: 0, kind: "func", label: "齐次方程", sub: R`$y'=\varphi\left(\frac yx\right)$` },
        { id: "SUBU", go: "p2", col: 1, row: 0, kind: "build", label: R`令 $u=\frac yx$`, sub: R`$y'=u+xu'$` },
        { id: "SEP", go: "p2", col: 2, row: 0, kind: "build", label: "可分离", sub: R`$\frac{\mathrm du}{\varphi(u)-u}=\frac{\mathrm dx}x$` },
        { id: "XY", go: "p3", col: 1, row: 1, kind: "prop", label: R`令 $v=\frac xy$`, sub: R`把 $x$ 当未知函数` },
        { id: "SHIFT", go: "p4", col: 0, row: 1, kind: "map", label: "可化为齐次", sub: R`平移 $x=X+h$，$y=Y+k$` },
        { id: "BACK", go: "p2", col: 2, row: 1, kind: "prop", label: "回代", sub: R`$u$ 换回 $\frac yx$` }
      ],
      edges: [
        { from: "HOM", to: "SUBU", label: "换元" },
        { from: "SUBU", to: "SEP", label: "代入化简" },
        { from: "SEP", to: "BACK", label: "积分后" },
        { from: "SUBU", to: "XY", label: "x、y 对调" },
        { from: "SHIFT", to: "HOM", label: "去掉常数项" }
      ],
      keys: [
        { q: R`怎样判断齐次方程？`, a: R`把 $y'$ 解出来，右端==分子分母各项次数相同==（同除以 $x^k$ 后只剩 $\frac yx$），或含 $\sin\frac yx$、$\ln\frac yx$ 之类，就能写成 $\varphi\left(\frac yx\right)$（教材 p302）。` },
        { q: R`齐次方程的解法？`, a: R`令 ==$u=\frac yx$，$y'=u+x\frac{\mathrm du}{\mathrm dx}$==，得 $x\frac{\mathrm du}{\mathrm dx}=\varphi(u)-u$；分离变量 $\frac{\mathrm du}{\varphi(u)-u}=\frac{\mathrm dx}x$ 积分；==最后用 $\frac yx$ 代回 $u$==（教材 p302–303）。` },
        { q: R`$\frac{\mathrm dy}{\mathrm dx}=\frac{ax+by+c}{a_1x+b_1y+c_1}$ 怎么办？`, a: R`令 $x=X+h$，$y=Y+k$，选 $h$、$k$ 使 ==$ah+bk+c=0$，$a_1h+b_1k+c_1=0$==，化为齐次方程（要求 $\frac{a_1}a\neq\frac{b_1}b$）；若 $\frac{a_1}a=\frac{b_1}b$，令 $v=ax+by$ 化为可分离（教材 p305–307）。` }
      ]
    },

    points: [
      {
        group: "一、齐次方程",
        items: [
          {
            id: "p1", kind: "定义", name: "齐次方程", page: "教材 p302；武忠祥讲义 p155",
            body: R`如果一阶微分方程可化成 $$\frac{\mathrm dy}{\mathrm dx}=\varphi\left(\frac yx\right)$$的形式，就称为==齐次方程==。例如 $(xy-y^2)\,\mathrm dx-(x^2-2xy)\,\mathrm dy=0$ 可化为 $\frac{\mathrm dy}{\mathrm dx}=\frac{\frac yx-\left(\frac yx\right)^2}{1-2\frac yx}$。`,
            notes: [
              R`判断：$P(x,y)\,\mathrm dx+Q(x,y)\,\mathrm dy=0$ 中 ==$P$、$Q$ 是同次的齐次函数==（每项 $x$、$y$ 次数之和相同）`,
              R`这里的"齐次"和后面"齐次线性方程"（右端为 0）!!不是一回事!!`
            ],
            quiz: R`$y'=\frac yx(1+\ln y-\ln x)$ 是齐次方程吗？`
          },
          {
            id: "p2", kind: "方法", name: R`代换 u = y/x`, page: "教材 p302–303",
            body: R`令 $u=\dfrac yx$，则 $y=xu$，$\dfrac{\mathrm dy}{\mathrm dx}=u+x\dfrac{\mathrm du}{\mathrm dx}$，代入得 $$x\frac{\mathrm du}{\mathrm dx}=\varphi(u)-u\ \Rightarrow\ \frac{\mathrm du}{\varphi(u)-u}=\frac{\mathrm dx}x.$$两端积分后，再==以 $\frac yx$ 代替 $u$==，便得通解。`,
            notes: [
              R`!!$y'$ 不是 $u'$!!，要用乘积求导 $y'=u+xu'$`,
              R`$\varphi(u)-u=0$ 的根 $u_0$ 对应解 $y=u_0x$，分离时可能丢掉`,
              R`教材例1：$y^2+x^2y'=xyy'$，通解 $y=C\mathrm e^{\frac yx}$（p303）`
            ],
            quiz: R`$y'=\frac yx+\tan\frac yx$ 代换后是什么方程？`
          },
          {
            id: "p3", kind: "方法", name: R`把 x 当未知函数：v = x/y`, page: "教材 例2 p304–305",
            body: R`若方程写成 $\dfrac{\mathrm dx}{\mathrm dy}=\psi\left(\dfrac xy\right)$ 更自然（如含 $\frac xy$ 或 $\sqrt{x^2+y^2}$ 而以 $y$ 为自变量），令 $v=\dfrac xy$，$x=yv$，$\dfrac{\mathrm dx}{\mathrm dy}=v+y\dfrac{\mathrm dv}{\mathrm dy}$。`,
            notes: [
              R`教材例2（聚光镜）：$\frac{\mathrm dx}{\mathrm dy}=\frac xy+\sqrt{\left(\frac xy\right)^2+1}$，解得 $y^2=2C\left(x+\frac C2\right)$，是焦点在原点的抛物线`,
              R`方程里 $\mathrm dy$ 前的系数比 $\mathrm dx$ 前的复杂时，常把 $x$ 看成 $y$ 的函数`
            ],
            quiz: R`$(x-2y)\,\mathrm dy=2y\,\mathrm dx$ 写成 $\frac{\mathrm dx}{\mathrm dy}$ 是什么？`
          }
        ]
      },
      {
        group: "二、可化为齐次的方程",
        items: [
          {
            id: "p4", kind: "方法", name: "分式线性型：平移坐标", page: "教材 p305–307，例3 p307",
            body: R`$\dfrac{\mathrm dy}{\mathrm dx}=\dfrac{ax+by+c}{a_1x+b_1y+c_1}$：令 $x=X+h$，$y=Y+k$，$h$、$k$ 满足 $$\begin{cases}ah+bk+c=0,\\a_1h+b_1k+c_1=0,\end{cases}$$则化为齐次方程 $\dfrac{\mathrm dY}{\mathrm dX}=\dfrac{aX+bY}{a_1X+b_1Y}$（要求 $\frac{a_1}a\neq\frac{b_1}b$）。若 $\frac{a_1}a=\frac{b_1}b=\lambda$，令 $v=ax+by$，化为可分离。`,
            notes: [
              R`$(h,k)$ 就是两直线 $ax+by+c=0$、$a_1x+b_1y+c_1=0$ 的交点`,
              R`教材例3：$(2x+y-4)\,\mathrm dx+(x+y-1)\,\mathrm dy=0$，$h=3$，$k=-2$，通解 $2x^2+2xy+y^2-8x-2y=C$`,
              R`教材标 *，期末不作要求`
            ],
            quiz: R`$y'=\frac{x+y+1}{x+y-1}$ 该用哪种代换？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: R`齐次方程：令 u = y/x`, level: "期末",
        signal: R`解出 $y'$ 后分子分母==各项次数相同==`,
        example: { q: R`解方程 $y^2+x^2\dfrac{\mathrm dy}{\mathrm dx}=xy\dfrac{\mathrm dy}{\mathrm dx}$。`, src: "教材 例1 p303" },
        idea: {
          key: R`解出 $y'=\frac{y^2}{xy-x^2}$，上下同除 $x^2$ 化成 $\frac yx$ 的函数，==令 $u=\frac yx$==。`,
          how: [R`++化成 $\varphi(\frac yx)$++`, R`++换元++ $y'=u+xu'$`, R`++分离积分++`, R`++回代++ $u=\frac yx$`],
          refs: [{ src: "教材 p302", text: R`求出积分后，再以 $\frac yx$ 代替 $u$，便得所给齐次方程的通解.` }]
        },
        think: R`$\frac{y^2}{xy-x^2}=\frac{u^2}{u-1}$。`,
        first: R`$u+x\dfrac{\mathrm du}{\mathrm dx}=\dfrac{u^2}{u-1}$，即 $x\dfrac{\mathrm du}{\mathrm dx}=\dfrac u{u-1}$`,
        steps: [
          R`++分离++：$\left(1-\dfrac1u\right)\mathrm du=\dfrac{\mathrm dx}x$`,
          R`++积分++：$u-\ln|u|+C_1=\ln|x|$，即 $\ln|xu|=u+C_1$`,
          R`**++下结论++** $\ln|y|=\dfrac yx+C_1$，或 $y=C\mathrm e^{\frac yx}$`
        ],
        pitfall: R`代换后写成 $u'=\frac{u^2}{u-1}$，!!忘了 $y'=u+xu'$!!`,
        practice: "教材 习题7-3 第1、2题（p307）；吉米【1209】–【1223】"
      },
      {
        id: "t2", name: R`含 sin(y/x)、ln(y/x) 的齐次方程`, level: "期末",
        signal: R`方程里直接出现 $\sin\frac yx$、$\ln\frac yx$、$\mathrm e^{\frac yx}$`,
        example: { q: R`求方程 $xy'-x\sin\dfrac yx-y=0$ 的通解。`, src: "武忠祥严选题 第7章 填空4 p54（答案 p62）" },
        idea: {
          key: R`两边除以 $x$：$y'=\sin\frac yx+\frac yx$，令 $u=\frac yx$ 后 ==$u$ 抵消==，只剩 $xu'=\sin u$。`,
          how: [R`++除以 $x$++`, R`++换元++`, R`++积分++：$\int\frac{\mathrm du}{\sin u}=\ln\left|\tan\frac u2\right|$`],
          refs: [{ src: "武忠祥严选题 p62", text: R`$\tan\frac y{2x}=Cx$` }]
        },
        think: R`$\csc u$ 的原函数 $\ln|\csc u-\cot u|=\ln\left|\tan\frac u2\right|$。`,
        first: R`$u+xu'=\sin u+u$，$\dfrac{\mathrm du}{\sin u}=\dfrac{\mathrm dx}x$`,
        steps: [
          R`++积分++：$\ln\left|\tan\dfrac u2\right|=\ln|x|+\ln|C|$`,
          R`**++下结论++** $\tan\dfrac y{2x}=Cx$`
        ],
        pitfall: R`$\int\frac{\mathrm du}{\sin u}$ !!记错成 $\ln|\sin u|$!!`,
        practice: "教材 习题7-3 第1(2)(5)题（p307）；武忠祥严选题 填空5（p55）、解答4（p58）"
      },
      {
        id: "t3", name: R`把 x 当未知函数：令 v = x/y`, level: "期末",
        signal: R`以 $y$ 为自变量时更像齐次，或 $\mathrm dy$ 的系数含 $x$ 的一次式`,
        example: { q: R`求 $(x-2y)\,\mathrm dy=2y\,\mathrm dx$ 的通解。`, src: "武忠祥严选题 第7章 解答2 p57（答案 p62）" },
        idea: {
          key: R`写成 $\frac{\mathrm dx}{\mathrm dy}=\frac{x-2y}{2y}=\frac12\cdot\frac xy-1$，==令 $v=\frac xy$==。`,
          how: [R`++化成 $\frac{\mathrm dx}{\mathrm dy}=\psi(\frac xy)$++`, R`++换元++ $x'=v+yv'$`, R`++分离积分++，回代`],
          refs: [{ src: "教材 p304", text: R`把 $x$ 看作因变量，$y$ 看作自变量` }]
        },
        think: R`这也是关于 $x$ 的一阶线性方程，两种方法都行。`,
        first: R`$v+y\dfrac{\mathrm dv}{\mathrm dy}=\dfrac v2-1$，即 $y\dfrac{\mathrm dv}{\mathrm dy}=-\dfrac{v+2}2$`,
        steps: [
          R`++分离积分++：$\ln|v+2|=-\dfrac12\ln|y|+C_1$，$(v+2)^2=\dfrac Cy$`,
          R`++回代++：$\left(\dfrac{x+2y}y\right)^2=\dfrac Cy$，$(x+2y)^2=Cy$`,
          R`**++下结论++** $y=C(x+2y)^2$`
        ],
        pitfall: R`硬按 $\frac{\mathrm dy}{\mathrm dx}=\frac{2y}{x-2y}$ 做也能解，但!!分离后的积分更繁!!；看清哪个方向简单`,
        practice: "教材 例2（p304–305）"
      },
      {
        id: "t4", name: "分式线性型：平移化齐次", level: "期末",
        signal: R`$y'=\frac{ax+by+c}{a_1x+b_1y+c_1}$，常数项不为 0`,
        example: { q: R`解方程 $(2x+y-4)\,\mathrm dx+(x+y-1)\,\mathrm dy=0$。`, src: "教材 例3 p307（教材标 *）" },
        idea: {
          key: R`==求两直线交点 $(h,k)$==，令 $x=X+h$，$y=Y+k$ 去掉常数项，变成齐次。`,
          how: [R`++解方程组++ $2h+k-4=0$，$h+k-1=0$`, R`++平移++ 得齐次方程`, R`++令 $u=\frac YX$++ 求解后代回`],
          refs: [{ src: "教材 p307", text: R`得 $h=3$，$k=-2$.` }]
        },
        think: R`平移后 $(2X+Y)\,\mathrm dX+(X+Y)\,\mathrm dY=0$。`,
        first: R`$h=3$，$k=-2$；$\dfrac{\mathrm dY}{\mathrm dX}=-\dfrac{2+u}{1+u}$（$u=\frac YX$）`,
        steps: [
          R`++换元分离++：$-\dfrac{u+1}{u^2+2u+2}\mathrm du=\dfrac{\mathrm dX}X$`,
          R`++积分++：$X^2(u^2+2u+2)=C_2$，即 $Y^2+2XY+2X^2=C_2$`,
          R`**++下结论++** 代 $X=x-3$，$Y=y+2$：$2x^2+2xy+y^2-8x-2y=C$`
        ],
        pitfall: R`!!回代时 $Y=y+2$ 写成 $y-2$!!（$y=Y+k=Y-2$）`,
        practice: "教材 习题7-3 第4题（p307）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`令 $u=\frac yx$ 后 $\frac{\mathrm dy}{\mathrm dx}=\frac{\mathrm du}{\mathrm dx}$`, why: R`$y=xu$ 是乘积，求导要用乘积法则`, right: R`$\frac{\mathrm dy}{\mathrm dx}=u+x\frac{\mathrm du}{\mathrm dx}$（教材 p302）`, test: R`$y'=\frac yx+1$ 的通解？`, ans: R`$xu'=1$，$u=\ln|x|+C$，$y=x(\ln|x|+C)$`, link: "题型 1、知识点 2" },
      { id: "e2", wrong: R`求出 $u$ 的表达式就交卷`, why: R`题目的未知函数是 $y$，$u$ 只是中间变量`, right: R`最后一步用 $\frac yx$ 代回 $u$，写出 $x$、$y$ 的关系`, test: R`$\tan\frac u2=Cx$ 回代后是什么？`, ans: R`$\tan\frac y{2x}=Cx$`, link: "题型 2" },
      { id: "e3", wrong: R`看到方程里有 $\frac yx$ 就当齐次方程`, why: R`要整个右端都能写成 $\frac yx$ 的函数；如 $y'=\frac yx+x$ 多了一项 $x$`, right: R`$y'=\frac yx+x$ 是一阶线性方程（7.4），不是齐次`, test: R`$y'=\frac{y}{x}+\frac{x}{y}$ 是齐次吗？`, ans: R`是，$\frac xy=\frac1u$`, link: "知识点 1" }
    ]
  });
})();
