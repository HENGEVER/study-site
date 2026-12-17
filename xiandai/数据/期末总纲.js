/*
类型: 总纲
标题: 线性代数 I 期末总纲 —— 卷面骨架、题型总表（按频率）、四章主线、10 份真题逐题索引
科目: 线性代数
写入者: 线性代数科目项目
创建日期: 2026-12-17
状态: 完成
统计来源：Drive 知识库/线性代数/江南期末真题/ 里 2020 后 10 份转写稿（20秋A、21秋A、22.5补考、22秋A、22秋补考B、23春A、23秋A、24春A、25秋A、25秋B）。
转写稿是克看图写的，没对原 PDF；题干这里只记要点，完整题目看原卷。
频率不手写：页面按 papers[].qs[].tp 自动数「出现这个考点的卷数」，题型块的频率是块内考点的并集。
links 写题型卡的键「节号/题型号」，章末写「cN-end/tM」；页面自动显示卡名和你在卡上的标记。
不考 4.3（恆 2026-12-17 确认）。张宇的书不再用。
*/
(function () {
  const R = String.raw;
  KB.setFinal({
    updated: "2026-12-17",
    examDate: "2027-01-11",
    intro: R`按 2020 后 10 份江南期末真题排：先看**卷面骨架**知道一份卷长什么样，再按**题型总表**从高频往低频练，刷卷时用**逐卷索引**一题跳一张卡。每张卡后面的状态就是你在那张卡上的标记。`,

    /* 题型块：页面按块内考点的出现卷数并集自动排序、分档（≥7 必拿，3–6 常考，1–2 偶考） */
    groups: [
      { id: "det", name: "数字行列式计算", how: "4–6 分填空选择，每卷至少一道；行和相等、X 型、范德蒙德最常见" },
      { id: "para", name: "含参数的线性方程组", how: "12 分大题，每卷必考：先算 |A| 或化阶梯形，分唯一解、无解、无穷多解讨论，写结构式通解" },
      { id: "diag", name: "对角化 / 正交对角化 / 求 Aⁿ / 正交变换化二次型", how: "12–16 分大题，每卷四选一，都是「求特征值 → 求特征向量 → 拼 P（或正交化成 Q）」" },
      { id: "pd", name: "判定正定（具体二次型）", how: "4–6 分小题，每卷必考：顺序主子式、平方和形式看变换是否可逆" },
      { id: "li", name: "证明向量组线性无关", how: "7–8 分证明题：设组合为 0，左乘 A 或代入基础解系，推出系数全为 0" },
      { id: "maxind", name: "求秩、极大无关组并表示其余向量", how: "12 分大题：列向量拼矩阵，行变换化行最简形，读主元列" },
      { id: "inv", name: "求逆矩阵、证可逆", how: "小题或证明：具体矩阵用初等行变换，抽象矩阵凑成 AB = E" },
      { id: "trans", name: "过渡矩阵与坐标", how: R`5–6 分填空：$(\alpha_1,\alpha_2\mid\beta_1,\beta_2)$ 行变换得 $P=A^{-1}B$` },
      { id: "eig", name: "由特征值求行列式（抽象矩阵）", how: R`5 分填空：$f(A)$ 的特征值是 $f(\lambda)$，$|f(A)|=\prod f(\lambda_i)$` },
      { id: "sol", name: "抽象方程组：由秩和几个解写通解", how: "5–6 分填空选择：解的差是导出组的解，$n-r$ 定基础解系个数" },
      { id: "mateq", name: "解矩阵方程", how: R`5–8 分计算：先移项提公因式化成 $AX=B$，再 $(A\mid B)\to(E\mid X)$` },
      { id: "elem", name: "初等矩阵与初等变换", how: "填空选择：左乘行变换右乘列变换，$P^n$ 就是把同一变换做 n 次" },
      { id: "adj", name: "伴随矩阵", how: "填空选择：$AA^*=|A|E$，$|A^*|=|A|^{n-1}$" },
      { id: "norm", name: "正交变换保长度：求 ‖Aⁿα‖", how: R`5–6 分填空：$A^{\mathrm T}A=kE$，所以 $\|A\alpha\|=\sqrt k\,\|\alpha\|$` },
      { id: "pdprf", name: "证明正定", how: R`7–8 分证明：用定义 $x^{\mathrm T}Ax>0$，或取特殊 $x$ 推子矩阵正定` },
      { id: "sim", name: "相似与对角化的概念、已知相似求参数", how: "选择填空：相似 ⇒ 特征值、迹、行列式、秩相同；反过来不一定" },
      { id: "vec", name: "具体向量组：相关求参数、写表示式", how: "填空：方阵看行列式为 0，否则化阶梯形" },
      { id: "rank1", name: "秩为 1 的矩阵求 Aⁿ", how: R`填空：$A=\alpha\beta^{\mathrm T}$，$A^n=(\beta^{\mathrm T}\alpha)^{n-1}A$` },
      { id: "vecabs", name: "抽象向量组的相关性与表示（选择题）", how: "4 分选择：部分相关 ⇒ 整体相关，无关组添一个变相关 ⇒ 唯一表示" },
      { id: "orth", name: "正交矩阵：求元素、证性质", how: R`小题或 6–8 分证明：列向量两两正交且是单位向量，$|Q|=\pm1$` },
      { id: "ops", name: "矩阵运算规律（选择题）", how: R`4 分选择：乘法不交换，$(AB)^{\mathrm T}=B^{\mathrm T}A^{\mathrm T}$，$|AB|=|A||B|$` },
      { id: "ata", name: R`$Ax=0$ 与 $A^{\mathrm T}Ax=0$ 同解`, how: R`选择或大题一问：$A^{\mathrm T}Ax=0\Rightarrow\|Ax\|^2=0$` },
      { id: "eigprf", name: "特征向量、可对角化、实对称矩阵的证明", how: "6–7 分证明，出现少，会定义法即可" },
      { id: "rank", name: "秩的等式与不等式证明", how: R`7 分证明：$r(A)+r(B)\le n$（$AB=O$）与 $r(A+B)\le r(A)+r(B)$ 夹逼` },
      { id: "misc", name: "反对称矩阵的二次型", how: R`填空：$\alpha^{\mathrm T}A\alpha$ 是数，转置后变号，所以为 0` }
    ],

    /* 考点：一个考点对应几张题型卡；group 是它属于哪个题型块 */
    topics: [
      { id: "det-tri", group: "det", name: "化三角形、含参数，不可逆求参数", links: ["1.3/t1", "1.3/t9"] },
      { id: "det-row", group: "det", name: "行和（列和）相等", links: ["1.3/t2"] },
      { id: "det-vdm", group: "det", name: "范德蒙德型", links: ["1.3/t3"] },
      { id: "det-blk", group: "det", name: "分块三角、X 型（拉普拉斯）", links: ["1.3/t4", "1.6/t5"] },
      { id: "det-rec", group: "det", name: "递推法（三对角）", links: ["1.3/t5"] },
      { id: "det-cof", group: "det", name: "代数余子式的线性组合", links: ["1.3/t11"] },

      { id: "para-eq", group: "para", name: "讨论解并写通解（含「有两个不同解」反求参数）", links: ["2.3/t3", "1.5/t4", "c1-end/t9", "1.5/t6"] },

      { id: "diag", group: "diag", name: "求可逆 P 使 $P^{-1}AP$ 为对角矩阵", links: ["3.4/t2", "3.4/t1", "c3-end/t5"] },
      { id: "odiag", group: "diag", name: R`求正交矩阵 Q 使 $Q^{\mathrm T}AQ$ 为对角矩阵`, links: ["3.5/t5", "3.5/t1"] },
      { id: "apow", group: "diag", name: "相似对角化求 $A^n$", links: ["3.6/t1"] },
      { id: "quad-orth", group: "diag", name: "用正交变换化二次型为标准形", links: ["4.1/t2", "4.1/t1"] },

      { id: "pd-num", group: "pd", name: "判断具体二次型是否正定", links: ["4.2/t1"] },
      { id: "pd-par", group: "pd", name: "已知正定求参数范围", links: ["4.2/t2"] },
      { id: "pd-sq", group: "pd", name: "平方和形式的二次型", links: ["4.2/t3"] },

      { id: "li-beta", group: "li", name: "特解 β 与基础解系拼成的组无关（β+αᵢ 型）", links: ["2.3/t6", "2.1/t5"] },
      { id: "li-A", group: "li", name: "左乘 A 消项（含 β, Aβ, A²β）", links: ["2.1/t5", "c2-end/t10", "c3-end/t11"] },
      { id: "li-mat", group: "li", name: "系数矩阵法：新组 = 旧组 × K，看 |K|", links: ["2.1/t4", "c2-end/t11"] },
      { id: "li-eig", group: "li", name: "不同特征值的特征向量", links: ["3.4/t7", "c3-end/t12"] },

      { id: "maxind", group: "maxind", name: "具体向量组（含参数的先定参数）", links: ["2.1/t8", "c2-end/t3", "2.1/t10"] },

      { id: "inv-num", group: "inv", name: "具体矩阵求逆（含分块、反对角）", links: ["1.4/t3", "1.6/t2", "1.6/t4", "1.4/t9"] },
      { id: "inv-abs", group: "inv", name: "由矩阵等式凑出 AB = E 求逆", links: ["1.2/t2", "1.4/t10"] },
      { id: "inv-nil", group: "inv", name: R`$A^k=O$：证 $E\pm A$ 可逆`, links: ["1.2/t6"] },

      { id: "trans", group: "trans", name: "两组基之间的过渡矩阵", links: ["3.1/t1", "2.2/t4"] },
      { id: "coord", group: "trans", name: "向量在一组基下的坐标", links: ["3.1/t3", "2.2/t2"] },

      { id: "eig-abs", group: "eig", name: "已知特征值求 $|f(A)|$、反求特征值", links: ["c3-end/t2", "3.4/t4", "c3-end/t10"] },

      { id: "sol-abs", group: "sol", name: "已知秩和几个解写通解", links: ["2.3/t4", "c2-end/t7"] },
      { id: "sol-col", group: "sol", name: "由列向量的关系直接写通解", links: ["2.3/t7", "c3-end/t9"] },
      { id: "sol-sel", group: "sol", name: "解的性质（选择题）", links: ["c2-end/t6", "1.5/t10"] },

      { id: "mat-eq", group: "mateq", name: "化简后解 AX = B（含求 |B|）", links: ["1.4/t5", "1.4/t11"] },

      { id: "elem-pow", group: "elem", name: "初等矩阵的幂 $P_1^mAP_2^n$", links: ["1.4/t7"] },
      { id: "elem-lr", group: "elem", name: "左行右列：由变换写初等矩阵", links: ["1.4/t4"] },
      { id: "elem-det", group: "elem", name: "初等变换后的行列式、可逆性", links: ["1.4/t8"] },

      { id: "adj", group: "adj", name: "$|A^*|$、$|(A^*)^*|$、含 $A^*$ 的行列式", links: ["1.2/t5", "c1-end/t11", "1.6/t6"] },
      { id: "adj-rank", group: "adj", name: "伴随矩阵的秩", links: ["1.5/t7", "1.5/t9"] },

      { id: "norm", group: "norm", name: R`$A^{\mathrm T}A=kE$ 型求 $\|A^n\alpha\|$`, links: ["3.5/t3"] },

      { id: "pd-sub", group: "pdprf", name: "由正定推子矩阵正定、对角元为正", links: ["4.2/t6"] },
      { id: "pd-def", group: "pdprf", name: R`定义法证 $A+B$、$A^{\mathrm T}A$ 正定`, links: ["4.2/t5", "4.2/t7"] },

      { id: "sim-sel", group: "sim", name: "相似、对角化的概念选择", links: ["3.3/t2", "c3-end/t4", "3.4/t3"] },
      { id: "sim-par", group: "sim", name: "已知相似求参数（迹、行列式）", links: ["3.4/t6", "c3-end/t5"] },

      { id: "vec-num", group: "vec", name: "相关求参数、写表示式", links: ["2.1/t2", "2.1/t3", "c2-end/t1"] },

      { id: "rank1", group: "rank1", name: R`$A=\alpha\beta^{\mathrm T}$ 求 $A^n$`, links: ["1.1/t3", "c3-end/t8"] },

      { id: "vec-abs", group: "vecabs", name: R`部分与整体、唯一表示、$A\alpha_i$ 的相关性`, links: ["2.1/t6", "c2-end/t2", "2.1/t7"] },

      { id: "orth", group: "orth", name: "正交矩阵求元素、证 $|A-E|=0$、保内积", links: ["3.5/t2", "3.5/t4", "c1-end/t12"] },

      { id: "ops", group: "ops", name: "判断运算公式是否成立", links: ["1.1/t2"] },

      { id: "ata", group: "ata", name: R`同解及 $A^{\mathrm T}Ax=A^{\mathrm T}b$ 求解`, links: ["c2-end/t13", "2.3/t11"] },

      { id: "eig-prf", group: "eigprf", name: "证可对角化、证不是特征向量", links: ["3.4/t8", "3.4/t7"] },
      { id: "sym-zero", group: "eigprf", name: R`实对称 $A^3+A=O\Rightarrow A=O$`, links: ["3.5/t7"] },

      { id: "rank-ineq", group: "rank", name: R`$A^2=E\Rightarrow r(A-E)+r(A+E)=n$`, links: ["1.5/t8", "c2-end/t12"] },

      { id: "skew", group: "misc", name: R`反对称矩阵 $\alpha^{\mathrm T}A\alpha=0$`, links: ["1.1/t6"] }
    ],

    /* 卷面骨架：一份卷的三大块，chips 指向题型块 */
    skeleton: [
      { part: "小题", score: "填空、选择、计算小题，每卷 40–60 分", groups: ["det", "pd", "trans", "eig", "sol", "mateq", "elem", "adj", "norm", "inv", "sim", "vec", "rank1", "vecabs", "ops", "ata"] },
      { part: "12 分大题 × 3", score: "每卷 36–40 分，三道几乎固定", groups: ["para", "maxind", "diag"] },
      { part: "证明题 × 2", score: "每题 7–8 分，共 14–16 分", groups: ["li", "pdprf", "orth", "inv", "eigprf", "rank"] }
    ],

    skip: [
      "配方法化标准形、惯性指数、规范形、合同判定（0/10）",
      "线性变换及其矩阵（3.2，0/10）",
      "两个方程组的公共解、两个向量组等价（0/10）",
      "递推数列、微分方程组（3.6 的应用，0/10）",
      "克拉默法则单独出题（0/10，只在 25秋A 大题里当解法）",
      "4.3 节不考"
    ],

    /* 四章主线：k 是知识点键，页面自动带出知识点名和页码 */
    spine: [
      { ch: 1, line: R`矩阵运算 → 行列式判断可逆 → 初等变换求逆、解矩阵方程、求秩`, must: [
        { k: "1.2/p13", t: R`$AA^*=A^*A=|A|E$，$|A^*|=|A|^{n-1}$` },
        { k: "1.2/p14", t: R`可逆 $\Leftrightarrow|A|\ne0$，$A^{-1}=\frac1{|A|}A^*$` },
        { k: "1.3/p6", t: R`$|AB|=|A||B|$，$|kA|=k^n|A|$` },
        { k: "1.3/p10", t: R`分块三角行列式 = 对角块行列式之积` },
        { k: "1.4/p8", t: R`左乘初等矩阵做行变换，右乘做列变换` },
        { k: "1.4/p15", t: R`$AX=B$：$(A\mid B)\to(E\mid A^{-1}B)$` },
        { k: "1.5/p14", t: R`秩 1：$A=\alpha\beta^{\mathrm T}$，$A^n=(\beta^{\mathrm T}\alpha)^{n-1}A$` },
        { k: "1.5/p8", t: R`$Ax=b$ 有解 $\Leftrightarrow r(A)=r(A\mid b)$，唯一 $\Leftrightarrow$ 秩 $=n$` }
      ] },
      { ch: 2, line: R`向量组的相关性 ↔ 秩 ↔ 方程组解的结构，三者是同一件事`, must: [
        { k: "2.1/p8", t: R`$\alpha_1,\dots,\alpha_s$ 相关 $\Leftrightarrow$ $Ax=0$ 有非零解 $\Leftrightarrow r<s$` },
        { k: "2.1/p5", t: R`部分相关 ⇒ 整体相关；整体无关 ⇒ 部分无关` },
        { k: "2.1/p7", t: R`无关组添一个向量变相关 ⇒ 这个向量可唯一表示` },
        { k: "2.1/p12", t: R`初等行变换不改变列向量之间的线性关系（求极大无关组的依据）` },
        { k: "2.3/p4", t: R`基础解系含 $n-r(A)$ 个向量` },
        { k: "2.3/p6", t: R`非齐次的两个解之差是导出组的解` },
        { k: "2.3/p7", t: R`通解 = 一个特解 + 导出组的通解` },
        { k: "2.2/p7", t: R`过渡矩阵：$(\beta_1,\dots,\beta_n)=(\alpha_1,\dots,\alpha_n)P$` }
      ] },
      { ch: 3, line: R`特征值 → 相似对角化 → 实对称矩阵正交对角化 → 求 $A^n$`, must: [
        { k: "3.4/p6", t: R`$\sum\lambda_i=\operatorname{tr}A$，$\prod\lambda_i=|A|$` },
        { k: "3.4/p7", t: R`$f(A)$ 的特征值是 $f(\lambda)$，$A^{-1}$ 的特征值是 $\frac1\lambda$` },
        { k: "3.3/p4", t: R`相似 ⇒ 特征值、迹、行列式、秩都相同（反过来不成立）` },
        { k: "3.4/p4", t: R`可对角化 $\Leftrightarrow$ 有 $n$ 个线性无关的特征向量` },
        { k: "3.4/p8", t: R`不同特征值的特征向量线性无关` },
        { k: "3.5/p9", t: R`正交矩阵：$Q^{\mathrm T}Q=E$，$|Q|=\pm1$` },
        { k: "3.5/p10", t: R`正交变换保长度：$\|Qx\|=\|x\|$` },
        { k: "3.5/p13", t: R`实对称矩阵一定能正交相似对角化，不同特征值的特征向量正交` },
        { k: "3.6/p2", t: R`$A=P\Lambda P^{-1}\Rightarrow A^n=P\Lambda^nP^{-1}$` }
      ] },
      { ch: 4, line: R`二次型 ↔ 实对称矩阵：正交变换化标准形，再判定正定`, must: [
        { k: "4.1/p7", t: R`正交变换法：特征值 → 特征向量 → 正交单位化 → $x=Qy$` },
        { k: "4.2/p5", t: R`正定 $\Leftrightarrow$ 特征值全正 $\Leftrightarrow$ 正惯性指数 $=n$` },
        { k: "4.2/p6", t: R`正定 $\Leftrightarrow$ 顺序主子式全大于 0` },
        { k: "4.2/p8", t: R`必要条件：$a_{ii}>0$，$|A|>0$（用来快速排除）` },
        { k: "4.2/p4", t: R`可逆线性变换不改变正定性（平方和型先看变换是否可逆）` },
        { k: "4.2/p10", t: R`正定 $\Leftrightarrow A=C^{\mathrm T}C$（$C$ 可逆）` }
      ] }
    ],

    /* 刷卷顺序：order 是先做的 4 份 */
    plan: [
      R`先做 4 份：**23秋A → 24春A → 25秋B → 25秋A**（最后一份限时 120 分钟当模拟）。`,
      R`每份做完对答案，错的题在逐卷索引里点卡，重做那张卡的例题和练习，再把这道题拍给线代项目批改，进错题区。`,
      R`其余 6 份按逐卷索引挑你还标着 ✗ 的考点做，不必整卷重刷。`,
      R`严选题里是往年原题的：1-3、1-14、2-25、2-34、3-14（= 23春A 第8题）、3-28、3-31（= 25秋B 第13题）、4-18（= 21秋A 第9题）、4-27、5-15。`
    ],

    /* 10 份真题逐题索引。tp 是考点 id（可多个）；先做的 4 份带 order */
    papers: [
      { id: "23秋A", name: "2023 秋 A 卷", order: 1, struct: "选择 5×4｜填空 6×5｜解答 3×12｜证明 2×7", qs: [
        { no: "1", sc: 4, q: R`选择：$A^2=A$，哪个成立（若 $A$ 可逆则 $A=E$）`, tp: ["inv-abs"] },
        { no: "2", sc: 4, q: R`选择：$A$ 经初等变换化为 $B$，行列式的关系`, tp: ["elem-det"] },
        { no: "3", sc: 4, q: R`选择：哪个矩阵不能相似于对角矩阵（重根看几何重数）`, tp: ["sim-sel"] },
        { no: "4", sc: 4, q: R`选择：$\alpha_1,\alpha_2,\alpha_3$ 相关、$\alpha_2,\alpha_3,\alpha_4$ 无关，推出什么`, tp: ["vec-abs"] },
        { no: "5", sc: 4, q: R`选择：由基础解系和两个特解写通解`, tp: ["sol-abs"] },
        { no: "6", sc: 5, q: R`4 阶行列式，对角线是 3、其余是 1`, tp: ["det-row"] },
        { no: "7", sc: 5, q: R`$A=\alpha\beta^{\mathrm T}$，求 $A^n$`, tp: ["rank1"] },
        { no: "8", sc: 5, q: R`$\mathbf R^3$ 中两个向量构成的基之间的过渡矩阵`, tp: ["trans"] },
        { no: "9", sc: 5, q: R`$A=\begin{pmatrix}3&-4\\4&3\end{pmatrix}$，求 $\|A^2\alpha\|$`, tp: ["norm"] },
        { no: "10", sc: 5, q: R`$A\sim B$，$|E-A|=|E-2A|=|E-3A|=0$，求 $|B^{-1}+2E|$`, tp: ["eig-abs"] },
        { no: "11", sc: 5, q: R`$f=(x_1+x_2-x_3)^2+(x_2+x_3)^2$ 是否正定`, tp: ["pd-sq"] },
        { no: "12", sc: 12, q: R`含参数 $a$ 的 3 元方程组，讨论解并求通解`, tp: ["para-eq"] },
        { no: "13", sc: 12, q: R`4 个 4 维向量求秩、极大无关组并表示其余`, tp: ["maxind"] },
        { no: "14", sc: 12, q: R`3 阶实对称矩阵求正交矩阵 $Q$（重根要施密特正交化）`, tp: ["odiag"] },
        { no: "15", sc: 7, q: R`$\beta$ 是三个不同特征值的特征向量之和，证 $\beta,A\beta,A^2\beta$ 无关`, tp: ["li-A"] },
        { no: "16", sc: 7, q: R`$A,B$ 正定，证 $A+B$ 正定`, tp: ["pd-def"] }
      ] },
      { id: "24春A", name: "2024 春 A 卷（2023 级）", order: 2, struct: "填空 10×5｜计算 3×12｜证明 2×7", qs: [
        { no: "1", sc: 5, q: R`4 阶 X 型行列式（$a\pm b$）`, tp: ["det-blk"] },
        { no: "2", sc: 5, q: R`3 阶 $|A|=2,|B|=-4$，求 $|2A^*B^{-1}|$`, tp: ["adj"] },
        { no: "3", sc: 5, q: R`$A=\alpha\beta^{\mathrm T}$，求 $A^5$`, tp: ["rank1"] },
        { no: "4", sc: 5, q: R`$AB=A+B$，求 $(A-E)^{-1}$`, tp: ["inv-abs"] },
        { no: "5", sc: 5, q: R`$BA=A+2B$，求 $B$`, tp: ["mat-eq"] },
        { no: "6", sc: 5, q: R`3 阶矩阵列向量组线性相关，求 $t$`, tp: ["vec-num"] },
        { no: "7", sc: 5, q: R`可逆 $A$ 每行元素和为 6，求 $3A^{-1}+2E$ 的一个特征值`, tp: ["eig-abs"] },
        { no: "8", sc: 5, q: R`$A$ 与 $\operatorname{diag}(-1,2,y)$ 相似，求 $y$`, tp: ["sim-par"] },
        { no: "9", sc: 5, q: R`已知列向量的关系，求 $Ax=b$ 的通解`, tp: ["sol-col"] },
        { no: "10", sc: 5, q: R`含参矩阵正定求 $a$（先由对称定另一个参数）`, tp: ["pd-par"] },
        { no: "11", sc: 12, q: R`含参数 $k$ 的方程组，讨论唯一解、无解、无穷多解（同 22秋A 第五题）`, tp: ["para-eq"] },
        { no: "12", sc: 12, q: R`5 个 4 维向量求秩、极大无关组并表示其余`, tp: ["maxind"] },
        { no: "13", sc: 12, q: R`正交变换化 $f=x_1^2+4x_2^2+5x_3^2+4x_1x_2$ 为标准形`, tp: ["quad-orth"] },
        { no: "14", sc: 7, q: R`$A$ 可逆，证 $A^{\mathrm T}A$ 正定`, tp: ["pd-def"] },
        { no: "15", sc: 7, q: R`$A^2=E$，证 $r(A-E)+r(A+E)=n$`, tp: ["rank-ineq"] }
      ] },
      { id: "25秋B", name: "2025 秋 B 卷", order: 3, struct: "填空 6×5｜选择 5×4｜解答 3×12｜证明 2×7", qs: [
        { no: "1", sc: 5, q: R`3 阶矩阵不可逆，求 $a$`, tp: ["det-tri"] },
        { no: "2", sc: 5, q: R`$A^2-5A+5E=O$，求 $(A-2E)^{-1}$`, tp: ["inv-abs"] },
        { no: "3", sc: 5, q: R`$Q=\begin{pmatrix}5&-12\\12&5\end{pmatrix}$，求 $\|Q^2\alpha\|$`, tp: ["norm"] },
        { no: "4", sc: 5, q: R`$\mathbf R^2$ 两组基的过渡矩阵`, tp: ["trans"] },
        { no: "5", sc: 5, q: R`2 阶 $A$ 两个不同特征值，$A^2(\alpha_1+\alpha_2)=\alpha_1+\alpha_2$，求 $|A|$`, tp: ["eig-abs"] },
        { no: "6", sc: 5, q: R`三个平方和的二次型是否正定`, tp: ["pd-sq"] },
        { no: "7", sc: 4, q: R`选择：矩阵运算哪个正确`, tp: ["ops"] },
        { no: "8", sc: 4, q: R`选择：3 阶 $|A|=2$，求 $|A^*|$`, tp: ["adj"] },
        { no: "9", sc: 4, q: R`选择：$A,B$ 可逆且相似，哪个结论错误`, tp: ["sim-sel"] },
        { no: "10", sc: 4, q: R`选择：$\alpha_i$ 相关 ⇒ $A\alpha_i$ 相关`, tp: ["vec-abs"] },
        { no: "11", sc: 4, q: R`选择：4 阶实对称 $A^2+A=O$、$r(A)=3$，相似于哪个对角矩阵`, tp: ["sim-sel"] },
        { no: "12", sc: 12, q: R`$Ax=\beta$ 无解求 $a$，再求 $A^{\mathrm T}Ax=A^{\mathrm T}\beta$ 的通解`, tp: ["para-eq", "ata"] },
        { no: "13", sc: 12, q: R`含参数 $a$ 的 4 个向量：何时相关，求极大无关组并表示其余`, tp: ["maxind"] },
        { no: "14", sc: 12, q: R`3 阶实对称矩阵求正交矩阵 $Q$`, tp: ["odiag"] },
        { no: "15", sc: 7, q: R`$A\alpha_1=0,A\alpha_2=\alpha_1,A^2\alpha_3=\alpha_1$，证 $\alpha_1,\alpha_2,\alpha_3$ 无关`, tp: ["li-A"] },
        { no: "16", sc: 7, q: R`实对称 $A^3+A=O$，证 $A=O$`, tp: ["sym-zero"] }
      ] },
      { id: "25秋A", name: "2025 秋 A 卷（当模拟）", order: 4, struct: "填空 6×5｜选择 5×4｜解答 3×12｜证明 2×7", qs: [
        { no: "1", sc: 5, q: R`3 阶矩阵不可逆，求 $a$`, tp: ["det-tri"] },
        { no: "2", sc: 5, q: R`$BA=B+2E$，求 $|B|$`, tp: ["mat-eq"] },
        { no: "3", sc: 5, q: R`$\mathbf R^2$ 两组基的过渡矩阵`, tp: ["trans"] },
        { no: "4", sc: 5, q: R`$Q=\begin{pmatrix}3&-4\\4&3\end{pmatrix}$，求 $\|Q^3\alpha\|$`, tp: ["norm"] },
        { no: "5", sc: 5, q: R`3 个不同特征值，$\alpha_3=\alpha_1+2\alpha_2$，求 $Ax=\beta$ 的通解`, tp: ["sol-col"] },
        { no: "6", sc: 5, q: R`三个平方和的二次型是否正定`, tp: ["pd-sq"] },
        { no: "7", sc: 4, q: R`选择：矩阵运算哪个正确`, tp: ["ops"] },
        { no: "8", sc: 4, q: R`选择：4 阶 X 型行列式`, tp: ["det-blk"] },
        { no: "9", sc: 4, q: R`选择：$A^3=O$，$E-A$、$E+A$ 是否可逆`, tp: ["inv-nil"] },
        { no: "10", sc: 4, q: R`选择：$Ax=0$ 与 $A^{\mathrm T}Ax=0$ 的关系`, tp: ["ata"] },
        { no: "11", sc: 4, q: R`选择：$P^{-1}AP=\operatorname{diag}(0,1,2)$，求 $A(\alpha_1+\alpha_2+\alpha_3)$`, tp: ["sim-sel"] },
        { no: "12", sc: 12, q: R`含参数 $a$ 的三对角方程组，讨论解`, tp: ["para-eq"] },
        { no: "13", sc: 12, q: R`6 个 4 维向量求秩、极大无关组并表示其余`, tp: ["maxind"] },
        { no: "14", sc: 12, q: R`$A=\begin{pmatrix}0&-1\\2&-3\end{pmatrix}$，求 $A^5$`, tp: ["apow"] },
        { no: "15", sc: 7, q: R`$A\beta\ne0$，证 $\beta+\alpha_1,\beta+2\alpha_2,\beta+3\alpha_3$ 无关`, tp: ["li-beta"] },
        { no: "16", sc: 7, q: R`3 阶对称矩阵正定，证右下 2 阶子矩阵正定`, tp: ["pd-sub"] }
      ] },
      { id: "20秋A", name: "2020 秋 A 卷", struct: "计算小题 8×6｜解答 3×12｜证明 2×8", qs: [
        { no: "1", sc: 6, q: R`解 2 阶矩阵方程 $AX+B=12J$`, tp: ["mat-eq"] },
        { no: "2", sc: 6, q: R`4 阶行列式，对角线含 $\pm x$、$\pm y$`, tp: ["det-tri"] },
        { no: "3", sc: 6, q: R`初等矩阵的幂：$P^{2020}AQ^{2021}$`, tp: ["elem-pow"] },
        { no: "4", sc: 6, q: R`$r(A)=2$，已知 3 个解，求通解`, tp: ["sol-abs"] },
        { no: "5", sc: 6, q: R`向量在一组基下的坐标`, tp: ["coord"] },
        { no: "6", sc: 6, q: R`$\mathbf R^2$ 两组基的过渡矩阵`, tp: ["trans"] },
        { no: "7", sc: 6, q: R`正交矩阵求未知元素`, tp: ["orth"] },
        { no: "8", sc: 6, q: R`二次型正定，求 $t$`, tp: ["pd-par"] },
        { no: "9", sc: 12, q: R`含双参数 $a,b$ 的 4 元方程组`, tp: ["para-eq"] },
        { no: "10", sc: 12, q: R`5 个 3 维向量求秩、极大无关组并表示其余`, tp: ["maxind"] },
        { no: "11", sc: 12, q: R`求 $P$ 使 $P^{-1}AP$ 为对角矩阵（特征值 1,1,5）`, tp: ["diag"] },
        { no: "12", sc: 8, q: R`证 $\alpha_1+\alpha_2,\alpha_2+\alpha_3,\alpha_3+\alpha_1$ 无关、$\alpha_1-\alpha_2,\dots$ 相关`, tp: ["li-mat"] },
        { no: "13", sc: 8, q: R`$\beta$ 是三个不同特征值的特征向量之和，证 $\beta,A\beta,A^2\beta$ 无关`, tp: ["li-A"] }
      ] },
      { id: "21秋A", name: "2021 秋 A 卷", struct: "计算小题 8×5｜解答 3×12｜证明 4×6", qs: [
        { no: "1", sc: 5, q: R`范德蒙德行列式 $=0$，解 $x$`, tp: ["det-vdm"] },
        { no: "2", sc: 5, q: R`$A=(1,1,1)^{\mathrm T}$，求 $(AA^{\mathrm T})^{2022}$`, tp: ["rank1"] },
        { no: "3", sc: 5, q: R`初等矩阵夹乘 $A$ 的矩阵方程`, tp: ["elem-lr"] },
        { no: "4", sc: 5, q: R`$AB=A+2B$，求 $B$`, tp: ["mat-eq"] },
        { no: "5", sc: 5, q: R`$r(A)=2$，已知 $\beta_1+\beta_2$、$\beta_1+\beta_3$，求通解`, tp: ["sol-abs"] },
        { no: "6", sc: 5, q: R`$\mathbf R^2$ 两组基的过渡矩阵`, tp: ["trans"] },
        { no: "7", sc: 5, q: R`特征值 $1,-1,2$，求 $|A-5E|$`, tp: ["eig-abs"] },
        { no: "8", sc: 5, q: R`判断二次型是否正定`, tp: ["pd-num"] },
        { no: "9", sc: 12, q: R`含参数 $\lambda$ 的方程组（= 严选题 4-18）`, tp: ["para-eq"] },
        { no: "10", sc: 12, q: R`6 个 4 维向量求秩、极大无关组并表示其余`, tp: ["maxind"] },
        { no: "11", sc: 12, q: R`4 阶矩阵求 $P$ 对角化（特征值 0,0,0,2）`, tp: ["diag"] },
        { no: "12", sc: 6, q: R`2 阶 $|A|<0$，证 $A$ 可对角化`, tp: ["eig-prf"] },
        { no: "13", sc: 6, q: R`不同特征值的特征向量 $p_1,p_2$，证 $p_1+2p_2$ 不是特征向量`, tp: ["li-eig"] },
        { no: "14", sc: 6, q: R`3 阶正交矩阵 $|A|=1$，证 $|A-E|=0$`, tp: ["orth"] },
        { no: "15", sc: 6, q: R`特解 $\beta$ 与基础解系拼成的组无关`, tp: ["li-beta"] }
      ] },
      { id: "22.5补", name: "2022.5 补考卷", struct: "计算 6×6｜解答 12+12+16｜证明 3×8", qs: [
        { no: "1", sc: 6, q: R`分块下三角的 4 阶行列式`, tp: ["det-blk"] },
        { no: "2", sc: 6, q: R`$A=\begin{pmatrix}1&1\\1&1\end{pmatrix}$，求 $A^{2022}$`, tp: ["rank1"] },
        { no: "3", sc: 6, q: R`初等矩阵的幂 $P_1AP_2^2$`, tp: ["elem-pow"] },
        { no: "4", sc: 6, q: R`$AB=A+3B$，求 $B$`, tp: ["mat-eq"] },
        { no: "5", sc: 6, q: R`5 元 $r(A)=4$，已知解的和，求通解`, tp: ["sol-abs"] },
        { no: "6", sc: 6, q: R`$\mathbf R^2$ 两组基的过渡矩阵`, tp: ["trans"] },
        { no: "7", sc: 12, q: R`系数是范德蒙德型的含参方程组`, tp: ["para-eq"] },
        { no: "8", sc: 12, q: R`求 4 个向量的所有极大无关组`, tp: ["maxind"] },
        { no: "9", sc: 16, q: R`判断正定性，并用正交变换化标准形`, tp: ["pd-num", "quad-orth"] },
        { no: "10", sc: 8, q: R`$A^3=O$，证 $E-A$ 可逆并求逆`, tp: ["inv-nil"] },
        { no: "11", sc: 8, q: R`正交矩阵保内积：证 $\alpha_1+\beta_1$ 与 $\beta_1-\alpha_1$ 正交`, tp: ["orth"] },
        { no: "12", sc: 8, q: R`证 $\beta,\beta+\alpha_1,\beta+2\alpha_2,\beta+3\alpha_3$ 无关`, tp: ["li-beta"] }
      ] },
      { id: "22秋A", name: "2022 秋 A 卷（原卷无答案）", struct: "填空 5×4｜选择 5×4｜计算 2×8｜12+12+14+6", qs: [
        { no: "一(1)", sc: 4, q: R`4 阶递推型行列式`, tp: ["det-rec"] },
        { no: "一(2)", sc: 4, q: R`分块对角矩阵求逆`, tp: ["inv-num"] },
        { no: "一(3)", sc: 4, q: R`与 $\operatorname{diag}(3,4,-1)$ 相似，求 $b$`, tp: ["sim-par"] },
        { no: "一(4)", sc: 4, q: R`3 个向量线性相关，求 $t$`, tp: ["vec-num"] },
        { no: "一(5)", sc: 4, q: R`二次型正定，求 $a$ 的范围`, tp: ["pd-par"] },
        { no: "二(1)", sc: 4, q: R`选择：运算规律（含 $(AB)^*=B^*A^*$）`, tp: ["ops"] },
        { no: "二(2)", sc: 4, q: R`选择：哪个不是 $Ax=0$ 的解`, tp: ["sol-sel"] },
        { no: "二(3)", sc: 4, q: R`选择：$A$、$E+A$、$E-2A$ 都不可逆，求特征值`, tp: ["eig-abs"] },
        { no: "二(4)", sc: 4, q: R`选择：部分组与整体组的相关性`, tp: ["vec-abs"] },
        { no: "二(5)", sc: 4, q: R`选择：特征值相同是相似的什么条件`, tp: ["sim-sel"] },
        { no: "三(1)", sc: 8, q: R`3 阶 $|A|=\frac12$，求 $|(3A)^{-1}-2A^*|$`, tp: ["adj"] },
        { no: "三(2)", sc: 8, q: R`$AX=X+B$，求 $X$`, tp: ["mat-eq"] },
        { no: "四", sc: 12, q: R`4 个 4 维向量求秩、极大无关组并表示其余`, tp: ["maxind"] },
        { no: "五", sc: 12, q: R`含参数 $k$ 的方程组（同 24春A 第11题）`, tp: ["para-eq"] },
        { no: "六", sc: 14, q: R`写二次型矩阵，正交变换化标准形`, tp: ["quad-orth"] },
        { no: "七", sc: 6, q: R`$\beta$ 不是 $Ax=0$ 的解，证 $\beta,\beta+\alpha_1,\dots,\beta+\alpha_r$ 无关`, tp: ["li-beta"] }
      ] },
      { id: "22秋补B", name: "2022 秋补考 B 卷", struct: "填空 12×5｜解答 2×12｜证明 2×8", qs: [
        { no: "1", sc: 5, q: R`范德蒙德型 3 阶行列式`, tp: ["det-vdm"] },
        { no: "2", sc: 5, q: R`代数余子式组合 $A_{41}+4A_{44}$`, tp: ["det-cof"] },
        { no: "3", sc: 5, q: R`初等矩阵的幂 $P_3^5P_1^{10}AP_2^{10}$`, tp: ["elem-pow"] },
        { no: "4", sc: 5, q: R`求 $(A-3E)^{-1}$`, tp: ["inv-num"] },
        { no: "5", sc: 5, q: R`反对角矩阵求逆`, tp: ["inv-num"] },
        { no: "6", sc: 5, q: R`$\mathbf R^3$ 两组基的过渡矩阵`, tp: ["trans"] },
        { no: "7", sc: 5, q: R`向量在一组基下的坐标`, tp: ["coord"] },
        { no: "8", sc: 5, q: R`4 阶 $r(A)=2$，求 $r(A^*)$`, tp: ["adj-rank"] },
        { no: "9", sc: 5, q: R`3 个向量相关，求表示式`, tp: ["vec-num"] },
        { no: "10", sc: 5, q: R`$A=\begin{pmatrix}1&-\sqrt3\\\sqrt3&1\end{pmatrix}$，求 $\|A^3\alpha\|$`, tp: ["norm"] },
        { no: "11", sc: 5, q: R`特征值 $1,-1,2$，求 $|A^3-6A^2|$`, tp: ["eig-abs"] },
        { no: "12", sc: 5, q: R`判断二次型是否正定`, tp: ["pd-num"] },
        { no: "13", sc: 12, q: R`含参数 $\lambda$ 的方程组（同 21秋A 第9题）`, tp: ["para-eq"] },
        { no: "14", sc: 12, q: R`秩 1 的 3 阶矩阵求 $P$ 对角化`, tp: ["diag"] },
        { no: "15", sc: 8, q: R`证 $\alpha_1+\alpha_2,\alpha_2+2\alpha_3,\alpha_3+3\alpha_1$ 无关`, tp: ["li-mat"] },
        { no: "16", sc: 8, q: R`3 阶正定矩阵，证 $a_{33}>0$`, tp: ["pd-sub"] }
      ] },
      { id: "23春A", name: "2023 春 A 卷", struct: "填空 10×6｜解答 2×12｜证明 2×8", qs: [
        { no: "1", sc: 6, q: R`4 阶行和相等的行列式（22–25 轮换）`, tp: ["det-row"] },
        { no: "2", sc: 6, q: R`2 阶 $|A|=2$，求 $|(A^*)^*|$`, tp: ["adj"] },
        { no: "3", sc: 6, q: R`交换 $A$ 的两行得 $B$，求 $AB^{-1}$`, tp: ["elem-lr"] },
        { no: "4", sc: 6, q: R`上三角矩阵求逆`, tp: ["inv-num"] },
        { no: "5", sc: 6, q: R`特征值 $1,3,-1$，求 $|A^3-4A|$`, tp: ["eig-abs"] },
        { no: "6", sc: 6, q: R`$A=\begin{pmatrix}3&-4\\4&3\end{pmatrix}$，求 $\|A^3x\|$`, tp: ["norm"] },
        { no: "7", sc: 6, q: R`$\mathbf R^2$ 两组基的过渡矩阵`, tp: ["trans"] },
        { no: "8", sc: 6, q: R`$\beta$ 可唯一表示，写表示式（= 严选题 3-14）`, tp: ["vec-num"] },
        { no: "9", sc: 6, q: R`反对称矩阵 $A$，求 $\alpha^{\mathrm T}A\alpha$`, tp: ["skew"] },
        { no: "10", sc: 6, q: R`判断二次型是否正定`, tp: ["pd-num"] },
        { no: "11", sc: 12, q: R`$Ax=b$ 有两个不同解，求参数并写通解`, tp: ["para-eq"] },
        { no: "12", sc: 12, q: R`4 阶全 1 矩阵求 $P$ 对角化`, tp: ["diag"] },
        { no: "13", sc: 8, q: R`判断 $\beta+\alpha_1,\beta+\alpha_2,\beta+\alpha_3$ 是否相关`, tp: ["li-beta"] },
        { no: "14", sc: 8, q: R`3 阶对称矩阵正定，证右下 2 阶子式 $>0$`, tp: ["pd-sub"] }
      ] }
    ]
  });
})();
