# Signed open-cell orbit bounds, and the two restricted moments

This chapter completes the other branch of the orbit bound in
[the minor-gauge chapter](lsernau-schur-orbit.md).
Together with [the integral link cut and common flags](lsernau-integral-link-cut.md)
and [the weighted pair count](lsernau-link-lattice-counting.md), it supplies
the remaining inputs of [the restricted-moment theorem](lsernau-single-link-energy-frontier.md)
on the stipulated admissible filling systems.
It does not construct those systems or prove the all-group main second moment.

## 1. A local bound with a cheap averaging tube

Use the normalized real group and Bessel system of
[quantitative returns](lsernau-quantitative-returns.md).
In particular we use its proved Schur-to-section restriction (17),
with the same degree, \(c_G\Delta^{k-1}\) section measure, probability
Haar on \(H=U(k)\), and squared quotient norm \(d/\deg\).
Here \(d\) is the local coordinate dimension, \(n=\rho+1\), and
\(\Delta(Z)=|\det Z|^2-|D_\rho|^2>0\).
The input to that estimate is the actual large-gap Bessel system,
with its prescribed derivative bounds.

Suppose two moved frames have norms at most \(R\ge b\). Take
\[
 L=R^{9n}/\Delta,\qquad L_0=L^{9n},\qquad P=L^{45n^2}.
\]
The entries of \(Z\) are at most \(R^2\) by Cauchy–Schwarz.
Since \(n\le R\), Hadamard gives \(\Delta\le R^{6n}\); hence
\(L\ge R\), \(\Delta\ge L^{-1}\). The entries of \(Z\) are at most
\(L^2\). The determinant identity
\(\Delta=|\det Z|^2(1-|(Z^{-1})_{zz}|^2)\), Hadamard on cofactors,
and \(n\le L\), give
\(\|Z\|,\|Z^{-1}\|,(1-|(Z^{-1})_{zz}|^2)^{-1/2}\le L_0\).
For example \(|\det Z|\le L^{3n}\),
\(|\det Z|^{-1}\le L^{1/2}\), and the last bound is at most
\(L^{3n+1/2}\).

