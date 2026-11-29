# Matched local partners by Grassmannian coinvariants

This replaces the local generation and factorization argument used to pass from a standard complementary exchange to arbitrary matched Schwartz--Bruhat functions. It works at arbitrary congruence depth, including imprimitive characters on higher-power moduli. A finite orthogonality statement also gives an integral basis at squarefree modulus. The initial global equality at one standard test is still needed; this is not a proof of the initial large-triple Fourier coefficient identity or the integral terminal mixed square.

## 1. Frame coinvariants

Let \(F\) be a nonarchimedean local field, \(O\) its integers, and \(\eta:F^\times\to\mathbf C^\times\) a smooth character, not necessarily unitary. Let \(X_b\) be the space of full column-rank \(n\times b\) matrices over \(F\), \(0\le b\le n\), and \(\mathcal S_b=C_c^\infty(X_b)\). Its functions extend by zero to Schwartz--Bruhat functions on all matrices, since their support is compact in the full-rank open set. Normalize Haar measure on \(H_b=GL_b(F)\) by \(\operatorname{vol}(GL_b(O))=1\). Define the weighted section
\[
  \mathcal S(\Psi)(Y)=\int_{H_b}\eta(\det h)\Psi(Yh)\,dh,\qquad Y\in X_b .
\]
It converges: \(h\mapsto Yh\) is a closed embedding of \(H_b\) in \(X_b\), and its inverse on the image is given by any fixed left inverse to \(Y\). Its value satisfies
\[
     \mathcal S(\Psi)(Yh)=\eta(\det h)^{-1}\mathcal S(\Psi)(Y).
                                                               \tag{1}
\]
Thus it is a smooth section of a line over \(\operatorname{Gr}_b(F^n)\), the quotient of the frames by the right \(H_b\)-action. For \(b=0\) the frame space is a point and all of the statements below have their obvious interpretation.

The quotient admits a smooth local product chart: after selecting an invertible row minor, write \(Y=\binom{1_b}{Z}h\) with an appropriate fixed row permutation. The Grassmannian is compact, since it is the image of \(GL_n(O)\) on the standard plane: each rational \(b\)-plane meets \(O^n\) in a saturated free submodule, which has an integral complementary basis by Smith normal form. It has a basis of clopen subsets from the graph charts, and admits finite disjoint clopen refinements of finite open covers.

In a chart write \(F_\Psi(P,h)=\eta(\det h)\Psi(s(P)h)\), for a frame section \(s(P)\) of the chart. The operation \(\Psi\mapsto\eta(\det u)\Psi(\,\cdot\,u)\) becomes ordinary right translation by \(u\) on the \(h\)-coordinate. Integration in that coordinate is the weighted section. We claim the exact sequence of vector spaces
\[
 \operatorname{span}\{\eta(\det u)\Psi(\,\cdot\,u)-\Psi\}
   =\ker\mathcal S,\qquad
 \mathcal S:\mathcal S_b\twoheadrightarrow
       \{\text{smooth sections satisfying (1)}\}.           \tag{2}
\]
For surjectivity choose a finite clopen partition subordinate to charts, and on each chart tensor the desired section with \(\eta(\det h)^{-1}1_{GL_b(O)}(h)\). Extend by zero off each clopen piece. This has compact support and integral equal to the desired section.

For the kernel, restrict to such a finite clopen partition. In each local product chart a compactly supported locally constant function is a finite linear combination of rectangle indicators. This follows by covering its compact support with finitely many compact open rectangles of constancy and refining the finite covers on the two factors. Refine the base partition once more so that for each piece the function of \(h\) is fixed. If its integral is zero, choose a common sufficiently small compact open subgroup \(J\le H_b\) under whose left translations that function is invariant; it is a finite linear combination of \(1_{Jg}\). These all have the same Haar mass because \(GL_b(F)\) is unimodular. A linear combination of them of integral zero is a sum of differences of two such indicators, each a difference of right translates of \(1_J\). Multiplying by the base indicator and restoring the character gives the claimed span. This proves (2) without any continuity assumption on a linear functional.

In particular any linear functional invariant under the displayed twisted right translations factors uniquely through the section. The same argument for full row-rank \(a\times n\) matrices and left \(GL_a(F)\)-translations gives the row section \(\mathcal S_a(\Phi)(X)\). All statements for a finite product of local fields follow by using product charts and Haar measures, or by applying the argument one factor at a time.

## 2. Complementary sections and a single generator

