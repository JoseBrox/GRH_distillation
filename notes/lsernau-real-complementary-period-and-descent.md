# Real complementary period data and the small-side plane descent

This supplies the real period-vector construction of the initial large-triple exchange, and the small-side constant-term supplier needed to descend a proved exchange along a hyperbolic plane. It uses the qualitative full-rank convergence and equal-rank periods from [positive propagation](lsernau-positive-hyperbolic-propagation.md) and [two-line Tate propagation](lsernau-two-line-tate-propagation.md). It does not prove the remaining global self-dual Fourier coefficient detection theorem or a quantitative norm for the resulting vectors.

## 1. Construct the real slices directly on a nondegenerate Grassmannian chart

Use the notation of the pinned RealVectors.lean and LargeTriple.lean. Let \(W_1\) have even rank \(n=2j\), let \(U\) have rank \(b\), and set
\[
 X=H^b\oplus W_1,\qquad V=U\oplus W_1.
\]
Use the specified adapted splitting \(D\) of \(X\) along the \(b\) planes. Work first at the real places, with the sign matrices of these spaces. Let \(x_0=\binom{1_b}{0}:U\to V\) be the standard frame, and \(P_0\) its image. Its Hermitian form is nondegenerate. Let \(v\) be a prescribed ordinary Schwartz vector for \((W_1,U)\), and \(z\) a Schwartz vector for \((W_1,W_1)\) with constant nonzero equal-rank period \(I_\nu(z)\) for the finite square standard data. Such \(z\) is furnished under the weight and adapted-data hypotheses of the propagation chapters.

The nondegenerate subspaces near \(P_0\) with its signature form an open neighborhood in the Grassmannian. There exists a smooth section \(k(P)\in U(V)\) of the orbit map \(k\mapsto kP_0\) near \(P_0\), with \(k(P_0)=1\). This is the ordinary Lie-group local section theorem: the stabilizer is the product \(U(U)\times U(W_1)\), and its quotient is the open set of subspaces with the indicated signature, by Witt extension. Equivalently use the derivative at the identity on the off-diagonal skew-adjoint blocks, which maps onto all tangent graph maps \(P_0\to P_0^\perp\). Apply this at every archimedean place. Choose a smooth nonnegative bump \(\rho\) on this chart, equal to one at \(P_0\), with support compactly contained in the chart. Choose a second smooth nonnegative bump \(\tau\) on the product of the \(b\times b\) matrix spaces, compactly supported in a small neighborhood of the identity inside the invertible matrices, and positive there.

For a real frame \(x\) with \(\operatorname{im}x=P\) in the chart, write uniquely
\[
                         x=k(P)x_0 B.
\]
The coordinate \(B\) depends smoothly on \(x\): use the fixed first-block projection after \(k(P)^{-1}\). If \(x\) has deficient rank or \(P\) is outside the chart, assign zero to the prescribed slice below. Let \(\mu_\sigma>0\) be the fixed integral weights, and denote by \(\omega_{j-\mu}\) the real Weil action twisted by the target determinant of weight \(j-\mu_\sigma\), in the source convention.

Define two slice functions, in the adapted mixed models of the corresponding Hom spaces, by
\[
 \begin{split}
 \Lambda[B]&=\kappa\,\tau(B)
         \prod_\sigma|\det B_\sigma|^{2(j+\mu_\sigma)}\,v,\\
 \Phi[x]&=\kappa\,\rho(P)\tau(B)
         \prod_\sigma\overline{\det B_\sigma}^{\,2\mu_\sigma}
               \omega_{j-\mu}(1,k(P))(v\boxtimes z).
 \end{split}                                                \tag{1}
\]
The scalar \(\kappa\ne0\) will be chosen below. For \(b=0\) the matrix space and the chart are points and the products are empty.

Both slice functions are smooth Schwartz functions in the mixed real model. In fact their support in the new slice coordinates is compact: \(P,B\) range over compact sets and \(\det B\) is bounded away from zero there. This also ensures smooth extension by zero across the deficient-rank locus; no global smooth inverse of a Gram matrix is needed. The real Weil action is smooth on Schwartz vectors, with derivatives given by polynomial differential operators. On the compact \(k(P)\)-set each required seminorm and its finitely many derivatives is bounded. Inverse partial Fourier transformation therefore produces the two required ordinary Schwartz vectors, still denoted \(\Lambda,\Phi\). Their construction depends only on the real spaces, \(v,z,\mu\), not on the finite tame character.

