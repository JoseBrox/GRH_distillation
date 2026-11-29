# Terminal comparison: exact linear construction, integral obstruction, and transport law

This note refines the [partial-rank criterion](lsernau-partial-rank-comparison.md).
It separates the exact construction over Hilbert spaces, which is immediate,
from the essential arithmetic assertion. It also gives a sufficient mixed
square law for constructing a genuinely arithmetic terminal comparator.
The latter is **not yet verified for the actual theta kernels**.

## 1. The unique minimum-norm extension

Let \(V,H_\xi,T\) be finite-dimensional Hilbert spaces, with \(V,T\)
independent of \(\xi\), and let \(A_\xi:V\to H_\xi\) be injective.
Put \(B_\xi=A_\xi^*A_\xi>0\). For any fixed map \(P:V\to T\)
and nonzero scalars \(c_\xi\), the map
\[
 G_\xi^*=c_\xi^{-1}P B_\xi^{-1}A_\xi^*
\]
satisfies \(c_\xi G_\xi^*A_\xi=P\). It is the extension of
\(c_\xi^{-1}P A_\xi^{-1}\) from the image of \(A_\xi\) by zero
on its orthogonal complement. In particular it has the least possible
operator norm among all extensions, by restriction to the image.
For a fixed positive scalar \(\alpha\), put \(Q=\alpha P^*P\).
The positive operator \(U_\xi=\alpha G_\xi G_\xi^*\) is explicitly
\[
 U_\xi=|c_\xi|^{-2}A_\xi B_\xi^{-1}Q B_\xi^{-1}A_\xi^*,\qquad
 A_\xi^*U_\xi A_\xi=|c_\xi|^{-2}Q.
\]
Using the isometry \(A_\xi B_\xi^{-1/2}\), its norm is exactly
\[
 |c_\xi|^{-2}\|B_\xi^{-1/2}Q B_\xi^{-1/2}\|.
\]
Every other ambient operator realizing this pullback has norm at least
this large, by compression to \(\operatorname{im}A_\xi\).
This constructs the exact terminal comparison over complex Hilbert spaces,
including its best possible analytic norm for a prescribed common form.
It does not prove that the inverses of \(B_\xi\) preserve integral lattices.

In the actual chain, the identity in
New/Determinant/Chain/NormOfChain.lean is a Gram-operator identity,
not only a determinant identity: \(B_\xi=a_\xi\prod_j S_{\xi,j}\)
on the common good Hecke space, with the commuting Rallis operators
\(S_{\xi,j}\) and the explicitly normalized scalar \(a_\xi\).
The single-lift Grams give the corresponding individual factors after
unitary identification of the finite Hecke modules.
Thus the displayed minimum-norm expression is also a formula in terms
of those factors. It introduces their inverses, and none of the norm
or integrality costs of those inverses may be ignored.

## 2. A necessary and sufficient local pairing test

Work over a DVR \(\mathcal O\) with fraction field \(F\), valuation \(v\).
Let \(A_r:V_r\to H_r\) and \(A_l:V_l\to H_l\) be injective
linear maps with given full lattices \(L_r\subset H_r,L_l\subset H_l\).
They may be the two coefficient embeddings used in a conjugate-side
pairing. Let \(q:V_l\times V_r\to F\) be bilinear.

There exists a bilinear form on \(H_l\times H_r\), integral on
\(L_l\times L_r\), whose pullback is \(q\), **if and only if**
\[
 q(A_l^{-1}L_l,A_r^{-1}L_r)\subseteq\mathcal O.
\]
Necessity follows by substitution. For sufficiency, the intersections
\(L_l\cap\operatorname{im}A_l\) and \(L_r\cap\operatorname{im}A_r\)
are saturated submodules of free lattices, hence direct summands by
Smith normal form. Transport \(q\) to their product and extend by zero
on the two complementary summands.

