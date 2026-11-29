# Exact absolute Hermitian singular-series bound

This replaces the off-\(T\) Gauss-sum majorant used in the top Siegel-density comparison, on the project's CM fields. It is not a bound for the Bessel phase mass on the nonsplit unitary group, or for the weighted floor-correlations.

## 1. Local calculation

Let \(K\) be a nonarchimedean local field, with residue cardinality \(q\), uniformizer \(\pi\), and normalized additive Haar measure on \(O_K\). Let \(L/K\) be the unramified quadratic extension or the split quadratic algebra \(K\times K\), with involution \(x\mapsto\bar x\), and give \(O_L\) additive mass one. Choose a character \(\psi\) of \(K\) with conductor \(O_K\). For a unit \(u\in O_K^\times\), define
\[
  g_j(u)=\int_{O_L}\psi(\pi^{-j}u x\bar x)\,dx
\]
for integers \(j\ge0\). Then \(g_0=1\) and
\[
 g_j(u)=q^{-j}\quad\text{in the split case},\qquad
 g_j(u)=(-1)^j q^{-j}\quad\text{in the nonsplit case}.
\]

Indeed, in the split case, \(x=(a,b)\) and \(x\bar x\) corresponds to \(ab\). Integrate first in \(b\): the inner integral is precisely the indicator of \(a\in\pi^j O_K\).

In the nonsplit case the integral is the normalized sum over \(O_L/\pi^j O_L\). For \(j=1\), the nonzero fibers of the residue norm from \(\mathbf F_{q^2}\) to \(\mathbf F_q\) all have size \(q+1\), and the zero fiber has size one. Thus \(q^2g_1=1-(q+1)=-q\), independently of \(u\).