The opposite zero term of \(\Lambda\) is a fixed nonzero normalization times the integral of its mixed slices, by Fourier evaluation at zero in the opposite polarization. Its normalization is fixed by the same adapted vacuum, independently of \(\nu\). The integral of the nonnegative scalar
\(\tau(B)\prod_\sigma|\det B_\sigma|^{2(j+\mu_\sigma)}\)
is strictly positive and finite. Choose \(\kappa\) to make the opposite zero term exactly \(v\). This proves the prescribed lower-slice property without a special global Fock inverse. The support of \(\Phi\) also gives the required signature exclusion: every nonzero slice is on a frame whose Gram matrix is isometric to that of \(U\).

## 2. Exact period factor

For \(h\in U(V)(F_\infty)\), let \(P=h^{-1}P_0\). If \(\rho(P)=0\), the moved upper slice in the period identity is zero for every \(B\). Otherwise \(h k(P)\) stabilizes \(P_0\) and its orthogonal complement. Its inverse is a block-diagonal point \(p=(p_U,p_1)\in U(U)(F_\infty)\times U(W_1)(F_\infty)\). Thus
\[
                 phk(P)=1,\qquad (ph)^{-1}x_0 B=k(P)x_0 B .
\]
This choice of \(p\) depends on \(h\) but not on \(B\) or any finite data. Substituting (1) and using the representation law gives
\[
 \omega_{j-\mu}(1,ph)\Phi[(ph)^{-1}x_0 B]
 =\rho(P)\kappa\tau(B)
       \prod_\sigma\overline{\det B_\sigma}^{\,2\mu_\sigma}
                      (v\boxtimes z).                       \tag{2}
\]
When \(\rho(P)=0\) choose any \(p\) in the block group; the same statement with zero right side holds because that block group preserves \(P_0\).

For every invertible \(B\), including those outside the bump support, comparison with \(\Lambda[B]\) gives the scalar
\[
 \rho(P)\prod_\sigma
     \frac{\overline{\det B_\sigma}^{\,2\mu_\sigma}}
          {|\det B_\sigma|^{2(j+\mu_\sigma)}}
 =\frac{\rho(P)}
        {\widetilde\nu(d_\infty)|d_\infty|_E^j},
 \quad d_\infty=(\det B_\sigma)_\sigma.                    \tag{3}
\]
Indeed the angular character of \(\widetilde\nu\) is
\((d/|d|)^{2\mu_\sigma}\), and the idele norm on complex components is \(\prod |d|^2\). There is no division by a bump that might vanish: (3) compares the determinant factors only.

The exact orthogonal product law of [Weil transport](lsernau-nonstandard-weil-transport.md) now factors the theta functional on the product datum. In the first block it is the arbitrary lower functional with its test datum and Heisenberg translation; the second block is the equal-rank theta kernel of \(z\), with no such translation. Integrating over the second unitary quotient gives \(I_\nu(z)\), independent of the lower group point by the equal-rank constancy theorem. Its integrability follows from the full-rank finite square support. The first factor is independent of this integration variable. Hence (2)--(3) give exactly the source IsPeriodIdentity (LargeTriple.lean, 774--792), with the weight \(h\mapsto\rho(h^{-1}P_0)\), and with the source \(\sqrt{|d_\infty|}^{\,n}=|d_\infty|^j\) in the denominator. The weight is nonnegative and nonzero near the identity.

This proves the real construction with the full quantifier order: one upper and one lower vector chosen before the character, a block move chosen before the varying \(B\), and the identity for every lower test, character on the other determinant, and lower adelic group point. It gives the period and signature hypotheses in RealVectors.lean, 668--end, by a local section on the Grassmannian instead of constructing a smooth inverse at every frame.

## 3. Small-side descent along one plane