Fix \(a+b=n\), using the order \(b,a\) for simplicity (any other fixed order only changes the determinant by a fixed sign). For \(k\in GL_n(F)\) write \(Y_k\) for its first \(b\) columns and \(X_k\) for the last \(a\) rows of \(k^{-1}\). There is a canonical linear bijection of section spaces, defined by
\[
        S_a(X_k)=\eta(\det k) S_b(Y_k).                     \tag{3}
\]
To see independence, replacing \(k\) by \(k\begin{pmatrix}B&C\\0&A\end{pmatrix}\) replaces \(Y_k\) by \(Y_kB\) and \(X_k\) by \(A^{-1}X_k\). The right side changes by \(\eta(\det A)\), precisely the required row-section covariance. These are all changes of complement/frame with the same plane: the kernel of \(X_k\) is the span of \(Y_k\). Smoothness is immediate on graph charts. In particular (3) identifies one and the same line-section space, not just values on an arbitrarily chosen set of frames.

There is one cyclic section for the full group \(GL_n(F)\). Take the standard column function
\[
 \Psi_0(Y)=1_{Y\text{ integral},\,Y_{\rm top}\in GL_b(O)}
                      \eta(\det Y_{\rm top})^{-1}.
\]
In the graph chart \(s(Z)=\binom{1_b}{Z}\), its weighted section has value \(1_{\operatorname{Mat}_{a,b}(O)}(Z)\). Indeed the fiber integral is over \(h\in GL_b(O)\); on it the two character factors cancel, and \(Zh\) is integral exactly if \(Z\) is. Outside this chart the top block has rank less than \(b\), hence the section vanishes. If \(g=\begin{pmatrix}1&0\\Z_0&\pi^\ell 1_a\end{pmatrix}\) then \(g^{-1}s(Z)=s(\pi^{-\ell}(Z-Z_0))\). Consequently the section of \(\Psi_0(g^{-1}Y)\) is precisely the characteristic section of the graph ball \(Z_0+\pi^\ell\operatorname{Mat}_{a,b}(O)\). Row permutations give the same assertion in every graph chart. Every locally constant section on the compact Grassmannian is a finite linear combination of such ball sections: refine a finite clopen cover into sufficiently small disjoint balls within its chosen charts. This proves cyclicity, including all higher congruence depths, without a tame Gauss-sum generation argument.

For the action on pairs use
\[
 (\Phi,\Psi)\longmapsto
       (\eta(\det g)\Phi(Xg),\ \Psi(g^{-1}Y)).
                                                               \tag{4}
\]
The two sides of (3) transform identically, by substituting \(g^{-1}k\) for \(k\). Hence if two invariant linear period maps on the row and column data have the same \(GL_n(F)\) covariance up to a common nonzero scalar, an equality between them on the single standard matched pair at **all** source adelic points implies the equality for every pair of sections satisfying (3). In fact their difference is a linear map on this section space by (2), its kernel is stable by the common covariance, and it contains the cyclic section. This is a linear proof and requires no boundedness as a Hilbert-space operator.

## 3. Application to the actual local exchange

Use the split tame character \(\nu\) at the selected half \(S\) of its ramification, the common even source rank \(n\), and
\[
                 \eta(d)=\widetilde\nu(d)|d|^{n/2}
\]
on the product of the selected completions, where \(\widetilde\nu\) denotes base change. These are the source local-character conventions of EquivariantDifference.lean, 81--161.

For the large theta period, translate the integrated target by the inverse of an element with component \(h\) at \(S\). The split matrix action and the rank-twisted determinant multiplier give exactly \(\eta(\det h)\Phi(hX)\); quotient Haar translation leaves the period unchanged. For the small period the finite datum is transposed and read at the conjugate places. A target element with component \(h\) at \(S\) has inverse-transpose component at the conjugates. Thus the transposed datum becomes \(\Psi(Yh)\). The base-change character at a conjugate place is inverse to the one at the selected place, and the determinant there is inverted. Together with the opposite absolute-value multiplier this gives exactly \(\eta(\det h)\Psi(Yh)\). This proves the twisted invariance for both period maps, not just for one. The integrals are absolutely convergent for full-rank compactly supported finite data by the qualitative mixed-slice support argument in [positive hyperbolic propagation](lsernau-positive-hyperbolic-propagation.md); for the small period use its full row rank on the conjugate half. Every translated datum retains that hypothesis.

The finite source move with component \(g\) gives the common multiplier for the action (4). Explicitly the translated pair evaluated at the source point moved by \(g\) gives the original periods divided by \((\upsilon|\cdot|^{1/2})(\det g)^b\), for each of the two sides. This is the split Weil scalar of the source formulas thetaLarge_translate_mul and thetaSmall_translate_mul (EquivariantDifference.lean, 126--186). It also follows by multiplying the two space characters and using \(a+b=n\). We need equality of these two multipliers, not a choice of phase for their common value.

