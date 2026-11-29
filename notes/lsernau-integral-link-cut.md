# The integral link cut and the common-flag argument

This chapter completes the integral cut (15) in [the link-gain chapter](lsernau-link-gain-index.md) and the reduction to the remaining cell family in [the single-link moment argument](lsernau-single-link-energy-frontier.md). It uses the actual Hermitian frames, class lattices, characters and squarefree split level of the filling construction. It does not prove a global theta or Galois estimate.

## 1. A single flag-climbing argument

Write \(F=(e_0,\ldots,e_{\rho-1},z)\), \(F'=\gamma F\), \(A=\langle e_a\rangle\), \(A^+=A+Ez\), and \(h(z,z)=-N\). The convention is that \(h\) is conjugate-linear in its first argument. The rational unipotent character in the filling is the self-dual finite additive character of the sum of the adjacent upper-triangular entries of its action on \(F\), divided by the specified level and different scalar. In residue coordinates the character uses the same sum and the perfect additive pairing modulo \(M\). These are the definitions in the pinned source, not a hypothesis of genericity for some different character.

Suppose two flags have a common vector \(w=Fx=F'y\) supported in indices at most \(a<\rho\), with coefficients \(\mu,\mu'\) at \(a\). Let \(m\) be any linear form killing both initial subframes through \(a\). Write \(m=h(v,\cdot)\) by nondegeneracy. For \(r\in E\) take the Eichler map along \(rw\) with parameter \(v\):
\[
 u=1+rw v^*J-v(rw)^*J-\tau h(v,v)rw(rw)^*J,\qquad
 \tau+\bar\tau=1.
\]
It is unitary by multiplication, since \(w\) is isotropic and \(h(v,w)=0\). A trace-one integral \(\tau\) is available from the third roots of unity. This is the same rational transformation in the two coordinate frames, so \(u\gamma=\gamma u'\), with \(u'=\gamma^{-1}u\gamma\). Both belong to the unipotent Bessel radical: on either frame the action is unitriangular and on the positive quotient of \(A^\perp\) it is the identity. More explicitly, on the frame the two last terms in the formula vanish; the remaining change is \(rw\,m(F)\). Its adjacent-entry sum is exactly \(r\mu m(f_{a+1})\); in the other frame it is \(r\mu'm(f'_{a+1})\).

If the two characters agree, testing all \(r\in E\) forces
\[
 \mu m(f_{a+1})=\mu'm(f'_{a+1}).
\]
Indeed multiplication by the nonzero normalizing scalar is harmless and \(E\) is dense in its finite adeles; the self-dual additive character separates all elements when tested against their multiples. Annihilator duality puts \(\mu f_{a+1}-\mu' f'_{a+1}\) in the sum of the two initial subframes through \(a\). Thus the same pair of coefficients occurs at \(a+1\). Iteration proves the climbing statement. At the final index the two expressions of the common vector have norms \(-N|\mu|^2\) and \(-N|\mu'|^2\). Hence for any nonzero leading pair the two coefficients are both nonzero and \(\mu/\mu'\) has norm one.

At a split residue factor, do the rank-one construction **in the
finite general linear group**, rather than assuming arbitrary integral
lifts of common vectors and annihilating rows remain isotropic and
orthogonal. Let \(w\) lie in both initial frame spans through \(a<\rho\),
with respective leading coefficients \(\mu,\mu'\), and let \(m\) kill
both initial spans. For each scalar \(r\) in the residue field set
\(u=1+rw m\). Since \(m(w)=0\), its inverse is \(1-rw m\).
In either frame the image of its nonidentity part is in the isotropic
prefix and it kills that prefix; it is therefore strictly upper block
unipotent in both balanced block flags. At the conjugate split factor
use the prescribed inverse-transpose action. On the chosen orientation
the only possibly nonzero simple-chain entry of \(rw m\) is the edge
\(a\to a+1\), with coefficient \(r\mu m(f_{a+1})\); this assertion
includes the edge entering the central block. The entries on the
other half-chain are zero because the output is in the initial prefix.
In the second frame the coefficient is \(r\mu' m(f'_{a+1})\).
The finite balanced block-unipotent group is the reduction of the
integral unipotent group: lift the upper block elementary matrices in
the split factor and take the determined conjugate component.
Thus agreement of the reduced characters, whose simple-chain weights
are nonzero by the source self-duality normalization, gives
\(\mu m(f_{a+1})=\mu'm(f'_{a+1})\) by testing every \(r\).
Equivalently one can scale both frame flags by the fixed diagonal
normalization of the simple-chain coefficients before climbing.
Other split factors may be taken to be the identity. Repeat this
argument after exchanging the two orientations for a conjugate place.
Annihilator duality gives the same climbing relation as above. This
argument uses neither division by two nor positivity in a residue
field; at the top it yields a pair not both zero, not necessarily
a pair of units.

