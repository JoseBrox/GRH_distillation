# A short global sieve: height packing, one-sided Poisson, and weighted recursion

This is a replacement for the **global summation part** of
New/Spanning/MainTerm/GlobalSieve.lean. The leading mass term and
its exact Poisson factors are unchanged. The proof also gives
a smaller uniform error exponent. It does not construct the
local sieve systems: the archimedean and nonsplit finite
floor-correlation estimates and the actual filling data are
still required for the sharp open same-link moment.

## 1. A uniform height sum by product-disc packing

Let \(E\) be any CM field of degree \(2f\), with one complex
embedding \(\sigma\) from each conjugate pair. For \(y\in E\)
let \(\mathfrak d(y)=\{a\in O_E:ay\in O_E\}\), and use
\[
  H(y)=N\mathfrak d(y)\prod_\sigma
                          \max(1,|\sigma y|)^2.
\]
We prove the stronger absolute bound
\[
                  \sum_{y\in E}H(y)^{-3}<38^f.             \tag{1}
\]
In particular this includes all finite sets of \(T\)-integers
appearing in the source.

For an integral nonzero ideal \(\mathfrak d\) of norm \(D\),
and real \(R_\sigma\ge1\), consider the points of
\(\mathfrak d^{-1}\) in the product of discs of radii \(R_\sigma\).
For a nonzero difference \(z\) of two such points, the
integral ideal \(z\mathfrak d\) has norm at least one, so
\(\prod_\sigma|\sigma z|^2\ge D^{-1}\). Rescale the discs
to radius one. The rescaled points are separated in the
maximum of the complex Euclidean norms by at least
\[
               t=(D\prod_\sigma R_\sigma^2)^{-1/(2f)}\le1 .
\]
The product-discs of radius \(t/2\) centered at these
points have disjoint interiors and lie in the product
of discs of radius \(1+t/2\). The volume ratio gives
\[
 \#\{y\in\mathfrak d^{-1}:|\sigma y|\le R_\sigma\}
     \le(1+2/t)^{2f}
     \le 9^f D\prod_\sigma R_\sigma^2.                       \tag{2}
\]
This needs no covolume or discriminant bound.

Use
\(\max(1,|\sigma y|)^{-6}
    =\int_{\max(1,|\sigma y|)}^\infty6R^{-7}\,dR\).
Tonelli and (2) give
\[
 \sum_{y\in\mathfrak d^{-1}}\prod_\sigma
                       \max(1,|\sigma y|)^{-6}
   \le (27/2)^f D,
\]
because \(\int_1^\infty 6R^{-5}dR=3/2\).
Separate the exact denominator ideals in the height
sum, enlarge the summation for each ideal to
\(\mathfrak d^{-1}\), and sum:
\[
 \sum_{y\in E}H(y)^{-3}
 \le (27/2)^f\sum_{\mathfrak d\ne0}(N\mathfrak d)^{-2}
 = (27/2)^f\zeta_E(2)
 \le ((27/2)\zeta(2)^2)^f<38^f.
\]
The Euler inequality follows prime by prime, since the
sum of residue degrees above a rational prime is at
most \(2f\); \((27/2)\zeta(2)^2=3\pi^4/8<38\).
This replaces the height-sum constant used in
GlobalSieve.lean (there \(64\cdot38\exp(4)\) per
infinite place).

For a nonzero \(T\)-integer \(y\) put \(G_T(y)=\prod_{w\in T}
q_w^{v_w(y)}\) and \(D_T(y)=\prod_{w\in T}q_w^{\max(0,-v_w(y))}\).
These are the source generalized index and denominator index.
Then
\[
 D_T(y)=N\mathfrak d(y),\qquad
 \sqrt{G_T(y)}\le\prod_\sigma|\sigma y|.
\]
The first follows from integrality off \(T\); the second
is the product formula with the off-\(T\) valuations
nonnegative.

Write \(d_k(t)=t^k\min(1,t^6)\). If
\(|c_\sigma|^{-1}\le x_\sigma\le B\), \(B\ge1\), then
\[
 \begin{split}
 &\prod_\sigma d_k(|c_\sigma\sigma y|^{-1})
             \frac{G_T(y)^{k/2}}{D_T(y)^3}\\
 &\hspace{20mm}\le
       B^{6f}\prod_\sigma x_\sigma^k\ H(y)^{-3}.
 \end{split}                                               \tag{3}
\]
Indeed use the product formula to cancel the \(k\)-powers
of \(|\sigma y|^{-1}\). At each place the remaining minimum
is bounded by \(B^6\max(1,|\sigma y|)^{-6}\).
Sum (3) and apply (1). Thus the same frequency theorem
holds with \(38 B^6\), rather than \(b^3 B^6\), at each
infinite place.

