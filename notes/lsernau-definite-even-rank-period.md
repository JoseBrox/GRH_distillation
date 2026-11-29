# Definite equal-rank periods in every even rank

This is an independent generalization of the [rank-two period calculation](lsernau-rank-two-period-norm.md). It uses the classical spherical doubling integral and anisotropic Siegel--Weil, not the regularized inner-product formula in a range where its cuspidal hypotheses might fail. It computes a **definite** base period. It does not assert the noncompact equal-rank period theorem of the source.

## 1. Statement

Let \(E/F\) be the common CM extension, unramified at every finite place, and let \(J=I_N\) be the positive definite standard Hermitian space of even rank \(N=2e\ge2\). Put \(G=U(J)\). Use the source splitting character \(\upsilon\), so that \(\upsilon|_{\mathbb A_F^\times}=\eta_{E/F}\), \(\upsilon^c=\upsilon^{-1}\), and \(\upsilon\) is unramified on finite units.

Let \(\nu\) run over norm-one idele class characters of fixed positive weight \(\mu_\sigma\ge e\). Assume that its actual finite ramification consists of a finite set \(S\) of split pairs, with nontrivial tame character at every pair in \(S\); select one member of each pair. The assumption is on the character, not on the exponent of an auxiliary modulus. Set

\[
 \chi=\nu^{\mathrm{BC}},\qquad \alpha=\nu^{-1}\upsilon_{U(1)}^e,
 \qquad P_\sigma(Z)=\det(Z)^{\mu_\sigma-e},\qquad
 C_S=\prod_{w\in S}q_w.
\]

In the source notation the two pair characters are \(\alpha\), the real Fock vector is \(P=\bigotimes_\sigma P_\sigma\), and the finite datum is \(\operatorname{stdColDatum}(\nu_{\rm loc},1)\) (the inverse determinant character on integral invertible matrices) at the selected places, with the vacuum elsewhere. Let \(I_\nu\) be the integral of the theta kernel over one copy of \([G]\) with the other argument equal to 1. Fix the Haar normalization throughout, as in the rank-two calculation.

Then
\[
 |I_\nu|^2
   = A_{E,\mu,e}\ C_S^{e^2}
       \prod_{t=1}^e |L_{E,f}(t,\chi)|^2,\qquad A_{E,\mu,e}>0,       \tag{1}
\]
where the constant is independent of the finite tame character and its actual ramification set. The \(L_{E,f}\) here omits the archimedean factors; the factors at \(S\) and its conjugates are already 1. With an arbitrary fixed fully ramified initial datum one may instead keep its conductor in the constant and write \(N_Q^{e^2}\) for the variable conductor factor. Formula (1) is the source \(L_*(e)\) normalization at the definite endpoint. It supplies nonzero values, not just proportional periods with an unknown possible zero scalar.

In the notation of New/Determinant/Exchange/TheoremForPartners.lean, the equality concerns the rank \(2e\) positive definite \(J\), \(\gamma=\operatorname{rankTwist}(\mathfrak c.\operatorname{character}^{-1},J)\), and \(\operatorname{stdColDatum}(\mathfrak c.\operatorname{semilocalChar},1)\). In particular \(\nu\) here is the inverse of the negative-weight \(\nu\tau\) used in the rank-two note. No change of the source Fock splitting is made.

## 2. Constancy in arbitrary rank

The check of compact invariance is independent of rank. The space character is
\(\alpha^{\mathrm{BC}}\upsilon^{-N}=\chi^{-1}\).
In split coordinates the source action on a matrix is multiplication by
\(\chi_v(\det g)|\det g|_v^{N/2}\), followed by right matrix multiplication; the finite determinant datum cancels its unit character. At infinity the character exponent \(-(\mu_\sigma-e)\) on the first determinant (with inverse on the other) cancels the determinant of the substitution in \(P_\sigma\), just as for \(N=2\). Thus the integral of the theta kernel over either factor is compact-invariant. The two factors have identical groups and levels.

In the notation of the normalized-transfer chapter, take \(r=n=N,\ t=0\) in its equation (1). Both Frobenius normalization factors are equal because the two characters and ranks are equal. The local identity therefore transfers the first unnormalized Hecke operator at every unramified split place with eigenvalue
\(h_v=(q_v^N-1)/(q_v-1)\) on the lift of the constant function. This identity holds without a nonvanishing hypothesis.

