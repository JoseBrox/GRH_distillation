# Local norm-fiber coarea and isolated Fourier estimate

This supplies the local continuous norm-fiber disintegration and the exact top last-entry Jacobian in New/Spanning/Frames/FiberMeasures.lean, at the split and unramified quadratic factors of the project. It also gives a uniform Fourier estimate for a single integral Hermitian norm fiber. The estimate is not the coupled Bessel floor-correlation bound.

## 1. Measures and a hyperbolic chart

Let \(F\) be a nonarchimedean local field, of residue cardinality \(q\), and \(L/F\) an unramified quadratic field extension or the split quadratic algebra \(F\times F\), with its usual involution. Normalize the additive measures by volume one on the rings of integers. Write \(N(a)=a\bar a\), \(m_L(a)=|N(a)|_F\) for the Haar modulus of multiplication by \(a\in L^\times\).

Choose \(\tau\in O_L\) of trace one and a skew generator \(\delta\) of the integral trace-zero module. This is possible also above 2: the trace is surjective in the unramified and split cases, and its kernel is a free rank-one direct summand, with a generator that is a unit of \(O_L\). Thus the coordinates \(\tau u+\delta s\), \(u,s\in F\), identify the integral lattice with \(O_F^2\), preserving the normalized product measure. Identify the skew coordinate \(\delta s\) with \(s\) using this measure.

The standard rank-\(k\) Hermitian form for \(k\ge2\) has an integral hyperbolic pair. In the field case, a unit of norm \(-1\) exists by surjectivity of the norm on unramified units (residue norm surjectivity and successive trace lifting). The vector \((1,c)\), \(N(c)=-1\), is primitive isotropic. Its pairing with the lattice is surjective; choose a partner of pairing one and subtract a multiple of the isotropic vector with prescribed trace to make that partner isotropic. This construction needs no division by 2. In the split case the same construction applies. The unimodular hyperbolic pair splits orthogonally. Coordinates in such an integral basis preserve the additive vector measure.

Write the norm in hyperbolic coordinates as
\[
 Q(a,b,w)=\operatorname{Tr}_{L/F}(\bar a b)+Q_0(w).
\]
Outside the Haar-null set \(a\notin L^\times\), define the fiber chart at \(t\in F\) by
\[
 b=a\left(\frac{\tau(t-Q_0(w))}{N(a)}+\delta s\right),
 \qquad s\in F.
\]
At fixed \(a,w\), the map \((t,s)\mapsto b\) has Jacobian
\[
 m_L(a)|N(a)|_F^{-1}=1.
\]
It follows from Fubini that the chart pushforward of \(da\,dw\,ds\), denoted \(\mu_t\), is a disintegration of vector measure along \(Q=t\). It is supported on that norm fiber. This is precisely the source flat-chart measure, with the two hyperbolic coordinates interchanged if necessary and index \(\delta t\).

## 2. Pointwise continuity, including the zero fiber