In particular, at each place where the reduced frame spans meet and the reduction agrees, the two last frame products of any integral lift orthogonal to \(A,\gamma A\) satisfy a nontrivial linear relation modulo that place. For two integral lifts the determinant of their last-product matrix is therefore divisible by that prime. Taking the product over all meeting places gives a determinant index at least the meet norm. One can use \(h(t,f_a)\), rather than \(h(f_a,t)\), to read this relation at the same prime; conjugation does not change the total determinant index.

## 2. Cell classification and disappearance of the other terms

Let \(Z=F^*J F'\), with leading minors \(D_j\), and set
\[
 \mathfrak d=D_n\bar D_n-N^2D_\rho\bar D_\rho,\qquad n=\rho+1.
\]
The graph calculation of the link-gain chapter works for every rational \(\gamma\): the image of \((A+\gamma A)^\perp\) modulo \(I=A\cap\gamma A\), after swapping the two \(z\)-coordinates, is a unitary graph in \(P=W+Ez^+\). If \(D_n=0\), some nonzero vector of \(\gamma A^+\) lies in \((A^+)^\perp=A+W\). Its norm is nonpositive from the first description and nonnegative from the second. It must lie in \(I\); this also forces \(D_\rho=0\). If \(D_n\ne0\), the common isotropic subspace is zero. In the graph take first positive coordinate \(z^+\); its lift lies in \(A+Ez\) and its second (original) \(z\)-coordinate is 1. Writing the lift as \(Fx\) gives \(Z^*x=-N e_{n-1}\). Thus the last-to-last coefficient of the graph isometry has squared modulus \(N^2|D_\rho/D_n|^2\) at each embedding. Unitarity proves \(\mathfrak d\ge0\), and equality is equivalent to preservation of the \(z^+\)-line. In that case the lift is also in \(\gamma A^+\). Conversely a common vector with nonzero \(z\)-coordinates implies preservation of the line, by the graph identity. This proves that the term discriminant vanishes exactly when the two full frames meet; the nonzero case is the top cell.

For a zero-discriminant agreeing rational term choose the smallest top index \(j\) of any nonzero common vector. Section 1 produces norm-one pairs \((\zeta,1)\) with one fixed \(\zeta\) at all indices at least \(j\). There are no earlier common leading pairs; in every common relation the two top indices agree by Section 1. The triangular common relations at \(j,\ldots,\rho-1\) therefore give a basis of \(I\): subtract them successively from any common isotropic vector, and use minimality for the remainder. Thus \(\dim I=\rho-j\), and each of \(A,\gamma A\) is the sum of its first \(j\) columns and \(I\).

The minor \(D_j\) is nonzero. Otherwise a nonzero vector \(t\) of the initial \(j\) columns of \(\gamma F\) would pair to zero with the first \(j\) columns of \(F\). Pairing it with the triangular common relations through the last index forces all the remaining products to vanish (each shared relation lies in \(\gamma F\), which is orthogonal to \(t\)). Then \(t\in A+W\), and its zero norm puts it in \(A\). Its common leading pair would have index below \(j\), a contradiction. This proves the exact cell-rank classification, including \(j=0\) with empty determinant 1.

When \(A=\gamma A\), this gives \(j=0\); the triangular common relations say that \(\gamma\) acts on \(F\) by an upper triangular matrix with constant norm-one diagonal \(\zeta\). Therefore \(\zeta^{-1}\gamma\) belongs to the Bessel subgroup (its Levi on \(W\) is unrestricted). In the actual integral block the frame vector \(e_0\) is unchanged by the class representatives; integrality of \(\gamma e_0=\zeta e_0\) implies \(\zeta\in\mathcal O_E\). If the reduction agrees with a Bessel element at all \(f\) chosen places above either level prime \(p\), then \(\zeta\equiv1\) there. For \(\zeta\ne1\),
\[
 p^f\le |N_{E/\mathbf Q}(\zeta-1)|\le 2^{2f},
\]
contradicting \(p>4\). More generally use exactly the scalar-coset avoidance condition in SquareExpansion.lean.

For clarity, the cancellation of nonagreeing rational terms does not require the twisting element to normalize the discrete stabilizer. On each unfolded double orbit the integral is over \(\Gamma\backslash G_\infty\), where \(\Gamma=H(E)\cap K_f\), \(H=U\cap\gamma U\gamma^{-1}\) is the rational unipotent intersection and \(K_f\) is the intersection of the two integral class levels in \(H(\mathbb A_f)\). The kernel transforms under \(H(E)\) by the quotient of the two characters. The product formula for the additive character extends this to the continuous inverse archimedean character on \(H_\infty\); alternatively rational points are dense in \(H_\infty\) using exponential coordinates. This character is trivial on \(\Gamma\) by the level condition. If the characters disagree it is nontrivial. The fiber \(\Gamma\backslash H_\infty\) has finite volume: unipotent rational groups have a central filtration with additive quotients, and arithmetic lattices in those quotients have compact fundamental parallelepipeds; induction gives compact quotient (the compact-open level can be replaced by a commensurable coordinate-integral level). Right translation on this unimodular quotient shows its character integral vanishes. Disintegrate over \(H_\infty\backslash G_\infty\); absolute convergence is the one proved in the [return chapter](lsernau-quantitative-returns.md). Thus each nonagreeing rational double-orbit integral is zero, for both full and cut kernels, since the cut is Bessel-invariant. This is also the elementary double-quotient unfolding: insert the class partitions of unity and sum over orbit representatives, using absolute convergence.

At finite level the block kernel is equivariant under the two reduced unipotent groups. If \(us=su'\) but their characters differ, the two equivariances multiply that block by a scalar different from 1, so it vanishes. This applies to every stable term family. The discriminant, the condition \(A=\gamma A\), and rational compatibility are invariant under the two unipotent actions (triangular determinant-one changes of frame and conjugation of the character). Consequently on either restricted strip all terms off the Bessel subgroup reduce exactly to
\[
 \{\mathfrak d\ne0\}\ \cup\
 \{\mathfrak d=0,\ \text{characters agree},\ A\ne\gamma A\}.
\]
Every such term has a cell rank \(j\ge1\). This proves the zero-term reduction, not merely a bound on the number of zero terms.

## 3. Bordered determinant identity over the actual class lattice

Work at all finite places together; \(\widehat{\mathcal O}_E\) denotes their integral product, and \(n(T)\) is the generalized absolute index of the determinant of a matrix \(T\) over finite adeles. It agrees with the absolute field norm for a nonzero rational determinant, and is multiplicative and invariant under conjugation. For a positive Hermitian lattice \(L\) write \(d(L)^2=n(\operatorname{Gram} L)\) in a finite adelic basis. The conventions agree with the preceding lattice chapters. All sublattices and quotients below are taken locally and then assembled, so no freeness over the global ring of integers is needed.

Let \(\Lambda\) be the source self-dual class lattice and \(I=A\cap\gamma A\). Reduce by \(I\):
\[
 \Lambda_0=(\Lambda\cap I^\perp)/(\Lambda\cap I).
\]
This is unimodular. Indeed \(\Lambda\cap I\) is primitive; perfect pairing identifies the map to its dual as surjective. A basis of this isotropic lattice, lifts of its dual basis and a basis of the intervening quotient form a basis of \(\Lambda\). Expansion along the isotropic rows and columns shows that the determinant of the quotient Gram matrix is a unit. This argument is valid over conjugate pairs of local rings and needs no half-integral adjustment.

Put \(a=\min(j,\rho)\), and let \(Q\) be the list of the first \(a\) isotropic vectors in each frame, in \(I^\perp/I\). They are independent and span \((A+\gamma A)/I\): in a lower cell this follows from the triangular tail relations and nonzero leading minor, and in the top cell from \(I=0\). Put \(p=(z,\gamma z)\) in this quotient. The space \(K=Q^\perp\) maps isomorphically to the link. Let \(L^1\) be the image of \(\Lambda_0\cap K\) in the link. Its metric on a lift \(t\) is
\[
 h_+(t,t')=h(t,t')+N^{-1}
      \sum_{u=z,\gamma z}h(t,u)h(u,t').
\]
This equals the positive graph metric, since the correction replaces the negative source \(z\)-norm by the positive target \(z\)-norm.

Let \(J_Q\) be the index of the module generated by the \(2a\) columns of \(Q\) in its saturation in \(\Lambda_0\). We prove the exact formula
\[
                 J_Q\,d(L^1)=\mu,\qquad
 \mu=\frac{|N_{E/\mathbf Q}D_j|}{N^{2f(j-\rho)_+}}.                 \tag{1}
\]
Choose a basis \(Y\) of \(\Lambda_0\cap K\), extend it by \(T\) to a basis of \(\Lambda_0\), and let \(C=Q^*J_0T\) with \(J_0\) the quotient form. The annihilator of \(Y\) in the dual lattice is freely generated by the dual coordinates of \(T\). The map \(J_0\) identifies the saturation of \(Q\) with this annihilator; hence \(n(C)=J_Q\).

Adjoin two formal orthogonal coordinates of norm \(N\) to the quotient. Write \(H=\operatorname{diag}(J_0,N1_2)\). The augmented lists \(\widetilde Q=(Q,p;0,1_2)\) are ordered by the two frames, with one new coordinate attached to each last vector. Their Gram matrix is
\[
       \begin{pmatrix}0&Z_*\\Z_*^*&0\end{pmatrix},
\]
where \(Z_*\) is the subframe minor matrix on the first \(a\) columns and the last column. Denote its determinant by \(\Delta_*\). The norm of the Gram determinant is \(|N_{E/\mathbf Q}\Delta_*|^2\). The orthogonal complement of these augmented lists has basis
\[
 Y^+=\binom{Y}{-N^{-1}p^*J_0Y}.
\]
Complete it by \((T,0)\) and the two formal coordinates. The change of basis has unit determinant, even if the entries of \(Y^+\) have denominators. In the new basis the pairing of the augmented lists is \((0,D)\), with
\[
 D=\begin{pmatrix} C&0\\p^*J_0T&N1_2\end{pmatrix}.
\]
The full form is nonsingular and the first Gram block is the positive Gram of \(L^1\). The complementary-minor identity for the inverse of this full Gram matrix yields
\[
 n(\operatorname{Gram}\widetilde Q)=
 n(D)^2\,d(L^1)^2/n(H)
   =J_Q^2 N^{4f}d(L^1)^2 .
\]
This is just block Gaussian elimination (or Jacobi's determinant identity); it does not invert the possibly singular Gram matrix of the isotropic list \(Q\).

For lower \(j\), eliminate the tail isotropic coefficients from the shared last relation; the resulting last column has last coefficient 1 and products \(-N\zeta e_{n-1}\). Expansion gives \(\Delta_*=-N\zeta D_j\). For the top cell \(\Delta_*=D_n\). Hence \(|N_{E/\mathbf Q}\Delta_*|=N^{2f}\mu\), proving (1).

The saturation index pays precisely the three required factors:
\[
                I_\gamma I_{\gamma^{-1}}\,t_\gamma\mid J_Q.       \tag{2}
\]
Indeed in the quotient by \(I\), start with the lattice generated by \(Q\), add all source isotropic columns, then all target isotropic columns, then saturate. Pairing with the full target frame maps the first enlargement onto the quotient of all source isotropic-row products by the first \(a\) row products; pairing with the source frame does the same for the second enlargement and the inverse row index. The final index is \(t_\gamma\): quotienting the original saturation by \(\Lambda\cap I\) does not change its index over the sum of the two full integral isotropic lattices, because that sum already contains \(\Lambda\cap I\). Each finite quotient order divides the respective enlargement index, which proves (2). In the top cell both row indices are 1.

Let \(L^+\subset L^1\) consist of link images of integral lifts with source \(A\)-coordinate in \(M(\Lambda\cap A)\). The class coordinates are block diagonal, so a lift orthogonal to \(A\) has an integral \(A\)-coordinate. Two lifts differ by \(\Lambda\cap I\). Consequently the condition is the kernel of the map from \(L^1\) to
\[
 (\Lambda\cap A)/(M(\Lambda\cap A)+\Lambda\cap I).
\]
The latter has order \(M^{2af}\), because \(\Lambda\cap I\) is primitive of corank \(a\). Thus \([L^1:L^+]\le M^{2af}\). Combining (1) and (2) gives
\[
 t_\gamma d(L^+)\le
              M^{2af}\mu/(I_\gamma I_{\gamma^{-1}}).               \tag{3}
\]

## 4. Cut into three positive lattices

Let \(S=\mathcal L_\gamma\cap\mathcal L_{\gamma'}\) and \(S_0\subset S\) be the kernel of the two \(z\)-forms (the products of a lift with \(z,\gamma z\)). Take the orthogonal decompositions of the positive graph metric into \(S_0\), its complement in \(S\), and the complement of \(S\) in the link. Intersect \(L^+\) with \(S\) and \(S_0\), and project to the successive complements. Denote the resulting full lattices by \(L_0,L_u,L_a\), respectively. Choosing triangular local bases in the two exact lattice sequences proves
\[
                    d(L^+)=d(L_0)d(L_u)d(L_a).                    \tag{4}
\]
The lattice \(L_a\) is a complement with integral lifts modulo \(S\). The first \(W\)-projection is isometric on \(S_0\); a level lift there is of the form \(w+Ma\) with \(a\) integral in the isotropic lattice, and is orthogonal to both full frames. Thus the image of \(L_0\) is contained in the term lattice \(C_\gamma\) of the gain chapter and \(d(C_\gamma)\le d(L_0)\).

The forms on \(L_u\) are independent in their rank \(q=\dim(S/S_0)\le2\). Choose \(q\) independent forms among them; their representing vectors in the positive graph are \(z^+\) and \(U_\gamma^{-1}z^+\), up to signs and order. The form matrix on a basis of \(L_u\) is integral: lift its columns to \(L^+\cap S\); the added \(S_0\) parts are killed by the forms. Its determinant index is at least 1, and is at least \(X=\operatorname{meetNorm}(s)\) when the links are equal and top, by Section 1 (then \(q=2\)). Any smaller \(X\ge1\) is also allowed.

For \(q=0,1\) the square root of the norm of the Gram determinant of the chosen representing vectors is at most \(N^f\). For \(q=2\) the cell must be top. Section 2's inverse-minor identity gives, at each complex embedding,
\[
 \det\operatorname{Gram}(z^+,U_\gamma^{-1}z^+)
   =N^2\bigl(1-N^2|D_\rho/D_n|^2\bigr)
   =N^2\,\mathfrak d/|D_n|^2.
\]
Consequently the square root of the absolute norm of this determinant is exactly \(d_* /\mu\), where \(d_*=\prod_\sigma|\sigma\mathfrak d|\). Write \(B=\max(N^f\mu,d_*)\). For every rank \(q\), exterior-power Cauchy–Schwarz on the form matrix at infinity, together with the finite determinant indices, gives \(X\le (B/\mu)d(L_u)\). Explicitly, in a rational basis the absolute value of the determinant of the cross Gram is at most the product of the square roots of the two positive Gram determinants at each embedding; square and multiply over embeddings, then multiply by the index of the finite change of basis. This proves the inequality even for nonfree lattices. It includes the rank-zero convention \(X=1\).

From (3) and (4) we obtain the desired inequality
\[
 \boxed{\quad t_\gamma d(C_\gamma)d(L_a)X
        \le M^{2af}\,B/(I_\gamma I_{\gamma^{-1}})=G_\gamma.\quad}  \tag{5}
\]
The last equality uses the exact gauge definition (17) of the gain chapter: in lower cells \(d_*=0\), and in the top cell the two indices are 1. Repeat the construction for \(\gamma'\). This is (15) with its integral-lift and meet-norm requirements, for all the actual pairs including equal links, and not only a generic nonzero minor case.

The reciprocal-index and difference-form estimates (7),(14) of the gain chapter now give unconditionally on the specified cell family
\[
              \bigl(d(L_{12})X(M/2)^{if}\bigr)^2
                              \le G_\gamma G_{\gamma'}
\]
with \(i\) the link corank (not the cell rank). Its previous gauge and corank arguments give the exact range required by the already proved weighted pair count. No separate lattice-cut or pair-range hypothesis remains. The moment still requires the analytic orbit bound, and the all-group terminal-fixer/open-cell estimate is a separate obligation.

## Source and audit boundary

Pinned ordinary-mathematics reconstruction of the definitions and estimates in [Sernau–Anthropic source](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src):
- New/Spanning/Unfolding/Climbing.lean: character agreement, rational and finite climbing, and meetNorm determinant.
- New/Spanning/Unfolding/TermStructure.lean: rational term classification.
- New/Spanning/Unfolding/SquareExpansion.lean: scalar-coset exclusion and stable-family cancellation.
- New/Spanning/RemainingTerms/BorderedDeterminant.lean, LinkLattice.lean, Cut.lean: exact indices, link metric, level lattice, cut and gain.
- Lib/Adelic/QuotientMeasure/UnfoldingInStages.lean and New/Spanning/Unfolding/AmplitudeSums.lean: the underlying measure and amplitude convention.

The changes are proofs by linear algebra and quotient integration, not a fresh Lean replay. In particular the elementary proof of (1) takes the quotient by the *saturated* isotropic intersection before bordering; omitting this quotient or using a nonsaturated intersection loses the torsion factor. The finite cancellation uses the actual nondegenerate additive character modulo the split level. No unproved noncompact theta identity or growing arithmetic bound is invoked.