Write \(\Theta\) for the lift integrating the first variable. The quotient \([G]\) is compact by anisotropy, so \(\Theta\) belongs to its \(L^2\) space and the integrations are absolutely convergent. For the right-coset representatives \(g_j\) of the first Hecke double coset, unitarity gives
\[
 \sum_{j=1}^{h_v}\|R(g_j)\Theta-\Theta\|_2^2
 =2h_v\|\Theta\|_2^2-2\operatorname{Re}\langle T_{v,1}\Theta,\Theta\rangle=0 .
\]
Each representative and the local compact fix \(\Theta\). The Cartan generator \(\operatorname{diag}(\varpi,1,\ldots,1)\) is consequently in the stabilizer, and the compact and this generator generate the split local group. Strong approximation for the simply connected absolutely almost simple \(SU(J)\) off infinity and one such split place, followed by weak approximation for \(U(1)\), proves constancy. The determinant argument is exactly §2 of the rank-two chapter: a rational norm-one determinant makes the remaining determinant integral at the finitely many exceptional split places; at inert places norm-one elements are integral; diagonal matrices realize these determinants. The rank of the special unitary group at the omitted split place is now \(N-1>0\). No strong approximation for the whole unitary group is used. The same proof with the variables interchanged gives constancy for the other lift. Fubini, dividing by the same nonzero quotient volume, identifies the two constants; alternatively the transpose symmetry of the rank-two proof applies in every rank.

## 3. Doubling normalization and local factors

At the equal-rank point use Yamana's Theorem 2 with division algebra \(D=E\), degree parameter \(\delta=1\), \(m=n=N\), and isotropic rank \(r=0\) of the integrated space. Its theta integral is absolutely convergent and the Eisenstein series is holomorphic at \(s=0\), with value twice that integral in the theorem's Haar normalization. Every rational maximal isotropic subspace in \(J\oplus(-J)\) is the graph of a rational isometry: either projection has zero kernel by anisotropy. Hence the doubled Eisenstein integral against two constant functions unfolds over one orbit. This is the ordinary compact quotient unfolding of §3 of the rank-two chapter, unchanged with \(N\) in place of 2. The diagonal stabilizer contributes the quotient volume, which cancels the quotient volume in the squared norm of the constant lift. Use the tensor-to-doubling identification normalized at the origin by the Hilbert pairing, including the inverse determinant correction in the unfolding.

Consequently
\[
 |I_\nu|^2=c_{\rm SW}
   \left.\prod_v Z_v(s)\right|_{s=0},\quad
 Z_v(s)=\int_{G(F_v)} |a(\iota(g,1))|_{E_v}^s
            \langle\omega(g,1)\phi_v,\phi_v\rangle\,dg,             \tag{2}
\]
where \(c_{\rm SW}>0\) depends on the fixed measures but not on \(\nu\). The product is first computed in a right half-plane and continued, not evaluated term by term at 0. The tensor identity used here is the algebraic doubling identification of Gan--Qiu--Takeda §11.3, not their inner-product theorem for arbitrary equal-rank lifts. At each finite place normalize the matrix vacuum to squared norm 1 and the integral compact to Haar mass 1. The doubled section at the identity has value the squared norm of the local test vector.

**Spherical factors.** For the integral self-dual vacuum and the unramified splitting use the standard unramified doubling computation (Gelbart--Piatetski-Shapiro--Rallis, Li; formula (2-4) and Remark 2.4 in Liu, 2011). With an unramified standard section of value 1 and the trivial representation on \(G(F_v)\) it is
\[
 Z_v(s)=
   \frac{\prod_{j=1-e}^{e}L_{E_v}(s+j,\chi_v)}
        {\prod_{i=1}^{2e}L_{F_v}(2s+i,\eta_v^i)}.                  \tag{3}
\]
An inversion of the doubling character convention replaces \(\chi_v\) by its inverse, which has exactly the same factors here: at a split pair the values are mutually inverse and at an inert place the unramified BC character is trivial.