## 2. One-sided Poisson without pointwise summability assumptions

Let \(X\) be a finite product of archimedean and
nonarchimedean local fields as an additive group,
\(\Lambda\) a discrete cocompact subgroup,
\(c=\operatorname{vol}(X/\Lambda)^{-1}\), and
\(\Lambda^\perp\) its dual lattice.
Suppose \(F\ge0\) is integrable on \(X\) and
\(\sum_{\xi\in\Lambda^\perp}|\widehat F(\xi)|<\infty\).
For every finite \(V\subseteq\Lambda\) at whose points
\(F\) is lower semicontinuous,
\[
        \sum_{\lambda\in V}F(\lambda)
          \le c\sum_{\xi\in\Lambda^\perp}|\widehat F(\xi)|.
                                                               \tag{4}
\]
No continuous representative for \(F\) itself is required.

To prove this, periodize \(F\) as an \(L^1\) function
on the compact quotient. Tonelli and Haar disintegration
give its Fourier coefficients \(c\widehat F(\xi)\), for
probability Haar measure on the quotient. The absolutely
summable Fourier series defines a continuous function \(P\)
with these coefficients and equals the periodization
almost everywhere (uniqueness of Fourier coefficients
on a compact abelian group, by density of characters).
At the identity the finite partial sum on the left of (4)
is bounded by \(P(0)\): for any \(\epsilon>0\), lower
semicontinuity at the finitely many \(\lambda\)'s gives
a neighborhood of zero in which their translated sum
is at least their sum at zero minus \(\epsilon\).
On this neighborhood that finite sum is bounded by the
periodization, hence by \(P\) almost everywhere.
Every nonempty open set has positive Haar measure,
and \(P\) is continuous. Let \(\epsilon\downarrow0\).
The bound on \(P(0)\) by the absolute Fourier sum proves
(4). The same proof applies if only all finite
Fourier partial sums have a common bound, since this
implies absolute summability.

For the source use \(X=E_\infty\times\prod_{w\in T}E_w\),
\(\Lambda=\{(r_\sigma\sigma y,y_T):y\in O_{E,T}\}\)
and \(r_\sigma>0\).
Normalize the local finite additive measure to give
the integers volume one and the archimedean measure
to be the usual complex Lebesgue measure. The unscaled
covolume is \(2^{-f}\sqrt{|\Delta_E|}\):
strong additive approximation (CRT after clearing a
finite set of denominators) reduces the finite
components to the integer boxes, and the remaining
ambiguity is exactly \(O_E\) in the archimedean
coordinates. Its usual Minkowski lattice covolume is
the stated value. Hence
\[
       c=\frac{(2/\operatorname{rd}E)^f}
                    {\prod_\sigma r_\sigma^2}
         =\frac{\operatorname{vol}\widehat O_E}
                    {\prod_\sigma r_\sigma^2}
\]
in the source global measure convention.
The first equality uses the volume-one finite measure
on \(X\); the last uses the self-dual adelic measure
off \(T\).

To check the dual lattice, use the standard adelic
trace character and the generator \(\delta_E\) of
the different. Multiplication by \(-1/\delta_E\)
makes the finite integer boxes self-annihilating.
The archimedean wave in the source is
\(\exp(c-\bar c)\). Here the different generator
has purely imaginary images in the actual frame
normalization \( \kappa_\sigma=M\sigma(\delta_E)/(2\pi i)
\in\mathbf R^\times\).
Accordingly the dual point associated to \(y\in
O_{E,T}\) has components
\[
      \left(\frac{2\pi i}{\sigma(\delta_E)r_\sigma}
                           \sigma(y)\right)_\sigma,\qquad y_T.
\]
Indeed pairing an unscaled rational point with this
frequency combines the archimedean exponential of
\(2\pi i\operatorname{Tr}_{E/\mathbf Q}
(yx/\delta_E)\) with the finite character of
\(-yx/\delta_E\); they are inverse in the source
sign convention, and the off-\(T\) factors are
trivial. Exhaustion of the dual follows from
self-duality of the full rational adelic lattice:
extend the character of \(X\) trivially on the
integer boxes off \(T\), pass to the additive
adelic quotient, and use the standard trace
dual-lattice identity. Scaling divides the
archimedean dual frequencies by \(r_\sigma\).
Equivalently this calculation is the extension
to the adeles and Fourier-support computation of
GlobalSieve.lean, 200--415. An overall reversal
of sign of the Fourier convention is immaterial
to (4). In particular all the factors of the
source \(\operatorname{poissonConst}\) are retained.