Let \(W'=W\oplus H\) with adapted splitting \(A\), and keep \(U\) of rank \(b\) fixed. On the small side the finite datum is read at the conjugates of the selected split places \(S\). Its value on the transpose \(Y\) is the inverse tame character of \(\det(Z\,\operatorname{pr}_W Y)\) if the matrix entries are integral and that determinant is a unit. Here \(Z\) is an integral prescribed row matrix for the lower space; the projection is in the adapted frame. Thus in those coordinates the two extra line columns of the Hom matrix occur only in the integral box, not in the determinant.

Take a mixed slice along the source isotropic line. In the selected split model, evaluation at the line coordinate and partial Fourier transform in its dual coordinates simply take the corresponding factors of the integral lattice indicator. The latter is self-dual with the source scalar-idele normalization. At the other finite places this is the same computation on the vacuum. Consequently every slice of the upstairs small-side datum is a scalar multiple of the lower finite standard datum, times its real slice. More precisely, writing the line variable as the fixed source scale idele times \(x\), the scalar is the fixed nonzero vacuum multiplier \(c_A\) if the finite components of \(x\) are integral, and zero otherwise. In particular at \(x=0\) the multiplier is \(c_A\), independent of \(S\) and \(\nu\). This follows directly by factoring the matrix function on its two extra line columns and the middle columns; the adapted finite source projection is the transpose of the middle inclusion at the conjugate places by inverse-transpose unitary coordinates. This is the factorization used in RemovingPlanes.lean, 321--359.

Now take the source radical constant term at the Levi point \((1,g)\). The full-rank support gives absolute convergence on the target quotient, by the mixed-slice support argument. Expand the source mixed theta sum and average the center of the radical: only rational isotropic target vectors remain. For a nonzero such vector \(x\), split off its target hyperbolic line by Witt extension. As in the large-side line computation, the remaining radical average is the target zero term after the source slice. This target zero term is zero. Indeed on the conjugate split half the lower finite datum is supported on surjective maps to \(U\); the translations along the target isotropic line include modulations by a nonzero row pairing against that map on the opposite half. The zero-term functional is invariant under every such modulation, so it only sees the locus where that row pairing vanishes. A surjective map cannot have a nonzero annihilating row. More explicitly take coordinates adapted to the line and perform the partial Fourier transform in the complementary translation coordinates: evaluation at zero in the modulation coordinate restricts the map to the locus where its specified row is zero. The finite support is disjoint from this locus. This is exactly the zero-slice support argument of positive propagation §1, now at the fixed isotropic line. Invertible adelic group moves preserve the full-rank support, so the argument applies to each moved slice. No quantitative return bound is needed. If \(U\) is anisotropic there are no nonzero isotropic vectors, and the conclusion is immediate.

Only the zero vector in the source mixed sum remains. The zero-term Levi covariance at source parameter 1 has no norm factor: the rank increment of two in the determinant twist is canceled by the removed plane's splitting character. The remaining small-side period is therefore
\[
 C_A\bigl(I_{\nu,\mathrm{small}}^{W',U}(y)\bigr)(1,g)
     = c_A I_{\nu,\mathrm{small}}^{W,U}
                         (\operatorname{realSlice}_A(y,0))(g),
 \qquad c_A\ne0,                                          \tag{4}
\]
with precisely the lower standard row \(Z\). This is an equality at every lower source point. The constant term uses the probability radical mean; the fixed vacuum scalar is not put into a varying character normalization. Convergence of the mixed sums and the compact radical integration is as in the two-line Tate chapter; the target integral has the same full-row support before and after the slice.

## 4. Descent of a supplied global identity, including negative exponents

Suppose an upstairs standard exchange has already been proved for \(W',V'=V\oplus H,U\), with an upstairs coefficient whose squared modulus is a fixed positive multiple of \(L_*(e+1,\nu)\), where \(e=\dim V-\dim W/2\). Apply the same source plane constant term to both sides, using the large-side formula from the two-line Tate chapter and (4). The large-side coefficient has squared modulus equal to a fixed positive multiple of \(L_\sharp(j,\nu)^2\), where \(j=e+1\) if \(e\ge0\), and \(j=-e\) if \(e<0\). Here \(L_\sharp(j,\nu)=Q^{j-1/2}|L^S(j,\nu)|\). The small-side coefficient is fixed nonzero. Divide through by the large-side coefficient, which is nonzero for \(j\ge1\). On both branches
\[
                 L_*(e+1,\nu)/L_\sharp(j,\nu)^2=L_*(e,\nu).
\]
For \(e\ge0\) this is the positive recursion, and for \(e<0\) it follows by the definition \(L_*(-d)=L_*(d)^{-1}\). Thus the descended identity has exactly the required signed L-value factor. Its real vector on the large side is the cone or dual cone of the supplied vector, and remains Schwartz by the earlier estimates; that on the small side is its zero slice. All adapted finite tests stay in the standard family. Iteration removes the indicated number of planes, with fixed measure/vacuum factors and no separate nonvanishing obligation for the descent coefficients.

The [Grassmannian coinvariant theorem](lsernau-grassmannian-matched-sections.md) then extends a descended standard equality to arbitrary matched data, even at higher congruence depth. The actual missing global supplier for this route is the large-triple equality at the standard frame from the self-dual Fourier coefficients and the associated global orbit/integral computation. Neither the real slice construction nor this descent proves that initial equality. Nor do qualitative existence and the exact scalar recursion imply the integral terminal mixed square or its required signed norm budget.

Source: pinned New/Determinant/Exchange/RealVectors.lean 54--180, 407--end; LargeTriple.lean 774--792; RemovingPlanes.lean 321--472, 508--end; TheoremForPartners.lean 284--321. No fresh formal replay or independent external audit is claimed.