Here is the matching of hypotheses for (3). The doubled lattice is the orthogonal sum of the standard integral lattice with its negative, and the graph isotropic summand is primitive. It has an integral complementary isotropic summand: in \(J\oplus(-J)\) use graph vectors \((x,x)\) and vectors \((t y,-\bar t y)\) with \(t+\bar t=1\) integral. Their mutual Hermitian pairing is the standard pairing, and their change of coordinates has determinant a unit. This avoids division by 2, also at dyadic places. The normalized tensor of the two opposite-source vacuum lines is the self-dual lattice vacuum in these coordinates. To check this in the mixed model, the finite Fourier transform of a self-dual lattice indicator is that indicator with self-dual Haar measure. Equivalently, both vacuum lines are the unique invariant line of the same integral Heisenberg lattice with the prescribed signed translations; normalization of the partial Fourier identification at the origin gives value 1. At split places the source scalar fractional ideal is absorbed into the matrix coordinates on the selected half. At inert places the conductor of the trace additive character is absorbed in the Hermitian pairing: the self-duality identity \(jL_0\bar L_0=\mathfrak D_{E/\mathbf Q}^{-1}\) and unramifiedness of \(E/F\) identify the local pairing with one for an additive character of conductor \(\mathcal O_{F_v}\) and a unimodular Hermitian lattice. A trace-zero unit generator can be chosen even at an inert dyadic place. The source lattice here is \(\mathcal O_{E_v}\) at inert places, since the nonunit scalar factors of \(L_0\) are supported at split pairs (see Weil normalization §1). Thus the doubled section is the spherical standard section: the integral Levi and unipotent operators fix the lattice vacuum, and Fourier interchange preserves it in the unramified splitting. Equivalently one can compute its restriction to \(\iota(G,1)\) from lattice intersections. If a nonunit conductor is retained in the additive-character notation, it must be paired with the reciprocal change in the form/lattice; applying the unramified formula to an unadjusted nonspherical datum would be invalid.

The unramified Satake factor in (3) is that of the trivial representation. At split places its normalized GL_N parameters are \(q_v^{(N+1-2i)/2}\), \(1\le i\le N\), on the two conjugate components. At inert places the Hermitian lattice is hyperbolic, by successive primitive isotropic vectors (surjectivity of the unit norm) and trace-one partners. The relative roots of the unramified \(U(2e)\) have multiplicities 2 on \(\epsilon_i\pm\epsilon_j\) and 1 on \(2\epsilon_i\). Thus the normalized inducing character of the trivial representation on the \(i\)-th torus coordinate of valuation \(a_i\) is \(q_v^{(2e-2i+1)a_i}\), up to reversing all roots. The corresponding unramified base-change parameter on Frobenius over \(E_v\) has eigenvalues \(q_v^{N+1-2i}\), \(1\le i\le N\): in the diagonal dual torus the conjugation acts by inversion and reversal, and squaring the Frobenius parameter gives the positive and negative exponents. Since \(q_{E_v}=q_v^2\), these are the same normalized parameters with \(q_{E_v}\) in place of \(q_v\). The argument \(s+1/2\) in the spherical doubling formula yields precisely the numerator in (3). Because \(N\) is even and \(\chi|_{\mathbb A_F^\times}=1\), its denominator is the product shown. Thus only the **unramified** base-change identification of the doubling L-factor is needed, not any assertion about ramified representations.

**Ramified split factors.** On the square matrix box the test vector is
\(\psi(\det X)1_{\mathrm{GL}_N(\mathcal O_v)}(X)\), where the unit character is chosen to cancel the Weil multiplier. Two supported matrices \(X,Xg\) force \(g\in K_v\). On \(K_v\) the coefficient equals the squared norm
\[
 B_N(q_v)=\prod_{i=1}^N(1-q_v^{-i})
\]
by counting independent successive columns over the residue field. The doubling height is 1 there. Hence the local integral at every \(s\) is exactly \(B_N(q_v)\). This is the inverse of the denominator in (3) at zero, with both ramified \(E\)-factors 1. At a declared but imprimitive place this computation of the coefficient still holds, but its comparison to the full Euler product now has extra numerator-removal factors, which must not be discarded.

**Archimedean factors.** The two definite groups are compact and the fixed Fock vector is invariant and nonzero. Its local squared norm is positive and depends only on the weight, the rank and the fixed normalization. The doubling height is 1 for the compact embedding. Write \(A_\infty>0\) for the product of these norms. There is no variable tame-character contribution to it.

Substituting (3) and the other factors into (2), initially in the absolutely convergent half-plane, gives
\[
 |I_\nu|^2=c_{\rm SW} A_\infty
 \left.\frac{\prod_{j=1-e}^e L_{E,f}(s+j,\chi)}
                  {\prod_{i=1}^{2e} L_{F,f}(2s+i,\eta^i)}
       \prod_{v\in S} B_N(q_v)\prod_{i=1}^{2e}
                                  L_{F_v}(2s+i,\eta_v^i)
 \right|_{s=0}.                                                  \tag{4}
\]
At \(s=0\) every finite correction in the last product is 1. The global denominator is finite positive there: its \(i=1\) factor is the ratio of the two positive Dedekind zeta residues, and the remaining factors converge absolutely in \(\Re(s)>1\). Compact-quotient integration of the continued Eisenstein series commutes with evaluation at its holomorphic point (locally uniform continuation on the compact quotient). The formula does not require the raw infinite product of local integrals at zero to converge.

