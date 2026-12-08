/*
类型: 题型
标题: 高等数学 第6章 第2节 定积分在几何学上的应用 —— 知识点和题型梳理
科目: 高等数学
写入者: 高等数学科目项目
创建日期: 2026-12-08
更新日期: 2026-12-08
状态: 完成

页码一律是印刷页，转换稿页码标记在每页末尾（标记前面的内容属于该页）。
教材 = 同济第八版上册（6.2 在 p270–283：直角坐标面积、例1 p270，例2、例3 p271，极坐标面积公式 p272，例4、例5 p273，
旋转体公式、例6 p274，例7、例8 p275（绕 y 轴公式 p275），平行截面、例9 p276，例10 p277，弧长定义 p277–278，
参数/直角坐标弧长公式 p278，极坐标弧长、例11、例12 p279，例13 p280，习题6-2 p280–283（第7题 p281，第20、22题 p282））。
武忠祥讲义 = 武忠祥高等数学辅导讲义（强化）第3章第四节（面积 p142，旋转体 p142–143，柱壳 p143，平行截面 p143，弧长 p143–144，
侧面积 p144；题型一 几何应用 例1 p144，例2 p145，例3 p145–146，例4、例5 p146）。
武忠祥严选题 = 第6章（题目 p47–51，答案 p52，只有答案）。
张宇30讲 = 第10讲 几何应用（面积 p265–267，旋转体 p268–271，平均值 p272，弧长和侧面积 p273–277，习题 p277–282）。
吉米 = 第6章 §1【592】–【630】（只写题号，以纸质书为准）。
复习总纲：解答15 固定考「面积/旋转体 + 最值」，必会；弧长了解。计算用 sympy 验算过（/home/user/verify/6.py）。
*/
(function () {
  const R = String.raw;
  KB.add({
    id: "6.2",
    chapter: 6,
    title: "定积分在几何学上的应用",
    pages: "教材 p270–283",
    sources: [
      "教材 第六章第二节 p270–283",
      "武忠祥讲义 第3章第四节 几何应用 p142–144，题型一 例1–例5 p144–146",
      "武忠祥严选题 第6章（题目 p47–51，答案 p52）",
      "张宇30讲 第10讲 几何应用 p264–282",
      "吉米 第6章 §1【592】–【630】"
    ],
    updated: "2026-12-08",

    framework: {
      main: R`几何应用全是元素法：==面积切成小矩形或小扇形，体积切成薄圆片、薄圆筒或已知面积的薄片，弧长用弧微分 $\mathrm ds$==。做题先画图、求交点，再==选积分变量（$x$ 还是 $y$，哪个不用分段选哪个）==，最后套公式。期末解答题固定考==面积或旋转体体积，再加一个求最值==；绕 $y$ 轴转时==柱壳公式 $2\pi\int x f(x)\,\mathrm dx$== 最省事。`,
      nodes: [
        { id: "AX", go: "p1", col: 0, row: 0, kind: "func", label: "直角坐标面积", sub: R`$\int_a^b(f-g)\,\mathrm dx$` },
        { id: "PAR", go: "p2", col: 1, row: 0, kind: "build", label: "参数方程面积", sub: R`$\int\psi(t)\varphi'(t)\,\mathrm dt$` },
        { id: "POL", go: "p3", col: 2, row: 0, kind: "build", label: "极坐标面积", sub: R`$\frac12\int_\alpha^\beta\rho^2\,\mathrm d\theta$` },
        { id: "VX", go: "p4", col: 0, row: 1, kind: "func", label: R`绕 $x$ 轴体积`, sub: R`$\pi\int_a^bf^2\,\mathrm dx$` },
        { id: "VY", go: "p5", col: 0, row: 2, kind: "build", label: R`绕 $y$ 轴体积`, sub: R`柱壳 $2\pi\int xf\,\mathrm dx$` },
        { id: "SEC", go: "p6", col: 1, row: 2, kind: "prop", label: "平行截面体积", sub: R`$\int_a^bA(x)\,\mathrm dx$` },
        { id: "ARC", go: "p7", col: 1, row: 1, kind: "func", label: "弧长", sub: R`$\int\mathrm ds$` },
        { id: "SURF", go: "p8", col: 2, row: 1, kind: "map", label: "旋转曲面面积", sub: R`$2\pi\int y\,\mathrm ds$` }
      ],
      edges: [
        { from: "AX", to: "PAR", label: "换元 x=φ(t)" },
        { from: "PAR", to: "POL", label: "换扇形元素" },
        { from: "AX", to: "VX", label: "小矩形绕轴转" },
        { from: "VX", to: "VY", label: "换个轴" },
        { from: "VY", to: "SEC", label: "截面推广" },
        { from: "PAR", to: "ARC", label: "弧微分" },
        { from: "ARC", to: "SURF", label: "乘 2πy" }
      ],
      keys: [
        { q: R`三种坐标下的面积公式？`, a: R`直角坐标 ==$A=\int_a^b[f(x)-g(x)]\,\mathrm dx$==（上减下）或 $\int_c^d[\varphi(y)-\psi(y)]\,\mathrm dy$（右减左）；参数方程 ==$A=\int_\alpha^\beta|\psi(t)\varphi'(t)|\,\mathrm dt$==；极坐标 ==$A=\frac12\int_\alpha^\beta\rho^2(\theta)\,\mathrm d\theta$==（教材 p270–272）。` },
        { q: R`旋转体体积的两个公式？`, a: R`绕 $x$ 轴（圆片法）==$V_x=\pi\int_a^bf^2(x)\,\mathrm dx$==；绕 $y$ 轴（柱壳法）==$V_y=2\pi\int_a^bx|f(x)|\,\mathrm dx$==（$a\geqslant0$）。两曲线之间的区域：$V_x=\pi\int_a^b(f^2-g^2)\,\mathrm dx$，$V_y=2\pi\int_a^bx(f-g)\,\mathrm dx$（教材 p274、习题6-2 第20题 p282；武忠祥讲义 p143）。` },
        { q: R`弧长的三个公式？`, a: R`都是 $s=\int\mathrm ds$：==$y=f(x)$：$\int_a^b\sqrt{1+y'^2}\,\mathrm dx$；参数：$\int_\alpha^\beta\sqrt{\varphi'^2+\psi'^2}\,\mathrm dt$；极坐标：$\int_\alpha^\beta\sqrt{\rho^2+\rho'^2}\,\mathrm d\theta$==，下限小于上限（教材 p278–279）。` },
        { q: R`面积/旋转体 + 最值题怎么做？`, a: R`① 画图、求交点，把面积或体积写成==参数的函数== $S(a)$ 或 $V(a)$；② ==求导找驻点==；③ 用二阶导或单调性判断是最大还是最小，比较端点（教材 习题6-2 第12、22题 p281–282）。` }
      ]
    },

    points: [
      {
        group: "一、平面图形的面积",
        items: [
          {
            id: "p1", kind: "公式", name: "直角坐标下的面积", page: "教材 例1 p270、例2 p271；武忠祥讲义 p142",
            body: R`由 $y=f(x)$、$y=g(x)$（$f\geqslant g$）、$x=a$、$x=b$ 围成：$$A=\int_a^b[f(x)-g(x)]\,\mathrm dx\quad(\text{上减下}).$$由 $x=\varphi(y)$、$x=\psi(y)$（$\varphi\geqslant\psi$）、$y=c$、$y=d$ 围成：$A=\int_c^d[\varphi(y)-\psi(y)]\,\mathrm dy$（右减左）。`,
            notes: [
              R`==先求交点定范围==；上下曲线中途交换时要==分段==，或者写成 $\int_a^b|f-g|\,\mathrm dx$`,
              R`选 $x$ 还是 $y$：哪个方向的"上下"或"左右"边界只有一条曲线就选哪个。教材例2 对 $y$ 积分不用分段，对 $x$ 积分要分两段`,
              R`曲线在 $x$ 轴下方时面积是 $-\int f$，!!不能直接积 $f$!!`
            ],
            quiz: R`$y^2=2x$ 与 $y=x-4$ 所围面积，选哪个积分变量？为什么？`
          },
          {
            id: "p2", kind: "公式", name: "参数方程下的面积", page: "教材 例3 p271",
            body: R`边界 $x=\varphi(t)$、$y=\psi(t)$ 时，在 $A=\int_a^by\,\mathrm dx$ 中==换元 $x=\varphi(t)$==：$$A=\int_{\alpha}^{\beta}\psi(t)\varphi'(t)\,\mathrm dt,$$其中 $t=\alpha$ 对应 $x=a$，$t=\beta$ 对应 $x=b$。`,
            notes: [
              R`上下限是 ==$x=a$、$x=b$ 对应的 $t$==，不一定小的在下；椭圆例子里 $x:0\to a$ 对应 $t:\frac\pi2\to0$`,
              R`结论：椭圆面积 $\pi ab$，摆线一拱面积 $3\pi a^2$（教材 例3 p271，习题6-2 第7题 p281）`
            ],
            quiz: R`摆线一拱 $x=a(t-\sin t)$，$y=a(1-\cos t)$ 下方面积的积分怎么写？`
          },
          {
            id: "p3", kind: "公式", name: "极坐标下的面积", page: "教材 p272，例4、例5 p273",
            body: R`曲边扇形 $\rho=\rho(\theta)$，$\alpha\leqslant\theta\leqslant\beta$：小扇形面积 $\mathrm dA=\frac12\rho^2(\theta)\,\mathrm d\theta$，$$A=\frac12\int_\alpha^\beta\rho^2(\theta)\,\mathrm d\theta.$$两曲线之间：$A=\frac12\int_\alpha^\beta(\rho_2^2-\rho_1^2)\,\mathrm d\theta$。`,
            notes: [
              R`==$\theta$ 的范围要让 $\rho\geqslant0$==（或 $\rho^2\geqslant0$）；双纽线 $\rho^2=a^2\cos2\theta$ 只在 $|\theta|\leqslant\frac\pi4$ 等范围有图形`,
              R`有对称性先算一部分再乘倍数：心形线 $\rho=a(1+\cos\theta)$ 面积 $=2\cdot\frac12\int_0^\pi a^2(1+\cos\theta)^2\,\mathrm d\theta=\frac32\pi a^2$（教材 例5 p273）`
            ],
            quiz: R`双纽线 $\rho^2=a^2\cos2\theta$ 的面积怎样列式？`
          }
        ]
      },
      {
        group: "二、体积",
        items: [
          {
            id: "p4", kind: "公式", name: R`绕 x 轴的旋转体体积`, page: "教材 p274，例6 p274，例7 p275",
            body: R`$y=f(x)$、$x=a$、$x=b$、$x$ 轴围成的曲边梯形绕 $x$ 轴：薄圆片 $\mathrm dV=\pi f^2(x)\,\mathrm dx$，$$V_x=\pi\int_a^bf^2(x)\,\mathrm dx.$$两曲线 $0\leqslant g\leqslant f$ 之间：$V_x=\pi\int_a^b[f^2(x)-g^2(x)]\,\mathrm dx$（垫圈）。`,
            notes: [
              R`!!垫圈是 $\pi(f^2-g^2)$ 不是 $\pi(f-g)^2$!!`,
              R`绕 $y=m$ 转：半径是到 $y=m$ 的距离，$V=\pi\int_a^b[(m-g)^2-(m-f)^2]\,\mathrm dx$（$g<f<m$；武忠祥严选题 选择4 p48）`
            ],
            quiz: R`$y=x^2$ 与 $y=x$ 所围图形绕 $x$ 轴，体积的积分怎么写？`
          },
          {
            id: "p5", kind: "公式", name: R`绕 y 轴的旋转体体积：柱壳公式`, page: "教材 p275、习题6-2 第20题 p282；武忠祥讲义 p143",
            body: R`曲线写成 $x=\varphi(y)$ 时，绕 $y$ 轴用圆片：$V=\pi\int_c^d\varphi^2(y)\,\mathrm dy$。区域 $0\leqslant a\leqslant x\leqslant b$，$0\leqslant y\leqslant f(x)$ 绕 $y$ 轴用==柱壳==：薄圆筒 $\mathrm dV=2\pi x f(x)\,\mathrm dx$，$$V_y=2\pi\int_a^bxf(x)\,\mathrm dx.$$`,
            notes: [
              R`柱壳记法：==周长 $2\pi x$ × 高 $f(x)$ × 厚 $\mathrm dx$==；两曲线之间高换成 $f-g$`,
              R`绕 $x=c$ 转：半径换成 $|x-c|$，如 $V=2\pi\int_a^b(c-x)f(x)\,\mathrm dx$（武忠祥讲义 题型一 例2 p145）`,
              R`用圆片法时，曲边梯形绕 $y$ 轴是"大圆柱减去中间部分"，!!直接写 $\pi\int x^2\,\mathrm dy$ 常常算成了另一块!!`
            ],
            quiz: R`$y=\sin x$（$0\leqslant x\leqslant\pi$）与 $x$ 轴所围图形绕 $y$ 轴，体积等于多少？`
          },
          {
            id: "p6", kind: "公式", name: "平行截面面积为已知的立体体积", page: "教材 p276，例9 p276，例10 p277",
            body: R`立体夹在 $x=a$、$x=b$ 两平面之间，过 $x$ 点垂直于 $x$ 轴的截面面积为 $A(x)$（连续），则 $$V=\int_a^bA(x)\,\mathrm dx.$$旋转体是 $A(x)=\pi f^2(x)$ 的特例。`,
            notes: [
              R`关键是==选好截面方向，写出 $A(x)$==：截面是三角形、矩形、半圆等简单图形`,
              R`教材例9：截面是直角三角形，$A(x)=\frac12(R^2-x^2)\tan\alpha$，$V=\frac23R^3\tan\alpha$`
            ],
            quiz: R`底面是半径 $R$ 的圆、垂直于某直径的截面都是正方形的立体，$A(x)$ 是什么？`
          }
        ]
      },
      {
        group: "三、弧长和旋转曲面面积",
        items: [
          {
            id: "p7", kind: "公式", name: "平面曲线的弧长", page: "教材 p277–279，例11、例12 p279，例13 p280",
            body: R`==光滑曲线弧可求长==，弧微分 $\mathrm ds=\sqrt{(\mathrm dx)^2+(\mathrm dy)^2}$：$$s=\int_a^b\sqrt{1+y'^2}\,\mathrm dx,\quad s=\int_\alpha^\beta\sqrt{\varphi'^2(t)+\psi'^2(t)}\,\mathrm dt,\quad s=\int_\alpha^\beta\sqrt{\rho^2+\rho'^2}\,\mathrm d\theta.$$`,
            notes: [
              R`==弧长积分下限必须小于上限==（$\mathrm ds>0$）`,
              R`结论：摆线一拱长 $8a$（教材 例12 p279）；星形线全长 $6a$（武忠祥讲义 例5 p146）`,
              R`开方常用 $1-\cos t=2\sin^2\frac t2$，开出来要加绝对值`
            ],
            quiz: R`$y=\ln x$ 的弧长元素是什么？`
          },
          {
            id: "p8", kind: "公式", name: "旋转曲面的面积（侧面积）", page: "武忠祥讲义 p144；张宇30讲 p273–275",
            body: R`曲线 $y=f(x)\geqslant0$（$a\leqslant x\leqslant b$）绕 $x$ 轴旋转所得曲面面积：$$S=2\pi\int_a^bf(x)\sqrt{1+f'^2(x)}\,\mathrm dx=2\pi\int y\,\mathrm ds.$$参数方程时 $\mathrm ds=\sqrt{x'^2(t)+y'^2(t)}\,\mathrm dt$。`,
            notes: [
              R`元素是==圆台侧面 $2\pi y\,\mathrm ds$==，!!不是圆柱面 $2\pi y\,\mathrm dx$!!（见 6.1 知识点 4）`,
              R`教材正文没有这个公式，考研数一、数二要求；期末不常考`
            ],
            quiz: R`球面面积用这个公式怎么算？`
          }
        ]
      }
    ],

    types: [
      {
        id: "t1", name: R`直角坐标面积：选 x 还是选 y`, level: "期末",
        signal: R`两条曲线（常是抛物线和直线）围成封闭图形，问面积`,
        example: { q: R`计算抛物线 $y^2=2x$ 与直线 $y=x-4$ 所围成的图形的面积。`, src: "教材 例2 p271" },
        idea: {
          key: R`先求交点，再看==哪个方向的边界只有一条曲线==：这里左边界始终是抛物线、右边界始终是直线，==对 $y$ 积分不用分段==。`,
          how: [
            R`++画图求交点++`,
            R`++选变量++：上下（或左右）边界不换曲线的方向`,
            R`++列式++：上减下或右减左`,
            R`++积分++`
          ],
          refs: [
            { src: "教材 p271", text: R`由例 2 可以看到，积分变量选得适当，可使计算方便.` }
          ]
        },
        think: R`对 $x$ 积分时，$[0,2]$ 上下边界是抛物线上下两支，$[2,8]$ 上下边界是抛物线和直线，要分两段。`,
        first: R`联立 $y^2=2x$，$y=x-4$，得交点 $(2,-2)$、$(8,4)$`,
        steps: [
          R`++选 $y$++：$y\in[-2,4]$，右边界 $x=y+4$，左边界 $x=\dfrac{y^2}2$`,
          R`++列式++：$A=\int_{-2}^4\left(y+4-\dfrac{y^2}2\right)\mathrm dy$`,
          R`++积分++：$=\left[\dfrac{y^2}2+4y-\dfrac{y^3}6\right]_{-2}^4=\dfrac{40}3-\left(-\dfrac{14}3\right)$`,
          R`**++下结论++** $A=18$`
        ],
        pitfall: R`对 $x$ 积分时写成 $\int_0^8(\sqrt{2x}-x+4)\,\mathrm dx$，!!忽略了 $[0,2]$ 上下边界是 $\pm\sqrt{2x}$!!`,
        practice: "教材 例1（p270）、习题6-2 第1–4题（p280–281）；武忠祥严选题 填空1–4（p49）；吉米【592】–【601】"
      },
      {
        id: "t2", name: "参数方程面积", level: "期末",
        signal: R`边界曲线用 ==$x=\varphi(t)$，$y=\psi(t)$== 给出（摆线、椭圆、星形线）`,
        example: { q: R`求由摆线 $x=a(t-\sin t)$，$y=a(1-\cos t)$ 的一拱（$0\leqslant t\leqslant2\pi$）与横轴所围成的图形的面积。`, src: "教材 习题6-2 第7题 p281" },
        idea: {
          key: R`先按直角坐标写 $A=\int y\,\mathrm dx$，再==把 $x$、$y$、$\mathrm dx$ 全换成 $t$==，上下限换成对应的 $t$ 值。`,
          how: [
            R`++写直角坐标式++ $A=\int_a^by\,\mathrm dx$`,
            R`++代参数++ $y=\psi(t)$，$\mathrm dx=\varphi'(t)\,\mathrm dt$`,
            R`++换限++ $x=a\to t=\alpha$，$x=b\to t=\beta$`
          ],
          refs: [
            { src: "教材 p271", text: R`应用定积分换元法，令 $x=a\cos t$，则 $y=b\sin t$，$\mathrm dx=-a\sin t\,\mathrm dt$.` }
          ]
        },
        think: R`$x$ 从 0 到 $2\pi a$ 对应 $t$ 从 0 到 $2\pi$，方向一致，不用调换上下限。`,
        first: R`$A=\int_0^{2\pi a}y\,\mathrm dx$，$\mathrm dx=a(1-\cos t)\,\mathrm dt$`,
        steps: [
          R`++代入++：$A=\int_0^{2\pi}a(1-\cos t)\cdot a(1-\cos t)\,\mathrm dt=a^2\int_0^{2\pi}(1-\cos t)^2\,\mathrm dt$`,
          R`++展开++：$(1-\cos t)^2=1-2\cos t+\cos^2t$，在 $[0,2\pi]$ 上积分得 $2\pi-0+\pi=3\pi$`,
          R`**++下结论++** $A=3\pi a^2$`
        ],
        pitfall: R`!!只代了 $y$ 没代 $\mathrm dx$!!，写成 $\int_0^{2\pi}a(1-\cos t)\,\mathrm dt$`,
        practice: "教材 例3（p271）；张宇30讲 例10.2（p266）；武忠祥讲义 例5(1)（p146）"
      },
      {
        id: "t3", name: "极坐标面积", level: "期末",
        signal: R`曲线方程形如 ==$\rho=\rho(\theta)$==（心形线、玫瑰线、双纽线、螺线），或直角方程里有 $x^2+y^2$`,
        example: { q: R`计算心形线 $\rho=a(1+\cos\theta)$（$a>0$）所围成的图形的面积。`, src: "教材 例5 p273；武忠祥严选题 解答1 p50" },
        idea: {
          key: R`用小扇形 $\frac12\rho^2\,\mathrm d\theta$；==先定 $\theta$ 的范围==，有对称性只算一半。`,
          how: [
            R`++定范围++：$\rho\geqslant0$ 的 $\theta$ 区间；看对称性`,
            R`++列式++ $A=\frac12\int_\alpha^\beta\rho^2\,\mathrm d\theta$`,
            R`++降幂积分++：$\cos^2\theta=\frac{1+\cos2\theta}2$`
          ],
          refs: [
            { src: "教材 p272", text: R`以 $\frac12[\rho(\theta)]^2\mathrm d\theta$ 为被积表达式，在闭区间 $[\alpha,\beta]$ 上作定积分，便得所求曲边扇形的面积为 $A=\int_\alpha^\beta\frac12[\rho(\theta)]^2\mathrm d\theta$.` }
          ]
        },
        think: R`心形线关于极轴对称，上半部分 $\theta\in[0,\pi]$。`,
        first: R`$A=2\cdot\dfrac12\int_0^\pi a^2(1+\cos\theta)^2\,\mathrm d\theta$`,
        steps: [
          R`++展开++：$(1+\cos\theta)^2=1+2\cos\theta+\dfrac{1+\cos2\theta}2=\dfrac32+2\cos\theta+\dfrac12\cos2\theta$`,
          R`++积分++：$\int_0^\pi\left(\dfrac32+2\cos\theta+\dfrac12\cos2\theta\right)\mathrm d\theta=\dfrac32\pi$`,
          R`**++下结论++** $A=\dfrac32\pi a^2$`
        ],
        pitfall: R`对双纽线 $\rho^2=a^2\cos2\theta$ 直接写 $\frac12\int_0^{2\pi}a^2\cos2\theta\,\mathrm d\theta=0$，!!$\theta$ 范围没去掉 $\rho^2<0$ 的部分!!；正确是 $4\cdot\frac12\int_0^{\pi/4}a^2\cos2\theta\,\mathrm d\theta=a^2$`,
        practice: "教材 例4（p273）、习题6-2 第8、9题（p281）、总习题六 第4题（p288）；武忠祥严选题 选择2、填空6、解答2（p47–51）；吉米【604】–【608】"
      },
      {
        id: "t4", name: R`面积与绕 x 轴的体积`, level: "期末",
        signal: R`由曲线、切线、坐标轴围成区域，问==面积和绕 $x$ 轴的体积==`,
        example: { q: R`过点 $(1,0)$ 作曲线 $y=x^2$ 的切线，该切线与曲线 $y=x^2$ 及 $x$ 轴围成平面图形 $D$。(1) 求 $D$ 的面积 $A$；(2) 求 $D$ 绕 $x$ 轴旋转一周所得旋转体的体积 $V$。`, src: "武忠祥讲义 题型一 例3(1)(2) p145–146" },
        idea: {
          key: R`先求切线；区域的上边界是抛物线，下边界在 $[0,1]$ 是 $x$ 轴、在 $[1,2]$ 是切线，可以==用"大的减小的"==避免分段。`,
          how: [
            R`++求切线++：设切点 $(x_0,x_0^2)$，代入过的点解 $x_0$`,
            R`++面积++：曲线下的面积减去切线下的三角形`,
            R`++体积++：曲线绕出来的体积减去三角形绕出来的圆锥`
          ],
          refs: [
            { src: "武忠祥讲义 p143", text: R`$V_x=\pi\int_a^bf^2(x)\,\mathrm dx$` }
          ]
        },
        think: R`切点设为 $(x_0,x_0^2)$，切线 $y=2x_0(x-x_0)+x_0^2$ 过 $(1,0)$：$x_0^2-2x_0=0$，$x_0=2$（$x_0=0$ 对应的切线就是 $x$ 轴，舍去）。`,
        first: R`切线 $y=4x-4$，与 $x$ 轴交于 $(1,0)$，与曲线切于 $(2,4)$`,
        steps: [
          R`++面积++：$A=\int_0^2x^2\,\mathrm dx-\int_1^2(4x-4)\,\mathrm dx=\dfrac83-2=\dfrac23$`,
          R`++体积++：$V=\pi\int_0^2x^4\,\mathrm dx-\pi\int_1^2(4x-4)^2\,\mathrm dx=\dfrac{32\pi}5-\dfrac{16\pi}3$`,
          R`**++下结论++** $A=\dfrac23$，$V=\dfrac{16\pi}{15}$（武忠祥讲义 p146）`
        ],
        pitfall: R`体积写成 $\pi\int_1^2[x^2-(4x-4)]^2\,\mathrm dx$，!!把垫圈 $\pi(f^2-g^2)$ 写成了 $\pi(f-g)^2$!!`,
        practice: "教材 例6、例7（p274–275）、习题6-2 第13、16题（p281）；武忠祥严选题 选择3、填空7（p48–50）；张宇30讲 例10.7（p271）；吉米【611】–【621】"
      },
      {
        id: "t5", name: R`绕 y 轴的体积：用柱壳`, level: "期末",
        signal: R`区域用 $y=f(x)$ 描述，却问==绕 $y$ 轴==（或绕 $x=c$）的体积`,
        example: { q: R`（接上题）求 $D$ 绕 $y$ 轴旋转一周所得旋转体的体积。$D$ 由 $y=x^2$、切线 $y=4x-4$ 及 $x$ 轴围成。`, src: "武忠祥讲义 题型一 例3(3) p146" },
        idea: {
          key: R`不用把曲线反解成 $x=\varphi(y)$，直接用==柱壳 $\mathrm dV=2\pi x\cdot(\text{高})\,\mathrm dx$==，高是区域在 $x$ 处的竖直长度。`,
          how: [
            R`++写高++：$h(x)=$ 上边界 $-$ 下边界（可能分段）`,
            R`++列式++ $V_y=2\pi\int_a^bx\,h(x)\,\mathrm dx$`,
            R`++积分++`
          ],
          refs: [
            { src: "教材 习题6-2 第20题 p282", text: R`由平面图形 $0\leqslant a\leqslant x\leqslant b$，$0\leqslant y\leqslant f(x)$ 绕 $y$ 轴旋转所成的旋转体的体积为 $V=2\pi\int_a^bxf(x)\,\mathrm dx$.` }
          ]
        },
        think: R`$[0,1]$ 上高是 $x^2$，$[1,2]$ 上高是 $x^2-(4x-4)$；也可以整体写成 $x^2$ 减去 $[1,2]$ 上的 $4x-4$。`,
        first: R`$V_y=2\pi\int_0^2x\cdot x^2\,\mathrm dx-2\pi\int_1^2x(4x-4)\,\mathrm dx$`,
        steps: [
          R`++第一项++：$2\pi\int_0^2x^3\,\mathrm dx=8\pi$`,
          R`++第二项++：$2\pi\int_1^2(4x^2-4x)\,\mathrm dx=2\pi\left(\dfrac{28}3-6\right)=\dfrac{20\pi}3$`,
          R`**++下结论++** $V_y=8\pi-\dfrac{20\pi}3=\dfrac{4\pi}3$`
        ],
        pitfall: R`用圆片法写成 $\pi\int_0^4x^2\,\mathrm dy$ 之类，!!算的是区域另一侧（曲线和 $y$ 轴之间）绕出来的体积!!`,
        practice: "教材 例8（p275）、习题6-2 第20、21题（p282）；武忠祥讲义 题型一 例2 绕 x=2（p145）；武忠祥严选题 解答3（p51）；总习题六 第10题（p289）"
      },
      {
        id: "t6", name: "面积或体积 + 最值", level: "期末",
        signal: R`区域里含==参数 $a$（或切点 $t$）==，问参数取何值时面积或体积最大、最小（期末解答15 固定题型）`,
        example: { q: R`设由抛物线 $y=2x^2$ 和直线 $x=a$，$x=2$ 及 $y=0$ 所围成的平面图形为 $D_1$，由抛物线 $y=2x^2$ 和直线 $x=a$ 及 $y=0$ 所围成的平面图形为 $D_2$，其中 $0<a<2$。(1) 求 $D_1$ 绕 $x$ 轴旋转而成的旋转体体积 $V_1$，$D_2$ 绕 $y$ 轴旋转而成的旋转体体积 $V_2$；(2) 问当 $a$ 为何值时，$V_1+V_2$ 取得最大值？试求此最大值。`, src: "教材 习题6-2 第22题 p282；张宇30讲 习题10.7（p278，解答 p281）" },
        idea: {
          key: R`把体积写成 ==$a$ 的函数==，再按一元函数求最值：求导、找驻点、判别、比较端点。`,
          how: [
            R`++写函数++：$V(a)$（$D_1$ 用圆片，$D_2$ 用柱壳）`,
            R`++求驻点++ $V'(a)=0$`,
            R`++判别++：二阶导或驻点两侧符号；开区间唯一驻点是极大值就是最大值`
          ],
          refs: [
            { src: "张宇30讲 p281", text: R`得区间 $(0,2)$ 内唯一的驻点 $a=1$，且 $V''(1)=-4\pi<0$，因此 $a=1$ 是极大值点，即最大值点` }
          ]
        },
        think: R`$D_2$ 绕 $y$ 轴用柱壳最快：$2\pi\int_0^ax\cdot2x^2\,\mathrm dx$。`,
        first: R`$V_1=\pi\int_a^2(2x^2)^2\,\mathrm dx=\dfrac{4\pi}5(32-a^5)$，$V_2=2\pi\int_0^ax\cdot2x^2\,\mathrm dx=\pi a^4$`,
        steps: [
          R`++求导++：$V(a)=\dfrac{4\pi}5(32-a^5)+\pi a^4$，$V'(a)=-4\pi a^4+4\pi a^3=4\pi a^3(1-a)$`,
          R`++驻点++：$(0,2)$ 内唯一驻点 $a=1$；$0<a<1$ 时 $V'>0$，$1<a<2$ 时 $V'<0$`,
          R`**++下结论++** $a=1$ 时最大，$V_{\max}=\dfrac{124\pi}5+\pi=\dfrac{129\pi}5$`
        ],
        pitfall: R`求出驻点就下结论，!!不说明为什么是最大值!!（要写单调性或二阶导，开区间唯一极值点才能推出最值）`,
        practice: "教材 习题6-2 第12题（p281）、总习题六 第6、7题（p289）；张宇30讲 习题10.6（p278，解答 p280–281）"
      },
      {
        id: "t7", name: "平行截面面积已知的体积", level: "期末",
        signal: R`立体==不是旋转体==，但给出了"垂直于某轴的截面都是三角形/正方形/半圆"`,
        example: { q: R`一平面经过半径为 $R$ 的圆柱体的底圆中心，并与底面交成角 $\alpha$。计算这平面截圆柱体所得立体的体积。`, src: "教材 例9 p276" },
        idea: {
          key: R`建坐标系，==选一个方向作截面==，写出截面面积 $A(x)$，再积分 $V=\int_a^bA(x)\,\mathrm dx$。`,
          how: [
            R`++建系++：底圆 $x^2+y^2=R^2$，交线为 $x$ 轴`,
            R`++写截面++：垂直于 $x$ 轴的截面是直角三角形`,
            R`++积分++`
          ],
          refs: [
            { src: "教材 p276", text: R`$V=\int_a^bA(x)\,\mathrm dx$` }
          ]
        },
        think: R`在 $x$ 处，三角形一条直角边是 $y=\sqrt{R^2-x^2}$，另一条是 $y\tan\alpha$。`,
        first: R`$A(x)=\dfrac12(R^2-x^2)\tan\alpha$`,
        steps: [
          R`++积分++：$V=\dfrac12\tan\alpha\int_{-R}^R(R^2-x^2)\,\mathrm dx=\dfrac12\tan\alpha\cdot\dfrac43R^3$`,
          R`**++下结论++** $V=\dfrac23R^3\tan\alpha$`
        ],
        pitfall: R`截面方向选得不好（比如垂直于 $y$ 轴，截面是矩形）也能做，但!!要先想清楚截面形状再写面积!!，别套旋转体公式`,
        practice: "教材 例10（p277）、习题6-2 第18、19题（p282）；吉米【609】–【610】"
      },
      {
        id: "t8", name: "求弧长", level: "期末",
        signal: R`问"一段弧的长度""周长"`,
        example: { q: R`计算摆线 $x=a(\theta-\sin\theta)$，$y=a(1-\cos\theta)$ 的一拱（$0\leqslant\theta\leqslant2\pi$）的长度。`, src: "教材 例12 p279" },
        idea: {
          key: R`按曲线给出的形式选公式，写出 ==$\mathrm ds$==，开方时用半角公式，注意绝对值。`,
          how: [
            R`++选公式++：直角、参数、极坐标`,
            R`++化简根号++：常用 $1-\cos\theta=2\sin^2\frac\theta2$、$1+\cos\theta=2\cos^2\frac\theta2$`,
            R`++积分++：下限小于上限`
          ],
          refs: [
            { src: "教材 p278", text: R`$s=\int_\alpha^\beta\sqrt{\varphi'^2(t)+\psi'^2(t)}\,\mathrm dt$.` }
          ]
        },
        think: R`$x'=a(1-\cos\theta)$，$y'=a\sin\theta$，平方和 $=2a^2(1-\cos\theta)=4a^2\sin^2\frac\theta2$。`,
        first: R`$\mathrm ds=\sqrt{a^2(1-\cos\theta)^2+a^2\sin^2\theta}\,\mathrm d\theta=2a\left|\sin\dfrac\theta2\right|\mathrm d\theta$`,
        steps: [
          R`++去绝对值++：$\theta\in[0,2\pi]$ 时 $\sin\frac\theta2\geqslant0$`,
          R`++积分++：$s=\int_0^{2\pi}2a\sin\dfrac\theta2\,\mathrm d\theta=\left[-4a\cos\dfrac\theta2\right]_0^{2\pi}$`,
          R`**++下结论++** $s=8a$`
        ],
        pitfall: R`星形线、心形线这类，!!开方后不加绝对值直接在整个周期上积分!!，会得到 0；应该利用对称性只算 $\sin$、$\cos$ 不变号的一段`,
        practice: "教材 例11、例13（p279–280）、习题6-2 第23–30题（p282–283）；武忠祥讲义 例5(2)（p146）；张宇30讲 例10.10、例10.11（p274–275）；吉米【626】–【630】"
      },
      {
        id: "t9", name: "旋转曲面面积", level: "拔高",
        signal: R`问旋转体的==侧面积、表面积==`,
        example: { q: R`设星形线 $x=a\cos^3t$，$y=a\sin^3t$（$a>0$），求它绕 $x$ 轴旋转而成旋转体的侧面积。`, src: "武忠祥讲义 题型一 例5(3) p146" },
        idea: {
          key: R`元素是==圆台侧面 $2\pi y\,\mathrm ds$==；用对称性只算第一象限再乘 2。`,
          how: [
            R`++写 $\mathrm ds$++`,
            R`++列式++ $S=2\pi\int y\,\mathrm ds$，利用对称性`,
            R`++积分++`
          ],
          refs: [
            { src: "武忠祥讲义 p146", text: R`旋转体侧面积：$S=2\int_0^{\frac\pi2}2\pi y\sqrt{x'^2+y'^2}\,\mathrm dt=12\pi a^2\int_0^{\frac\pi2}\sin^4t\cos t\,\mathrm dt=\frac{12}5\pi a^2$.` }
          ]
        },
        think: R`$x'=-3a\cos^2t\sin t$，$y'=3a\sin^2t\cos t$，$\sqrt{x'^2+y'^2}=3a\sin t\cos t$（第一象限）。`,
        first: R`$S=2\int_0^{\pi/2}2\pi\cdot a\sin^3t\cdot3a\sin t\cos t\,\mathrm dt$`,
        steps: [
          R`++化简++：$S=12\pi a^2\int_0^{\pi/2}\sin^4t\cos t\,\mathrm dt=12\pi a^2\cdot\dfrac15$`,
          R`**++下结论++** $S=\dfrac{12}5\pi a^2$`
        ],
        pitfall: R`写成 $2\pi\int y\,\mathrm dx$，!!把圆台当成了圆柱!!`,
        practice: "张宇30讲 例10.12（p275）；武忠祥严选题 解答2 第二问（p51）"
      }
    ],

    pitfalls: [
      { id: "e1", wrong: R`曲线 $y=x(x-1)(2-x)$ 与 $x$ 轴所围面积 $=\int_0^2x(x-1)(2-x)\,\mathrm dx$`, why: R`曲线在 $(0,1)$ 上位于 $x$ 轴下方，定积分把那块算成负的，正负抵消`, right: R`$A=-\int_0^1f\,\mathrm dx+\int_1^2f\,\mathrm dx=\frac14+\frac14=\frac12$（武忠祥严选题 选择1 p47）`, test: R`上面那个错的积分等于多少？`, ans: R`0`, link: "题型 1、知识点 1" },
      { id: "e2", wrong: R`双纽线 $\rho^2=a^2\cos2\theta$ 的面积 $=\frac12\int_0^{2\pi}a^2\cos2\theta\,\mathrm d\theta=0$`, why: R`$\cos2\theta<0$ 的那些 $\theta$ 上没有图形，不能算进去`, right: R`图形在 $|\theta|\leqslant\frac\pi4$ 和 $|\theta-\pi|\leqslant\frac\pi4$，四块对称：$A=4\cdot\frac12\int_0^{\pi/4}a^2\cos2\theta\,\mathrm d\theta=a^2$（武忠祥严选题 解答2 答案 p52）`, test: R`玫瑰线 $\rho=a\sin3\theta$ 一瓣对应的 $\theta$ 范围是什么？`, ans: R`$0\leqslant\theta\leqslant\frac\pi3$`, link: "题型 3、知识点 3" },
      { id: "e3", wrong: R`$y=x^3$、$x=1$、$x$ 轴所围图形绕 $y$ 轴：$V=\pi\int_0^1x^2\,\mathrm dy=\pi\int_0^1y^{2/3}\,\mathrm dy=\frac{3\pi}5$`, why: R`$\pi\int x^2\,\mathrm dy$ 是曲线和 $y$ 轴之间那块绕出来的体积，而题目区域在曲线和 $x=1$ 之间`, right: R`柱壳 $V=2\pi\int_0^1x\cdot x^3\,\mathrm dx=\frac{2\pi}5$；或 $\pi\cdot1^2\cdot1-\frac{3\pi}5=\frac{2\pi}5$（武忠祥讲义 p143）`, test: R`$y=x^2$（$0\leqslant x\leqslant1$）与 $x$ 轴所围图形绕 $y$ 轴的体积？`, ans: R`$2\pi\int_0^1x^3\,\mathrm dx=\frac\pi2$`, link: "题型 5、知识点 5" },
      { id: "e4", wrong: R`两曲线之间绕 $x$ 轴：$V=\pi\int_a^b(f-g)^2\,\mathrm dx$`, why: R`薄片是垫圈（大圆减小圆），面积 $\pi f^2-\pi g^2$，不是半径为 $f-g$ 的圆`, right: R`$V=\pi\int_a^b(f^2-g^2)\,\mathrm dx$（教材 p274）`, test: R`$y=x$ 与 $y=x^2$ 所围图形绕 $x$ 轴的体积？`, ans: R`$\pi\int_0^1(x^2-x^4)\,\mathrm dx=\frac{2\pi}{15}$`, link: "题型 4、知识点 4" },
      { id: "e5", wrong: R`参数方程面积 $\int_0^{2\pi}y(t)\,\mathrm dt$`, why: R`换元要把 $\mathrm dx$ 换成 $x'(t)\,\mathrm dt$，漏掉了 $x'(t)$`, right: R`$A=\int_\alpha^\beta y(t)x'(t)\,\mathrm dt$，上下限按 $x$ 的方向对应（教材 例3 p271）`, test: R`椭圆 $x=a\cos t$，$y=b\sin t$ 第一象限面积的积分怎么写？`, ans: R`$\int_{\pi/2}^0b\sin t\cdot(-a\sin t)\,\mathrm dt=\frac{\pi ab}4$`, link: "题型 2、知识点 2" }
    ]
  });
})();