For an explicit certificate take Smith coordinates in the two ambient
lattices, writing \(A_l e_i=s_i f_i,\ A_r e'_h=t_h f'_h\),
where the \(f\)'s extend to lattice bases. The exact test is
\[
 v(q(e_i,e'_h))\ge v(s_i)+v(t_h)\quad\text{for all }i,h.
\]
The least uniform nonnegative power of a uniformizer needed to
multiply \(q\) into an extendible integral form is the maximum of
zero and all the deficits on the right. This includes fractional
Smith factors. The linear version for \(c_\xi G_\xi^*A_\xi=P\)
requires exactly \(c_\xi^{-1}P(A_\xi^{-1}L_r)\subseteq L_T\).
Converting a bilinear extension to an integral endomorphism requires
the prescribed Gram lattice (if not unimodular, its dual-lattice
denominator must be included). This local extension theorem does not
assert that the extension is positive or has a common archimedean norm.

### An obstruction to composing single-lift comparisons formally

Even integral individual comparison operators, the exact product
Gram identity, and identical eigenspaces do not imply an integral
terminal comparison. In rank one over \(\mathbf Q\), let
\(L_1=L_2:x\mapsto(3x,4x)\), and let each comparison adjoint be
the integral row \((-1,1)\). Both pulled-back comparison Grams are
1, while \(L_i^*L_i=25\). The terminal map \(A:x\mapsto25x\)
has \(A^*A=(L_1^*L_1)(L_2^*L_2)=625\).
Its required comparator with pullback 1 is multiplication by \(1/625\).
It is not 5-integral. At the trivial parameter one can use all maps
with Gram 1 and comparator 1.

More generally, for each prime \(p\equiv1\bmod4\) choose a primitive
Pythagorean triple with hypotenuse \(p\) (use a representation of \(p\)
as a sum of two squares). Each individual comparison again admits an
integral Bezout row with pullback 1, but the terminal map is
multiplication by \(p^2\). If its scalar ratio is 1, a fixed nonzero
algebraic common pairing would need valuation at least 4 at every
such selected prime to admit integral terminal extensions. This is
impossible for a fixed algebraic number. The example is an abstract
countermodel, not a counterexample to the actual theta assertion.
It rules out deducing the new arithmetic comparator from the known
single-lift and product Gram identities alone.

## 3. Less than a full ambient comparator is sufficient

For the determinant argument it is not necessary to extend the
comparison form to the entire ambient lattice. Fix the retained
vectors \(y_1,\dots,y_n\) in \(V\). For each selected coefficient
embedding and twist, choose the actual left and right clearing
matrices from the short-form construction. It suffices to find
one fixed positive form \(Q\), nonsingular on their span, such that

* the pulled-back form \(|c_\xi|^{-2}Q\) is integral on the **cleared lists** at the selected prime, including the mixed conjugate pairing;
* at the trivial twist the fixed form is bounded by the short Gram, with the required logarithmic error in every transported metric;
* the scalar family \(|c_\xi/c_1|^2\) has the prescribed negative height certificate.

Indeed the determinant of the restricted form is nonzero and the
local integrality bound follows just by multiplying it on both
sides by the clearing matrices. The product formula then proves
the inequality in the partial-rank criterion exactly as before.
No full ambient extension, inverse Gram matrix, or projection is used.
The preceding countermodel concerns the stronger full-lattice
extension. It does not exclude this weaker, short-list-specific
approach. The actual scalar height and the common form on the
cleared lists remain to be established.

## 4. A mixed square law which would construct the comparator

The following algebraic transport lemma explains precisely how the
source's exchange triangles could produce a terminal comparison
without inverting Gram operators.

For interval spaces \(F_{i,n}\) with base identifications
\(J_i:V\to F_{i,0}\), write \(a_{i,n}:F_{i,n}\to F_{i,n+1}\)
for the weighted ascending arrows, and \(T_{i,n}=a_{i,n-1}\cdots
a_{i,0}J_i\) for the corresponding chains, including \(T_{i,0}=J_i\).
All of these may depend on \(\xi\). Suppose there are **modified**
descents \(C_{i,n}:F_{i,n+1}\to F_{i+1,n}\) satisfying
\[
 \begin{split}
 C_{i,0}a_{i,0}J_i&=s_{\xi,i}J_{i+1}A_i,\\
 a_{i+1,n}C_{i,n}&=\lambda_{\xi,i,n} C_{i,n+1}a_{i,n+1},
 \end{split}
\]
where the \(A_i\in\operatorname{End}(V)\) are fixed injective
endomorphisms and all the scalars are nonzero.
A repeated substitution, starting at \(n=0\), gives
\[
 C_{i,n-1}T_{i,n}=
 s_{\xi,i}\left(\prod_{h=0}^{n-2}\lambda_{\xi,i,h}^{-1}\right)
 T_{i+1,n-1} A_i .
\]
Thus the single ordered product of modified descents
\[
 C_{\mathrm{tot},\xi}=C_{m-1,0} C_{m-2,1}\cdots C_{0,m-1}
\]
satisfies
\[
 C_{\mathrm{tot},\xi}T_{0,m}=
 J_m \left(\prod_i s_{\xi,i}
       \prod_{i+h\le m-2}\lambda_{\xi,i,h}^{-1}\right)
 A_{m-1}\cdots A_0 .
\]
In the scalar product over \(\lambda\), indices range over
\(i,h\ge0\), \(i+h\le m-2\). No commuting hypothesis on the \(A_i\)
is needed. This is exactly the common terminal adjoint identity,
with the reciprocal of the displayed scalar and a fixed ordered
product on the base, provided the target base identification is fixed
(or carries a fixed metric). It yields the desired shortcut if the
modified descents have the required integral and archimedean
bounds, and their scalar has the required signed height.

Ordinary descents in the source already satisfy the corresponding
square law, but their base factors are the twist-dependent Rallis
Grams, not common comparison forms. The gluing maps for the
single lifts currently have values in independent tuple spaces,
not in the next base space. Transporting them through the squares
requires a new mixed square identity and a compatible target
identification; replacing the descents merely by abstract
one-lift adjoints does not supply either. The lemma therefore
isolates the new analytical obligation, rather than purporting
to prove it from the ordinary exchange theorem.