On the ball \(\|Z'-Z\|\le P^{-6}\), determinant multilinearity
(column telescoping) gives, for each of the two minors of size
\(s\le n\),
\[
 |\det Z'_s-\det Z_s|\le s P^{-6}(2n L^2)^{s-1}.
\]
Bounding both determinants by \((2nL^2)^s\) gives
\(|\Delta(Z')-\Delta(Z)|\le P^{-6}L^{20n}\le (2L)^{-1}\).
Here and below the source ranges \(n\ge100001,\ L\ge b\ge8r\)
are more than sufficient; the powers have been rounded upwards.
Thus the ball satisfies the hypotheses of (17) with density lower
bound \(c_G(\Delta/2)^{k-1}\) and parameter \(P\).
The bounds on the inverse and the inverse square root of the defect
on the ball follow by the same Hadamard argument with \(2L^2\)
and \(\Delta/2\). Also \(P\ge b^5\).

Let \(g_Z\) be the explicit section (9) in that chapter.
A useful identity for its dual isotropic columns follows immediately
from the displayed section matrix there. If \(w\) is in the Bessel
unipotent group and \(Z'=F^*Jw g_ZF\), then, for \(a<\rho\),
\[
 e_a^*=g_Z^{-1}w^{-1}F(Z'^*)^{-1}e_a+
       \frac12\sum_{i<\rho}
                 (Z^{-1})_{iz}((Z^*)^{-1})_{za}e_i.                \tag{1}
\]
Indeed the dual-frame part of the formula for \(g_Z\), multiplied
by \(g_Z^{-1}\), gives
\(e_a^*=g_Z^{-1}F(Z^*)^{-1}e_a-F A(Z^*,Z)e_a\).
The last row of this section coefficient at column \(a\) is zero;
the other entries are
\(-\tfrac12(Z^{-1})_{iz}((Z^*)^{-1})_{za}\).
The action of \(w\) on \(F\) cancels against the inverse Gram:
if \(wF=FT\), then \(Z=T^*Z'\) and
\(T(Z^*)^{-1}=(Z'^*)^{-1}\).

If \(z\) is in frameBox \(L\) and the Bessel length of \(g_Zz\)
is at most \(L\), choose \(w\) in the Bessel unipotent group with
\(\|wg_Zz\|\le L\). A compact Levi factor is harmless for this
norm, and the added one in the definition of length allows a
strict approximation to the infimum. The two moved frames at
\(z,wg_Zz\) are bounded by \(L\).
The discriminant of \(Z'\) equals that of \(Z\) by unitriangularity,
and its entries are bounded by \(L^2\). Thus its inverse has norm
at most \(L_0\).
Apply \(z^{-1}\) to (1). Every dual isotropic column is bounded by
\[
 (nL_0+\rho L_0^2/2)L\le L_0^4.
\]
To bound the whole isometry, in an orthonormal signature basis its
negative columns have norm at most \(2L_0^4\), using the vectors
\((e_a-e_a^*)/\sqrt2,z_0\). For a block isometry
\(\begin{pmatrix}A&B\\C&D\end{pmatrix}\) of
\(\operatorname{diag}(1,-1)\), the identities
\(A^*A=1+C^*C,\ DD^*=1+CC^*\) bound its norm by
\(2+4\sqrt n L_0^4\le L_0^5\). This proves the support bound
\[
 \|z\|\le T_0:=L_0^5.                                               \tag{2}
\]
The same bound for \(v^{-1}z\) holds if the length hypothesis is
on \(s g_Z(vh)^{-1}z\), with \(v\in U^0,\ h\in H\), and \(s\)
in the Bessel subgroup: \(v,h\) fix the frame, \(s\) does not
change length, and \(h\) is Euclidean unitary.

Here is an elementary tube construction at these scales.
Write the real frame-fixing unipotent group in coordinates
\((B,C)\), where \(B\) is a \(k\)-by-\(\rho\) complex matrix
and \(C\) is skew Hermitian \(\rho\)-by-\(\rho\).
Its matrix has off-diagonal blocks \(B,-B^*\), and central
block \(C-B^*B/2\) (changing the sign of \(B\) is immaterial).
The product law adds the \(B\)'s and adds to the \(C\)'s the
skew cross term \((B'^*B-B^*B')/2\).
Haar measure is a fixed multiple of ordinary coordinate
Lebesgue measure, by this triangular translation law.
Let \(K=\{z:\|z\|\le T_0\}\) in the real group. Since \(J\)
is a Euclidean involution, \(\|z^{-1}\|=\|z\|\);
the set \(U^0\cap KK^{-1}\) has matrix norms at most \(T_0^2\).
Its \(B\)-coordinates are bounded by \(T_0^2\) and its
\(C\)-coordinates by \(T_0^5\), since \(k\le T_0\).

Choose \(\Omega\subset U^0\) to be the closed box of independent
real coordinates of \(B,C\) of radii \(T_0^{10},T_0^{25}\),
respectively. Right multiplication by \(U^0\cap KK^{-1}\)
enlarges the radii by at most \(T_0^2\) and \(T_0^{15}\)
(the cross term is at most \(2kT_0^{12}\)).
Thus the volume of \(\Omega(U^0\cap KK^{-1})\) is at most
\[
 (1+T_0^{-8})^{2k\rho}(1+T_0^{-10})^{\rho^2}
                   \operatorname{vol}\Omega
 \le 2\operatorname{vol}\Omega.
\]
The last inequality follows from \(2k\rho+\rho^2\le3r^2\le
3T_0^2\) and \(\log(1+t)\le t\).
Set \(\mathcal A=\Omega K\). It is compact, and direct block
norm bounds give \(\|\omega\|\le T_0^{27}\) on \(\Omega\) and
\(\|z\|\le T_0^{28}\le P^{20}\) on \(\mathcal A\), since
\(P=T_0^n\). Also \(\Omega\subset\mathcal A\).
Every fibre of \(\mathcal A\) along \(U^0\) has Haar measure at
most \(2\operatorname{vol}\Omega\). Indeed if the fibre meets
\(\Omega K\), translate the basepoint along \(U^0\) into \(K\).
Then any \(u\) in the fibre belongs to
\(\Omega(U^0\cap KK^{-1})\).
This gives a quantitative tube without any dimension-dependent
loss in the ratio of its fibre volume to \(\operatorname{vol}\Omega\).

Unfolding the norm of the Bessel vector first along \(U^0\),
then along \(U/U^0\), now gives
\[
 \int_{\mathcal A}\|W(y)\|^2dy
 \le 2\operatorname{vol}(\Omega)(2P^{40})^{2n^2}d.                 \tag{3}
\]
For the second unfolding, if \(y,u y\in\mathcal A\), the frame
matrix of \(u\) has entries bounded by \(P^{40}\), since
\(\|u\|\le P^{40}\). The strictly upper triangular complex
coordinates parametrize \(U/U^0\) with the prescribed Lebesgue
measure (as in the section-measure calculation); their box
volume is at most \((2P^{40})^{2n^2}\).
Norm invariance along \(U\) and the local normalized squared
quotient norm \(d\) finish (3).
This bound uses the whole unipotent quotient, not a purported
finite Haar volume of \(U^0\).

## 2. A tensorizable pairing inequality

An open-cell element \(g\) with frame Gram \(Z\) satisfies
\(g=s g_Z t_0^{-1}\), with \(s,t_0\) fixing the frame. To prove
this, the joined frames \((F,gF)\) and \((F,g_ZF)\) have the
same nonsingular Gram (its determinant has modulus \(\Delta\),
by a Schur complement of the invertible cross block).
Their isometry extends over the positive orthogonal complement
by choosing orthonormal bases; it fixes \(F\).
After this extension the other factor also fixes \(F\).
Thus for \(x=(v,h)\in\Omega\times H\) take
\(t(x)=t_0(vh)^{-1}\), so \(g t(x)=s g_Z(vh)^{-1}\).
By (2), \(\mathcal A\) captures every point in frameBox \(R\)
where \(g t(x)z\) has length at most \(R\).

Give \(\Omega\times H\) its normalized probability measure \(m\).
For a bounded measurable scalar \(\phi\), use (17) on
\(\beta_i(y)=1_{\mathcal A}(y)\phi(y)\overline{W_i(y)}\).
The Bessel covariance factors for \(s,t(x)\) are unitary and
therefore disappear from the Hilbert–Schmidt norm. Summing
over columns proves
\[
 \int\left\|\int_{\mathcal A}\phi(y)W(g t(x)y)
                       W(t(x)y)^*dy\right\|_{\rm HS}^2 dm(x)
 \le\int|\phi|^2 d\lambda ,
\]
where the measure \(\lambda\) has density
\[
 \frac{P^{214n^2}d}{\deg\,c_G(\Delta/2)^{k-1}\operatorname{vol}\Omega}
                       1_{\mathcal A}(y)\|W(y)\|^2.
\]
The section-measure lower bound from §1 accounts for the factor
\(c_G(\Delta/2)^{k-1}\).
By (3),
\[
 \lambda(\mathcal A)\le
 \frac{P^{300n^2}d^2}{\deg\,c_G(\Delta/2)^{k-1}}
 \le
 \frac{L^{10^5 n^4}d^2}{\deg\,c_G(\Delta/2)^{k-1}}.                 \tag{4}
\]
Indeed \(214+80=294\), the powers of two in (3) fit the extra
\(6n^2\), and \(P=L^{45n^2}\).
This is a contraction between Hilbert spaces, not only a
bound for a single test function.

For a finite product of places, tensor the contractions:
on simple tensor functions the operator is the tensor
product, and the Hilbert tensor-product norm is at most one.
Finite sums of rectangles are dense in the product \(L^2\)
space, so this applies to arbitrary bounded measurable
weights, not necessarily factorizable. Fubini, or approximation
on the compact product supports, identifies its kernel with
the product of the local kernels. The resulting average of
the squared Hilbert–Schmidt norm is at most the product
of the masses (4) for a weight of modulus at most one.
Take a shift with squared norm at most that average
(the average is finite, and if all values were larger
the integral would be larger).
For the actual weight invariant under all frame fixers,
this shift does not change it. The cut kernel is captured
inside the translated compact support by (2), because the
cut is zero when the second Bessel length exceeds \(R\).
The triangle inequality then proves the full cut pairing
bound
\[
 \left\|\int \phi(y) W^\flat(gy)W^\flat(y)^*dy\right\|_{\rm HS}
 \le \sqrt{\prod_v B_v}
        +\int |\phi(y)|\|K_{\rm full}(y)-K_{\rm cut}(y)\|_{\rm HS}dy, \tag{5}
\]
where \(B_v\) is the final bound (4).
The same statement for \(W^\flat(y)W^\flat(g^{-1}y)^*\)
follows using \(g^{-1}\) and adjoint.
The weight must imply membership in frameBox \(R\) on the
support of the cut kernel, as the reduced-point indicator does.
No pointwise smallness of the unsigned kernel is assumed here.

## 3. The global normalization and the orbit budget

Use the notation of the minor-gauge chapter, and set
\(x=\prod_v|\sigma_v\mathfrak d|\), where \(\mathfrak d\ne0\).
The integrality of the rational frame products gives \(x\ge1\)
because \(\mathfrak d\in E^+\) is an algebraic integer.
Write
\[
 s_v=\prod_{a<n}s_{va},\quad
 s_{va}=\kappa_v^{2(\rho-a)}/N,\quad
 \Lambda=\prod_{v,a}s_{va}^{k+2(\rho-a)},\quad
 t=2^f/\sqrt{|D_E|}.
\]
Here \(t\) is the finite-integral-adele volume in the source;
\(V\) remains the unipotent covolume.
The scaled discriminant at the real place is
\(\Delta_v=s_v^2|\sigma_v\mathfrak d|\), by multiplying the
diagonal basis scales in the two minors.

Put \(u=10^5 n^4\) and use the exact source radius \(R=b^{37n}\).
The product of (4), with its larger allowed exponent \(u\), is
\(C_{\rm pair}/x^{u+k-1}\). We have
\[
 b^{-60 n^2}\le s_v\le b^{46n^2},\qquad
 \prod_a s_{va}^{k+2(\rho-a)}\le s_v^k b^{92n^3}.
\]
These follow simply from \(N\le b^{60n}\) and
\(1\le|\kappa_v|\le b^{23}\).
Consequently
\[
 C_{\rm pair}\le
 2^{kf}\tau\,\frac{d_B^2}{\deg_{\rm tot}\,c_G^f\Lambda^2}.         \tag{6}
\]
Indeed the leftover \(b\)-exponent per place is
\(453n^2u+92n^2+184n^3\le10^5 n^9\le k/4\)
under the actual ranges \(n\ge100001,\ k\ge1000(2n)^9\).
This retains the exact \(k\)-power of the frame scales.

For the other constant comparison let
\(X=200fk\operatorname{rd}(E)\).
Admissibility gives \(X^{1000}\le b\), so
\(X^{4kf}\le\tau\). Since \(t\ge X^{-f}\) and
\((k-1)!\le X^k\), and \(k\ge n\), the source Siegel constant
\[
 c_S=(\pi^k/((k-1)! N^k))^f |D_E|^{1/4} t^k
\]
satisfies \(c_S t^n\ge N^{-kf}X^{-3kf}\).
The unipotent order \(M^{f\rho(2k+2\rho+1)}\) is at least
\(M^{2\rho fk}\). With \(a_*\) the scaled Siegel constant
\(|R_{\rm red}|\,\#\mathcal C\,M^{f\rho(2k+2\rho+1)}c_S\),
these estimates yield
\[
 2^{kf}Q M^{2\rho fk}\le \tau a_*t^n.                              \tag{7}
\]
Finally insert the exact defining admissibility inequality
\[
 a_*\le (1+b^{-9})D_{\rm main}\deg_{\rm tot}c_G^f t^{-n}
                                   (V\Lambda/d_B)^2 .
\]
Equations (6)–(7) give
\(C_{\rm pair} Q M^{2\rho fk}\le2\tau^2 V^2D_{\rm main}
\le\tau^4 V^2D_{\rm main}/4\), since \(\tau^2\ge8\).
As \(u+k-1\ge k\) and \(x\ge1\), the first term of (5)
is therefore at most \(V\sigma(x)/2\), where
\[
 \sigma(x)=\tau^2\sqrt{D_{\rm main}/(Q(M^{2\rho f}x)^k)} .
\]
For a near representative \(x\le b^{270n^2 f}\) by the
frame-minor bound, \(M\le b^{23}\), and \(D_{\rm main}\ge Q\).
Thus
\(\sigma(x)\ge b^{-k^3f}\), since
\(46\rho k+270n^2k\le2k^3\).
The absolute return truncation bound of the earlier chapter
is \(V b^{-k^3 f}/2\) per fixed source class and reduction
(summed over target classes). It pays the other half of the
orbit allowance.

## 4. Unfolding the signed blocks

On the open cell the action of \(U_c^0\times U_{c'}\) on
rational terms is free. If \(p\gamma=\gamma w\) with \(p\)
fixing \(F\) and \(w\in U_{c'}\), then \(w\) fixes
\(\gamma^{-1}F\). Its products with the first \(\rho\)
vectors of \(F\) have full row rank, since the full Gram
is invertible. Thus \(w\) fixes \(\rho\) vectors whose
dual-isotropic coordinates are a basis. Reading the
triangular unipotent blocks from bottom to top forces
\(w=1\): first the lower diagonal block is the identity,
then the \(W,A^*\) block, and then the \(A,A^*\) block
vanish. Hence \(p=1\).

Choose one representative in each \(U_c^0\gamma U_{c'}\)
double orbit, preferring a near representative of a smaller
\(U_c^0\gamma U_{c'}^0\) double orbit whenever available.
Use as weight the product of its representative indicator
and the reduced-point indicator on the source variable.
This is a valid partition weight for the full
\(U_c\times U_{c'}\) action on the terms and integration
variable: for each coset of \(U_c/U_c^0\), freeness gives
exactly one pair taking the term to its selected
representative, and the sum of the reduced indicators
over these cosets is one.
Thus it replaces the two original class cutoffs in the
signed sum of amplitudes. To justify also the replacement
in the truncation-error estimate, apply the same
partition identity to the absolute difference kernel,
which is invariant under the rational class shifts.
Insert one partition sum into the other weighted integral,
translate the integration variable, interchange the
nonnegative sums and integrate. This proves equality
of the two weighted absolute sums. For the signed sum,
absolute convergence from the return theorem justifies
the same argument.

If a representative has nonzero cut kernel at a reduced
source point, translate the other point by \(U_{c'}\)
into its reduced box (the cut length is unchanged).
The resulting term is near, and passing to a chosen
smaller double-coset representative preserves its near
property because the two frame-fixing groups preserve
the boxes. This verifies that any selected representative
not near contributes zero. The surviving representatives
are a subset of the smaller near representatives counted
in the pair-count theorem.
Now (5)–(7) and the preceding tail bound show that the
norm of each selected signed integral is at most
\(V\sigma(x)\).

Split any stable block family of positive cell rank into
\(\operatorname{termDiscNorm}\le N^f\mu\) and its complement.
The split is invariant under both rational unipotent actions,
since the leading minors and discriminant are unchanged by
triangular row/column operations of determinant one.
The first part is handled by (10) of the minor-gauge chapter,
the second by the preceding signed argument (where the
cell rank is top and the row indices are one).
The triangle inequality gives exactly the block-sum orbit
bound with the maximum gauge. It holds also for individual
stable link pieces: the unipotent group acts trivially on
the middle projections of vectors perpendicular to \(A\)
(and its conjugate on the other side), so the link is
invariant under both actions.

## 5. Consequences and precise scope

The integral link-cut chapter proves the range and gains in
the single-link argument, including the meet norm in the
equal nonzero-link case and both zero-term cancellations.
The two orbit chapters now prove the block bounds required
in that argument. Its weighted pair-count input was proved
in the lattice-count and frame-fibre chapters. Thus on the
admissible filling systems the two restricted strips satisfy
\[
 \sum_{s\in R_{\rm red}G_i}\|P^*\rho(s)P-r_\psi(s)\|_{\rm HS}^2
       \le 9b^{-40}|R_{\rm red}|d_X,\qquad i=0,1 .
\]
Here \(P\) is the source's normalized Poincare map.
The identity and good-type estimates follow by the proved
finite Bessel convolution argument, with deficit at most
\(5b^{-9}d_X\). These consequences use the exact filling
hypotheses and the earlier proofs, including absolute
convergence and the identity Bessel-subgroup unfolding;
they are not a construction of the whole filling datum.
In particular the full-group nonzero same-link contribution
does not acquire the extra meet-norm suppression of the
two strips. The all-group main second moment and the
arithmetic spanning/complement comparison still need their
own proofs.

## Source correspondence and audit boundary

Pinned source:
[72fead102f663d5c7a407964a13dc0cf9d977207](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src).
- New/Spanning/Bessel/OpenCellBound.lean, 156–287, 355–473, 503–810:
  section support, tube and Hilbert-space bounds.
- New/Spanning/Bessel/OpenCellPairing.lean, 95–213:
  tensor products and comparison with the cut.
- New/Spanning/RemainingTerms/OrbitSize.lean, 116–end:
  exact arithmetic exponents and the gauge allowance.
- New/Spanning/RemainingTerms/Size.lean, 229–709:
  free action, choice of representatives, partition weights.
- New/Spanning/Unfolding/Setup.lean: frameScaleProd,
  siegelConst, pair and mass admissibility conditions.

The proof above replaces the general tube construction by a
single coordinate box and uses the earlier sharper restriction
estimate. No Lean replay or independent external certification
of these ordinary proofs is claimed.