## 4. Functional equation and exact conductor exponent

The finite conductor of \(\chi=\nu^{\rm BC}\) is the product of both places in each split pair of \(S\), each with exponent one. Hence \(\mathcal A_\chi=|D_E|C_S^2\). The infinity shifts in its unitary completion are \(\mu_\sigma\). Pair \(1-t\) and \(t\) for \(1\le t\le e\) in the functional equation. All gamma arguments are strictly positive since \(\mu_\sigma\ge e\), and
\[
 |L_{E,f}(1-t,\chi)L_{E,f}(t,\chi)|
  =\mathcal A_\chi^{\,t-1/2}
    \prod_\sigma \frac{\Gamma_{\mathbb C}(\mu_\sigma+t)}
                         {\Gamma_{\mathbb C}(\mu_\sigma+1-t)}
       |L_{E,f}(t,\chi)|^2 .                                     \tag{5}
\]
The right-side L-values are nonzero: absolute Euler products for \(t>1\), and the standard nonvanishing at 1 for the nontrivial angular-type Hecke character, proved directly in the rank-two note by the nonnegative trigonometric Euler sum involving \(\zeta_E^3,L(\chi)^4,L(\chi^2)\). Their paired left-side values are also nonzero by the functional equation. Summing \(t-\tfrac12\) gives \(e^2/2\), so the total variable conductor factor is exactly \(C_S^{e^2}\). Taking absolute values in (4) proves (1), with the fixed positive factor
\[
 A_{E,\mu,e}=
 c_{\rm SW} A_\infty
 \frac{|D_E|^{e^2/2}}{\prod_{i=1}^{2e}L_{F,f}(i,\eta^i)}
 \prod_{\sigma,t}
    \frac{\Gamma_{\mathbb C}(\mu_\sigma+t)}
         {\Gamma_{\mathbb C}(\mu_\sigma+1-t)}.
\]

## 5. What this replaces and what remains

The original source constructs a nonzero equal-rank ratio for the first noncompact floor \(H\oplus J\) by two exchanges through definite \(J\) and the zero space (TheoremForPartners.lean, 598--741). Formula (1) independently evaluates the definite period which occurs in that argument, in all even ranks, with an explicit fixed positive Fock test vector. It also gives the analogue of the rank-two endpoint whenever only a definite period is needed. Passing from this definite value to \(H\oplus J\) is **not automatic**: one still needs the actual cone-integral matching, convergence and nonzero scalar of the hyperbolic-plane constant-term formula, or a different independent noncompact equal-rank argument. In the source the step adding planes is stated at lines 745--790. These analytic results are not assumed as proved here. Nor does (1) construct the first-factor common test data or the mixed terminal square law. In particular it cannot by itself close the common-chain see-saw or justify a global determinant estimate.

## References and verification

* Pinned source: [TheoremForPartners.lean, 598--861](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src/New/Determinant/Exchange/TheoremForPartners.lean#L598-L861), especially the definitions and convention stated in its equal-rank argument. Its text was inspected.
* S. Yamana, [The Siegel--Weil formula for unitary groups](https://msp.org/pjm/2013/264-1/pjm-v264-n1-p11-p.pdf), Pacific J. Math. 264 (2013), Theorem 2, p.237 and the preceding convergence criterion. Here only the anisotropic case is used.
* Y. Liu, [Arithmetic theta lifting and L-derivatives for unitary groups, I](https://msp.org/ant/2011/5-7/ant-v5-n7-p01-p.pdf), Algebra Number Theory 5 (2011), pp.863--864, §2C, formula (2-4) and Remark 2.4 for the local unramified calculation and unramified base-change identification. The section describes the local calculation for an unramified representation and unramified extension, not restricted to globally cuspidal representations. Do not apply the global conjectural or cuspidal formulas of that article to the constant lift here.
* The remaining standard inputs and fixed phase conventions are those of the rank-two period chapter, the normalized transfer chapter, and the Weil normalization and transport chapters.

The primary PDF text for Yamana and Liu was inspected; screenshot retrieval failed with cache misses. No independent audit of the arbitrary-rank spherical lattice identification, new Lean replay, or proof of the noncompact propagation is claimed.