## 3. The recursive inequality and a Schur improvement

Let \(A\) be the finite set of allowable nonzero rational
head entries. At depth \(i\) use the source scale
\(r_{\sigma,i}\), frequency bound \(\beta_i(\xi)\)
and nonnegative weight \(w_i(p)\) on prefixes
\(p\in A^i\). We assume exactly the source local
sieve axioms after taking the product over places:
the common-entry integral of \(J_{i+1}\) gives
\(J_i\); for every common last entry its matrix
on the preceding prefixes is positive semidefinite,
and its summed density is lower semicontinuous
at the sampled points; its Fourier transforms
are bounded by \(\beta_i(\xi)w_i(p)w_i(q)\).
Also when the last entries differ, \(J_i\) has
the bound with the inverse-difference frequency
and the two depth-\(i\) weights. The local
positivity follows down the sieve by integrating
positive matrices with a common entry; for
lower semicontinuity of the summed density,
Fatou applies to the nonnegative quadratic
form evaluated on the fixed vector of ones.
The local product system is positive by the
Schur product theorem (or tensor the Gram
vectors). Integrability and the Fourier bounds
are still the analytic local hypotheses.

Let \(D_{i+1}\) be the summed density over two
prefixes \(p,q\in A^i\) and a common next entry
in \(A\). Let \(D_0\) be the real bottom mass,
\(W_i=\sum_{p\in A^i} w_i(p)\), and let
\(c_i\) be the Poisson factor from §2.
For each \(i\) suppose the sum of \(\beta_i\)
over nonzero rational frequencies at the
relevant scales is at most \(\epsilon_i\),
and the same bound holds for the
inverse-difference frequency at the
preceding entry (denote it \(\epsilon'_{i-1}\)).
Then summing Fourier bounds for the common-entry
density and using (4) gives
\[
  D_{i+1}\le c_i\left(
       \Re\sum_{p,q\in A^i}J_i(p,q)
                     +\epsilon_i W_i^2\right).             \tag{5}
\]
The zero coefficient is exactly the common-entry
integral; there is no Fourier loss on it.

Separate equal and different last entries
in the double sum in (5). For \(i>0\) put
\(u_t=\sum_{p\in A^{i-1}}w_i(p,t)\).
The off-diagonal absolute contribution is
bounded by \(\sum_{t\ne s}u_t u_s B_{ts}\),
where \(B_{ts}\) is the nonnegative decay
at the inverse-difference frequency.
For fixed \(t\), the nonzero rational numbers
\((t^{-1}-s^{-1})/M\) are distinct as \(s\)
varies. They are integral off \(T\) because
the inverses of \(M,t,s\) are.
Thus the frequency sum bound gives
\(\sum_{s\ne t}B_{ts}\le\epsilon'_{i-1}\).
For fixed \(s\) the column bound is the same.
The inequality \(2u_tu_s\le u_t^2+u_s^2\)
therefore gives
\[
 \Re\sum_{p,q\in A^i}J_i(p,q)
     \le D_i+\epsilon'_{i-1}\sum_{t\in A}u_t^2.              \tag{6}
\]
In contrast to the pointwise estimate, this
pays a sum of squares of last-entry block
weights rather than the square of their sum.

Put \(C_i=\prod_{a<i}c_a\), \(C_0=1\),
and omit the off-diagonal error when \(i=0\).
Equations (5)--(6) telescope:
\[
 \frac{D_{n}}{C_{n}}\le D_0+
   \sum_{i=0}^{n-1}
     \frac{\epsilon_i W_i^2+
       \epsilon'_{i-1}\sum_tu_t^2}{C_i}.                    \tag{7}
\]
This is valid with variable scales and error
bounds at each depth. For a common \(\epsilon\)
and \(W_i^2\le\Gamma C_i\), it implies the
source \(D_n\le C_n(D_0+2n\Gamma\epsilon)\).
Restricting the final common entry to a subset
only decreases the sum, by the nonnegative
common-entry density. Thus (7) includes the
restricted final-entry set in the open-cell
application. It is not necessary to bound
every \(J_i(p,q)\) individually by a maximum
absolute value.

## 4. Substitution of the actual source weights and scales

Use the notation of the source:
\(n=\rho+1\), \(\rho\ge10^5\), \(b\ge1000\),
\[
   1\le|\kappa_\sigma|\le b^{23},\qquad
   N\le b^{60n},\qquad \operatorname{rd}E\le b,\qquad
   r_{\sigma,i}=\kappa_\sigma^{2(\rho-i)}/N.
\]
The decay exponent is \(k'=k-n^7\ge0\).
For a rational frequency with archimedean scale
\(c_\sigma/r_{\sigma,i}\), use the actual hypothesis
\(|c_\sigma|^{-1}\le|\kappa_\sigma|/M\).
The inverse scale is bounded by
\[
 x_\sigma=\frac{|\kappa_\sigma|^{2\rho+1}}{MN}
       \le B=b^{23(2\rho+1)}.
\]
By (1)--(3),
\(38 B^6\le b^{n^9}\) on these scales.
Including the supplied local decay prefactors
\(b^{2000n^9 f}\) at infinity and \(b^{n^9 f}\)
at the finite places gives
\[
 \epsilon\le b^{2002n^9 f}\operatorname{decayConst},\qquad
 \operatorname{decayConst}
       =\prod_\sigma\operatorname{scaledVolumeRatio}
                                       \,x_\sigma^{k'}.
\]
Here \(\operatorname{scaledVolumeRatio}\) is the same
source scalar as in the actual archimedean Fourier
hypothesis; this argument neither estimates it
nor derives that hypothesis.

For a nonzero global head weight at depth \(i\le\rho\),
each partial product \(\delta_j\), \(1\le j\le i\),
is integral everywhere, because it is integral off
\(T\) and its finite weight vanishes unless integral
at \(T\). The source archimedean cutoff on the
scaled partial product and the inverse scale bound
\(N^j\le b^{60n^2}\) give
\[
            |\sigma(\delta_j)|\le R=b^{120n^2}.
\]
The tuple of partial products determines the head
(take consecutive quotients). Applying (2) with
\(D=1\) bounds the number of nonzero weight heads
by \((9R^2)^{fi}\).
For one partial product, the product formula gives
\[
 \prod_\sigma \max(1,|s_{\sigma,j}\sigma(\delta_j)|^{-1})
                  \sqrt{G_T(\delta_j)}
   \le \prod_\sigma\max(|\sigma(\delta_j)|,|s_{\sigma,j}|^{-1})
   \le R^f,
\]
where \(s_{\sigma,j}=\prod_{a<j}r_{\sigma,a}\).
Raise to the source exponent \(n^6\) and multiply
over the \(i\) partial products. Consequently
\[
 W_i\le b^{(120n^8+240n^2+1)fi}.
\]
Since \((2/\operatorname{rd}E)^f\ge b^{-f}\)
and \(r_{\sigma,i}\le b^{46\rho}\), one has
\(C_i\ge b^{-(92\rho+1)fi}\ge b^{-100n^2 f}\)
for \(i\le\rho\).
It follows that
\[
 \frac{W_i^2}{C_i}
 \le b^{(240n^9+480n^3+2n+100n^2)f}
 \le b^{241n^9 f}.
\]
The last comparison uses \(n\ge10^5+1\);
in particular \(480n^3+2n+100n^2\le n^9\).
This improves the source exponent \(400n^9 f\).

Substitute into (7), with the uniform errors
and \(n=\rho+1\). Since \(2n\le b^{n^9 f}\),
the final bound in the source notation is
\[
 \boxed{\quad
 D_n\le\left(\prod_{i<n}\operatorname{poissonConst}(i)\right)
 \left[
       \left(\prod_\sigma
          \frac{1+b^{-10}}{\deg_\sigma}\right)\operatorname{mass}_T
       +b^{2244 n^9 f}\operatorname{decayConst}
 \right].\quad}                                             \tag{8}
\]
Thus the global summation preserves the leading term
exactly and improves the error exponent \(2403\)
to \(2244\). It also allows the finer variable
error/weight version (7) if the local supplier
provides nonuniform bounds. No stronger leading
constant is needed from this arithmetic summation.
The actual same-link energy still depends on the
local floor and nonsplit mass bounds, the top
Siegel integration, and their assembly on the
specified filling data. This chapter is not a
proof of those local hypotheses or a claim that
the sharp moment itself has been closed.

Source correspondence:
[GlobalSieve.lean](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Spanning/MainTerm/GlobalSieve.lean),
102--201 (product formula and frequencies), 416--772
(one-sided Poisson and recursion), 804--860 (decay scales),
862--1175 (weights and final sieve).
The proof uses only ideal norms, volume packing,
the Dedekind zeta Euler product and Fourier uniqueness
on a compact additive quotient. No new formal
replay or independent audit is claimed.