For \(j\ge2\) write \(x=a+\pi^{j-1}b\), with \(a\) representing \(O_L/\pi^{j-1} O_L\) and \(b\) representing the residue field. Modulo \(\pi^j\) the quadratic term in \(b\) vanishes. The linear term is \(\pi^{j-1}\operatorname{Tr}_{L/K}(b\bar a)\). The sum over \(b\) vanishes unless \(a=0\bmod\pi\), by the nondegenerate residue trace pairing and the primitivity of \(\psi(\pi^{-1}u\cdot)\). For these \(a\), write \(a=\pi a'\). Counting the normalizing powers gives \(g_j=q^{-2}g_{j-2}\). This also works in residue characteristic two: it uses the trace pairing in the unramified quadratic residue extension, not division by two in the residue field.

Consequently, for the standard rank-\(k\) Hermitian norm \(Q(x)=\sum x_i\bar x_i\), the absolute normalized integral at a frequency \(\pi^{-j}u\) is exactly \(q^{-jk}\). More generally this holds for a unimodular Hermitian lattice in the nonsplit unramified case: modulo \(\pi\), a nondegenerate Hermitian form has a vector of nonzero norm. Otherwise polarization with all residue scalars and the nondegenerate trace pairing would make the form identically zero. Lift such a vector, split off its unit-norm line by integral Gram–Schmidt, and induct. The resulting diagonal unit coefficients do not affect the calculation. The split analogue is the integral perfect bilinear pairing between the two summands.

Give the integral frequency subgroup additive volume one. Frequencies of exact conductor exponent \(j\ge1\) have measure \(q^j-q^{j-1}\); integral frequencies have measure one. Therefore the exact absolute frequency integral for \(k>1\) is
\[
  J_k(q)
    =1+\sum_{j\ge1}(q^j-q^{j-1})q^{-jk}
    =\frac{1-q^{-k}}{1-q^{-(k-1)}}.
\]
A constant term \(-\beta\) in the phase only multiplies the inner integral by a complex number of modulus one.

## 2. Global normalization

Write \(F=E^+\), \(f=[F:\mathbf Q]\). Use the project hypothesis that \(E/F\) is unramified at every finite place (with split places included). The self-adjoint finite adeles are the finite adeles of \(F\). For self-adjoint \(z\) and a self-adjoint norm value \(Q(x)\), the source character
\[
    \psi_f^E\bigl(zQ(x)/2\bigr)
\]
is \(\psi_f^F(zQ(x))\): the field trace from \(E\) to \(F\) on a self-adjoint element is exactly twice that element. This identity is in characteristic zero and is valid even above two.

The local frequency lattice of conductor zero is the local trace codifferent of \(F\). Equivalently it is the self-adjoint part of the trace codifferent of \(E\), by unramifiedness of \(E/F\) and transitivity of the different. Its mass is one in the source normalization of the self-adjoint Haar measure; one may verify it directly from the defining trace character. In local coordinates rescale this codifferent to \(O_{F_v}\), putting the frequency calculation in §1. The source vector measure has total mass \(\operatorname{vol}(\widehat O_E)^k\) on the standard adelic lattice; dividing by that mass gives the product of the probability Haar measures in §1.

For every finite conjugation-stable set \(T\) of places of \(E\), the absolute integral of the normalized Gauss product with the frequency at \(T\) restricted to conductor zero is consequently
\[
             \prod_{v:\ v\text{ outside }T} J_k(q_v).
\]
Here \(v\) ranges over finite places of \(F\) and “outside \(T\)” excludes the corresponding places below \(T\). To justify the infinite product, exhaust the restricted product of frequency groups by allowing nonintegral conductor coordinates in finitely many places, and use monotone convergence for the absolute value. The local Gaussian factors are one at conductor-zero coordinates. The product is bounded by the unrestricted product, which converges absolutely for \(k>2\), and equals
\[
  \prod_v J_k(q_v)=\frac{\zeta_F(k-1)}{\zeta_F(k)}.
\]

Thus, in the notation of \(\texttt{normDensity_indicator_eq_mul}\) in \(\texttt{SiegelTopBound.lean}\), the off-\(T\) factor has absolute value at most
\[
        \operatorname{vol}(\widehat O_E)^k
                      \frac{\zeta_F(k-1)}{\zeta_F(k)}.       \tag{1}
\]
This bound is uniform in the indicated self-adjoint \(\beta\).

The product decomposition itself is just Fubini: use the section of the frequency coordinates at \(T\), and then the section of the vector coordinates at \(T\); the complementary frequency is in the annihilator of the integral vector coordinates at \(T\), and the phase factors in the complementary places. The vector indicator integral off \(T\) and the remaining Fourier integral at \(T\) are the two factors. Absolute frequency integration in the first factor is justified by (1). For the second factor retain the local norm-fiber disintegration hypothesis of the source; its bound is exactly the integral of the nonnegative test function against the indicated local fiber measure. In particular (1) improves the coefficient in the density comparison without changing the measure or the fiber index at \(T\). It does not construct that local disintegration.

## 3. Admissible parameters

For \(s=k-1\ge2\),
\[
 \log\frac{\zeta_F(s)}{\zeta_F(s+1)}
   \le \sum_v-\log(1-q_v^{-s})
   \le 2f\sum_{n\ge2}n^{-s}
   \le 2f\,2^{-s}\bigl(1+2/(s-1)\bigr).
\]
At most \(f\) places lie above each rational prime and their residue cardinalities are at least that prime. The last inequality follows by comparison with the integral of \(x^{-s}\) from two to infinity. In particular the logarithm is at most \(4f\,2^{-s}\) for \(s\ge3\).

For the project's admissible bounds \(2f\le 2^{2\rho}\) and \(k\ge1000(2\rho+2)\), this is at most \(2^{-\rho-1}\). Since \(\exp(x)\le 1+2x\) on \(0\le x\le 1/2\), and \(2^{-\rho}\le b^{-6}\), the coefficient in (1) is at most
\[
                  (1+b^{-6})\operatorname{vol}(\widehat O_E)^k.
\]
This proves the required **off-\(T\) singular-series supplier**, by a direct exact local calculation, in place of the coarser ideal-zeta estimate. It is applicable at the unramified nonsplit as well as the split places of \(E/F\), even above dyadic primes. It does not give the nonsplit Bessel-phase mass on \(U(r)\), which is a different integral.

## Source correspondence and scope

Pinned source [\(\texttt{SiegelTopBound.lean}\)](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Spanning/MainTerm/SiegelTopBound.lean), especially \(\texttt{normDensity_indicator_eq_mul}\) and \(\texttt{IsFillingData.enorm_normDensity_le_mul_lintegral_normFiberMeasure}\). This replaces the call to \(\texttt{lintegral_gauss_sum_le_idealZeta}\) in the latter proof on these fields; see [\(\texttt{Lib/SiegelWeil/Mass.lean}\)](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/Lib/SiegelWeil/Mass.lean) for the source normalization. The remaining local norm-fiber disintegration, global class-sum comparison, local weighted sieve systems and actual open-link energy estimate are not inferred from (1).