Now consider integral matched functions \((\Phi,\Psi)\) in the sense of the source. They vanish outside primitive row and column frames and satisfy \(\Phi(X_k)=\eta(\det k)\Psi(Y_k)\) for \(k\in GL_n(O)\). Changing \(k\) by diagonal blocks as in §2 proves the correct covariance under \(GL_a(O)\), \(GL_b(O)\). For a general full-rank frame choose an integral primitive basis of its rational span, which is unique up to integral basis changes. The set of fiber parameters making the frame primitive is one coset of the integral basis group, of Haar mass one; on it the weighted integrand is constant. Thus on integral primitive frames the section is the original function; on all other frames it is its covariant extension. In particular the matched-pair identity on integral \(k\) is exactly (3) on all \(k\): use one integral adapted basis of the saturated kernel, then the change of frame in §2. This applies to every locally constant integral matched function, including zero extensions of matched functions on \(O/\pi^j O\) for every \(j\ge1\). Reduction detects primitive frames and lifts integral invertible matrices by the unit determinant test.

The standard row test for \(\Psi_0\) is \(\Phi_0(X)=\eta(\det\binom{Z_0}{X})^{-1}\) on integral invertible stacks, zero otherwise, with \(Z_0=(1_b,0)\). Multiplication of that stack on the right by \(k\) gives the block triangular determinant relation \(\det\binom{Z_0}{X_k}\det k=\det(Z_0Y_k)\). It proves the matching without a phase change.

Combining §§1--2, the entire passage from the standard exchange to arbitrary matched functions is now a consequence of the cyclicity of a compact graph ball in a line-section space. This replaces the more general stable-space and common-coset-sum calculations at this stage of TheoremForPartners.lean, 241--277. It does not replace the earlier part of the proof that establishes equality at the standard frame from its self-dual Fourier coefficient tests. The cyclicity criterion requires equality at all source points, not merely at the identity or at a single Levi point.

## 4. A finite orthogonality and exact integral cost

There is a stronger finite statement at conductor one. Let \(F_q\) be the residue field and let \(\theta\) be a nontrivial multiplicative character of \(F_q^\times\), extended by zero at zero. Choose a basis matrix \(Y_P\) for each \(b\)-plane \(P\) of \(F_q^n\), and a row basis matrix \(Z_Q\) for each \(b\)-plane \(Q\) of the dual space. The square matrix
\[
                     A_{Q,P}=\theta(\det Z_QY_P)^{-1}
                                                               \tag{5}
\]
is interpreted as zero when the determinant vanishes. The chosen bases only change its rows or columns by roots of unity. It satisfies
\[
                         A^*A=q^{ab}1.                       \tag{6}
\]
In fact the diagonal entry counts the \(Q\)'s for which the pairing with \(P\) is nonsingular; their kernels are the complements of \(P\), of which there are \(q^{ab}\) (each is the graph of a map from one fixed complement to \(P\)). For distinct \(P,P'\) choose a linear automorphism fixing \(P\) pointwise and scaling one basis vector of \(P'\) outside \(P\cap P'\) by a scalar on which \(\theta\) is nontrivial. It preserves \(P'\) and has that scalar as its determinant there. This is possible by extending bases of \(P\cap P'\), \(P\) and \(P'\) to the ambient space. Reindex \(Q\) by this automorphism on row frames. Basis re-normalization multiplies both columns in the inner product by the same unit phase, which cancels; the selected action multiplies the inner product by a nontrivial character value. Hence it is zero. This proves (6). The two Grassmannians have the same cardinality, so \(A^{-1}=q^{-ab}A^*\), with the evident rank-zero interpretation when \(a\) or \(b\) is zero.

In particular, at squarefree modulus the standard column functions are an orthogonal basis of the finite matched section space, and the row/column partner bijection is itself monomial in primitive Grassmannian coordinates (kernel versus row space). The inverse standard-basis expansion has denominator dividing \(q^{ab}\), integrally over the cyclotomic ring of the character values. At every coefficient prime different from the residue characteristic it is an integral change of basis. For a finite product of residue fields take tensor products; the common denominator divides \(\prod_w q_w^{ab}\). All coefficients in (6) are explicit, not spectral projection denominators. This may be used for finite comparison maps when the character is nontrivial on each residue field.

At higher powers with a merely tame character, (5) does not give a basis of all deeper sections: the standard tests only see the first residue level. The coinvariant/cyclic-section proof in §§1--3, rather than an invalid higher-power version of (6), must be used for those data. Nor does (6) construct a common integral map between two global automorphic spaces. The integral terminal comparison and mixed square law remain genuinely global requirements.

## Source correspondence

Pinned source [lsernau/grh-lean@72fead1](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src):
New/Determinant/Exchange/MatchingPartners.lean (local sections and their factorization), EquivariantDifference.lean 81--186, 215--329 (period invariance and common source covariance), StableSpacesStandardData.lean (generation of matched data), TheoremForPartners.lean 241--277 and 884--1050 (matched and modular exchange). The actual modular statements allow higher-power moduli, which are covered by §§1--3. The argument uses elementary quotient charts and Haar translation. It is an ordinary proof of this local supplier, not a new formal replay or a proof of the initial global large-triple exchange.