The chart also gives a canonical pointwise measure, not merely an almost-everywhere disintegration. For any continuous compactly supported test function \(\phi\), bound its support coordinates by a fixed constant \(C\). In the field case use the extension of \(|\cdot|_F\) to \(L\); in the split case put \(\|a\|=\max(|a_1|_F,|a_2|_F)\). For fixed \(a,w,t\), the set of \(s\) for which the chart can meet the support has measure at most \(C'/\|a\|\): subtract the two corresponding values of \(b\). This estimate is independent of \(t\). Over the bounded \(a\)-range the estimate is integrable: the ball \(\|a\|\le q^{-j}\) has measure \(q^{-2j}\). The \(w\)-range is bounded as well. At each invertible \(a\) and fixed \(w\), the integral in \(s\) is continuous in \(t\) by dominated convergence on a common bounded \(s\)-range for \(t\) near any fixed point. The preceding integrable majorant then proves
\[
 t\longmapsto\mu_t(\phi)
 \quad\text{is finite and continuous everywhere.}
\]
This gives Radon fiber measures, including at the singular norm value zero. Independence of the hyperbolic chart follows from uniqueness of disintegration almost everywhere and then continuity for each compact test function, since base Haar measure has full support. Equivalently, if \(t+\mathfrak p_F^h\) is a shrinking ball,
\[
 \mu_t(\phi)=\lim_{h\to\infty}
 q^h\int_{\{Q(x)\in t+\mathfrak p_F^h\}}\phi(x)\,dx .
\]
All statements extend to a finite product of these local factors by product measures and the same bounds (or first for product tests, then uniform approximation on compact support).

## 3. Top last-entry measure

Take the actual orthogonal middle decomposition \(X_0\perp Lz\), with \(X_0\) standard of rank \(k\ge2\), \(h(z,z)=-N\ne0\), \(N=\pi\bar\pi\), \(\pi\in L^\times\). The source uses the unit-norm signed coordinate \(\pi^{-1}z\), of norm \(-1\). In these normalized coordinates the norm is \(Q_0(x)-N(c)\), where the vector is \(x+c\pi^{-1}z\).

Apply the preceding chart to the hyperbolic pair in \(X_0\), leaving \(c\) free. The norm-\(-N\) fiber is exactly \(dc\,d\mu_{N(c)-N}(x)\) in this chart, with the original normalized vector measures. Now set \(t=h(z,y)\), so \(c=-\bar\pi^{-1}t\), and \(y=x-N^{-1}tz\). Hence for compact continuous \(\Phi\) the exact formula is
\[
 \int\Phi(y)\,d\mu_{\mathrm{top}}(y)
 =m_L(\pi)^{-1}
 \int_L\int_{Q_0(x)=t\bar t/N-N}
       \Phi(x-N^{-1}tz)\,d\mu_{t\bar t/N-N}(x)\,dt .
\]
There is no unspecified normalization: the factor is the Haar modulus of multiplication by \(-\bar\pi^{-1}\). The identity also follows for nonnegative measurable tests by the chart pushforward. These are the local fiber and top-floor disintegration assertions used in the global Siegel comparison. No class-sum bound is inferred from this formula alone.

## 4. A single norm-fiber Fourier estimate

Let \(\psi:F\to\mathbf C^\times\) be an additive character of conductor \(O_F\), and \(Q(x)=\sum_{i=1}^k N(x_i)\), \(k\ge2\). For \(b\in L^k\) define
\[
 I_t(b)=\int_{Q(x)=t}1_{O_L^k}(x)
       \psi(\operatorname{Tr}_{L/F}(b^*x))\,d\mu_t(x).
\]
Suppose \(b\in\pi_F^{-d}O_L^k\setminus\pi_F^{-d+1}O_L^k\), \(d\ge1\), where \(\pi_F\) is a base uniformizer. For a quadratic frequency \(s\in F\), write \(j=\max(0,-v_F(s))\) (and \(j=0\) for \(s=0\)). The integral over the full lattice with additional phase \(\psi(sQ(x))\) vanishes if \(j<d\), by translating by \(\pi_F^j O_L^k\). The quadratic phase is unchanged, and the linear character on the translating subgroup is nontrivial by the perfect integral trace pairing. If \(j\ge d\), complete the square by translation by \(s^{-1}b\in O_L^k\). The absolute value of the resulting quadratic Gauss integral is \(q^{-jk}\), by the split and unramified norm Gauss formula in lsernau-exact-hermitian-singular-series.md. In particular the Fourier transform in the norm variable is integrable. Its inversion at every \(t\) is justified by Section 2's shrinking-ball formula (finite-frequency inversion followed by dominated convergence).

The frequency shell has measure \((1-q^{-1})q^j\). Thus
\[
 |I_t(b)|
 \le \frac{1-q^{-1}}{1-q^{-(k-1)}}q^{-(k-1)d}
 \le q^{-(k-1)d}.
\]
This is uniform in \(t\) and holds in both local types, including dyadic unramified factors. For integral \(b\) one gets the bound \(1+(1-q^{-1})\sum_{j\ge1}q^{-(k-1)j}\) by the same Gauss majorant.

For a compact locally constant test function the quadratic-frequency inversion also follows by partition into finitely many lattice cosets, rescaling each coset and completing the square or using the same translation cancellation. In particular sufficiently large frequency shells have absolute integral \(O_\phi(q^{-jk})\); this justifies Fourier inversion for the local step-function density tests. For arbitrary compact continuous tests, the shrinking-ball disintegration is valid; absolute integrability of their untruncated Fourier transforms is not asserted.

The displayed bound isolates the local additive Fourier contribution of one norm fiber, not of a product of coupled Bessel phases with floor weights. It therefore supplies a useful local ingredient but does not close the weighted open-link moment.

Source correspondence: pinned Lib/General/Measure/QuadricDisintegration.lean (flatChart), New/Spanning/Frames/FiberMeasures.lean, 229--294 and 389--529. The proof uses the elementary measure Jacobian, not an imported quantitative Siegel theorem. No fresh formal replay is claimed.
