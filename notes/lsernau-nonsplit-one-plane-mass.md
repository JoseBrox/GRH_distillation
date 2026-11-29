# Exact nonsplit one-plane Bessel mass

This is a new elementary bound for the full compact-conjugacy
average on the **whole nonsplit local group** when the unipotent
is the radical of one isotropic line. In the unit-norm case that
average is even compactly supported. The same computation gives
a uniform bound for every primitive horizontal character, including
an isotropic one. It does not yet bound the many-line Bessel
radical, or correlations with the weights and frequencies of
the source floor system.

## 1. Statement and normalization

Let \(L/F\) be an unramified quadratic extension of nonarchimedean
local fields, with residue sizes \(q^2,q\), and common uniformizer
\(\pi\). Write \(O=O_F\), \(O'=O_L\). Use a Hermitian space
\[
 V=Le\oplus W\oplus Lf,\qquad
 h(e,f)=1,\quad h(e,e)=h(f,f)=0,
\]
where \(W\) has standard unimodular Hermitian lattice of rank
\(k\ge2\). Put \(G=U(V)(F)\), \(K=U(O'e\oplus O'^k\oplus O'f)\),
and give \(K\) volume one. The line radical has coordinates
\[
 u(v,z)=\begin{pmatrix}
 1&-v^*&z\\0&1_k&v\\0&0&1
 \end{pmatrix},
 \qquad z+\bar z=-Q(v),\quad Q(v)=v^*v .
\]
An integral trace-one element exists even at residue characteristic
two. It identifies \(z\) with an affine copy of the skew line;
give the additive integral skew line volume one, and give \(O'^k\)
volume one. These coordinates give Haar measure on the radical
\(U\), since multiplication is triangular with additive Jacobian
one. In particular \(\operatorname{vol}(U\cap K)=1\).

Let \(\psi\) be a character of \(F\) of conductor \(O\) and
let \(b\in O'^k\) be primitive. Put
\[
 \chi(u(v,z))=\psi(\operatorname{Tr}_{L/F}(b^*v)),\qquad
 f_{U,\chi}(uk)=\chi(u)\quad(k\in K),
\]
with value zero off \(UK\). It is well defined since \(\chi\)
is trivial on \(U\cap K\). Set
\[
 m(g)=\int_K f_{U,\chi}(hgh^{-1})\,dh,\qquad
 \mathcal M=\int_G |m(g)|^2\,dg .
\]
Right \(K\)-invariance makes \(m\) \(K\)-bi-invariant.
We prove
\[
       1\le\mathcal M\le1+3q^{-2(k-1)}.                  \tag{1}
\]
If \(Q(b)\) is a unit we prove the sharper bound
\[
       1\le\mathcal M\le1+4q^{-2k}.                      \tag{2}
\]
The exact nonzero double-coset integrals in this case
are given below. The unramified case of the source
Bessel phase with one floor and unit middle-vector norm
is of this form, after absorbing its unit trace-pairing
coefficient into \(b\).

## 2. A double-coset formula

Use the hyperspecial Cartan decomposition of the unramified
unitary group, with dominant exponents
\(\lambda_1\ge\lambda_2\ge\cdots\ge0\), measured using
\(v_L(\pi)=1\). Its representatives have elementary divisors
\(\pi^{\pm\lambda_i}\) and, in odd rank, one additional unit.
For a double coset \(C=Ka_\lambda K\), write \(V_\lambda\)
for its Haar volume. By right cosets,
\[
 \int_C m(g)\,dg=\int_{U\cap C}\chi(u)\,du=:I_\lambda .
\]
Indeed \(u(U\cap K)\mapsto uK\) is injective and identifies
the indicated \(U\)-cosets with exactly the right \(K\)-cosets
in \(C\cap UK\). All carry mass one for their respective
measures. Compact conjugation preserves \(C\) and Haar measure.
Thus
\[
       \mathcal M=\sum_\lambda |I_\lambda|^2/V_\lambda .
                                                               \tag{3}
\]
The terms are nonnegative, so this is valid before convergence.

The elementary volume lower bound needed here is
\[
 V_\lambda\ge q^{2(k+1)\lambda_1+2(k-1)\lambda_2}
 \quad\text{if }\lambda_i=0\ (i>2).                         \tag{4}
\]
For completeness, take the maximal isotropic flag radical \(N\)
and a torus orientation in which \(a_\lambda\) expands its
positive roots. Then \(a_\lambda^{-1}N(O)a_\lambda\subset N(O)\)
and the index of this subgroup equals the modulus of that
expansion. The map of its cosets into
\(K/(K\cap a_\lambda^{-1}Ka_\lambda)\) is injective
because \(N(F)\cap K=N(O)\).
The relative roots \(\epsilon_i\pm\epsilon_j\) have dimension
two over \(F\); \(2\epsilon_i\) has dimension one; and in odd
rank \(\epsilon_i\) has dimension two. These dimensions follow
from the upper triangular skew-adjoint blocks in a Witt frame
(the short roots in odd rank come from the remaining unit line).
The sum of positive-root dimensions times their roots has
coefficient \(2(k+3-2i)\) at \(\epsilon_i\), giving (4).
The expansion determinant can be computed on successive
additive root quotients of \(N\), so no exponential map in
residue characteristic two is required. The Cartan and
elementary-divisor description used in (3) is the standard
unramified hyperspecial Cartan theorem (e.g. Cartier,
*Representations of p-adic groups: a survey*, Corvallis 1979,
§3; see also Mínguez,
[Unramified representations of unitary groups](https://www.imj-prg.fr/fa/bpFiles/Minguez.old.pdf),
§2.1 and §3). The latter primary text was consulted; its
page-image retrieval failed.

Let \(d,e\) be the nonnegative exponents of the maximum entry
sizes of \(v,z\), with any integral size recorded as zero.
For the following formula, entry size is measured with
\(|\pi|=q^{-1}\), not the Haar modulus \(q^{-2}\) on \(L\).
The Cartan exponents of \(u(v,z)\) are
\[
 \lambda_1=\max(d,e),\qquad
 \lambda_1+\lambda_2=\max(2d,e),\qquad
 \lambda_i=0\ (i>2).                                      \tag{5}
\]
The first assertion is the maximum norm of its entries.
For the second, the \(2\)-minors in the first and one middle
row, and one middle and last column, form, up to sign,
\(z1_k+vv^*\) with row/column order immaterial. Its maximum
entry norm is \(\max(|z|,\|v\|^2)\): if these sizes are equal,
the reduction after dividing by their common scale cannot
vanish, because a rank-at-most-one matrix cannot equal a
nonzero scalar identity in rank at least two. The remaining
minors, by inspection of the triangular matrix, have size
at most \(\max(1,|z|,\|v\|^2)\). Finally \(u-1\) has rank
at most two. The image of \(u(O'^{k+2})\) in
\(L^{k+2}/O'^{k+2}\) is the image of \(u-1\), and its
finite torsion lattice quotient is generated by at most
two elements: intersect the rational image of \(u-1\)
with the integral lattice and take its saturation there.
There are therefore at most two nonintegral elementary
divisors on the negative side. Unitarity gives their
opposite divisors. This proves (5).

## 3. Exact box integral

Write
\[
 C(d,e)=\int_{\|v\|\le q^d,\ |z|\le q^e}
               \chi(u(v,z))\,du \qquad (d,e\ge0).
\]
The \(z\)-fiber inside the box is nonempty exactly if
\(Q(v)\in\pi^{-e}O\), and then has measure \(q^e\).
This follows from trace surjectivity on \(O'\) and the
skew-line kernel. Hence, with \(t=\max(0,2d-e)\),
\[
 C(d,e)=q^{e+2kd}
  \int_{O'^k}1_{Q(w)\in\pi^t O}\,
          \psi(\pi^{-d}\operatorname{Tr}(b^*w))\,dw.       \tag{6}
\]
In particular \(C(0,e)=q^e\).
For \(d>0\) expand the indicator as the average of
additive characters over \(\pi^{-t}O/O\), with weight \(q^{-t}\).
The zero frequency gives zero by primitivity of \(b\).
For a nonzero frequency \(\pi^{-j}a\) (\(a\) a unit,
\(1\le j\le t\)), the integral is zero if \(j<d\):
translation by \(\pi^j O'^k\) preserves the quadratic
phase while the linear phase is nontrivial on that group.
For \(j\ge d\) complete the Hermitian square by shifting
\(w\) by \(\pi^{j-d}a^{-1}b\), an integral vector. The
integral becomes
\[
 (-1)^{jk}q^{-jk}
                 \psi(-\pi^{j-2d}a^{-1}Q(b)).              \tag{7}
\]
The Gaussian value is the exact nonsplit norm sum proved in
[Hermitian singular series](lsernau-exact-hermitian-singular-series.md).
The square completion uses the trace cross term, with no
division by two. Equations (6)--(7) include all dyadic cases.

If \(e>d\) and \(d>0\) then \(t<d\), so \(C(d,e)=0\).
For \(0\le e\le d\), triangle inequality in (7) gives
\[
 \begin{split}
 |C(d,e)|
 &\le q^{e+2kd-(2d-e)}
       (1-q^{-1})\sum_{j=d}^{2d-e}q^{-(k-1)j}\\
 &\le q^{(k-1)d+2e}.
 \end{split}                                               \tag{8}
\]
The geometric-series multiplier is at most one for \(k\ge2\).

If \(Q(b)\) is a unit there is a stronger cancellation.
In summing (7) over the unit \(a\bmod\pi^j\), inversion
permutes the units. The phase there has conductor
\(2d-j\), between zero and \(j\). Its sum over units is
zero when \(2d-j\ge2\), is \(-q^{j-1}\) when \(2d-j=1\),
and is \(q^j-q^{j-1}\) when \(2d-j=0\).
This follows by subtracting the nonunit sum from the
whole additive sum. Thus only \(j=2d,2d-1\) can contribute.
For \(d\ge1\) we obtain the exact formulas
\[
 C(d,0)=1-q^{-1}-(-1)^k q^{k-2},\qquad
 C(d,1)=-(-1)^k q^k,\qquad
 C(d,e)=0\quad(e\ge2).                                     \tag{9}
\]
In particular the first two values are independent of \(d\).

## 4. Cartan cancellation and bounds

By (5), the integral for \(\lambda=(d,d)\), \(d\ge1\),
is \(C(d,d)-C(d-1,d)\). For
\(\lambda=(e,2d-e)\), \(d<e<2d\), it is the mixed difference
\[
 C(d,e)-C(d-1,e)-C(d,e-1)+C(d-1,e-1).
\]
For \(\lambda=(e,0)\), \(e\ge1\), it is
\(C(\lfloor e/2\rfloor,e)-C(\lfloor e/2\rfloor,e-1)\).
These are exhaustive, since \(d=e=0\) gives the compact coset.

For arbitrary primitive \(b\), the vanishing for \(e>d>0\)
in §3 shows that the only possibly nonzero integrals,
apart from the identity, are
\[
 \begin{array}{ll}
 I_{(1,0)}=q-1,\\
 I_{(1,1)}=C(1,1)-q,\\
 I_{(d,d)}=C(d,d)&(d\ge2),\\
 I_{(d+1,d-1)}=-C(d,d)&(d\ge1).
 \end{array}
\]
Here the last line includes \((2,0)\).
From (8), \(|C(d,d)|\le q^{(k+1)d}\).
Use (3)--(4) and write \(x=q^{-2(k-1)}\le1/4\).
The noncompact contributions are bounded respectively by
\(q^{-2}x\), \((1+q^{-k})^2x\), \(x^2/(1-x)\), and
\(q^{-4}x/(1-x)\). Their sum is at most \(3x\),
as \(q\ge2,\ k\ge2\). This proves (1).

In the unit-norm case (9) makes \(C(d,d)=0\) for \(d\ge2\).
Consequently the spherical average vanishes outside
\[
      K,\quad Ka_{(1,0)}K,\quad Ka_{(1,1)}K,\quad
      Ka_{(2,0)}K.
\]
The exact three noncompact integrals, in that order, are
\[
       q-1,\qquad -(-1)^k q^k-q,\qquad (-1)^k q^k .
\]
Inserting these into (3)--(4) bounds their total contribution
by
\[
 q^{-2k}\left[1+(1+q^{1-k})^2+q^{-4}\right]
       \le 4q^{-2k}.
\]
This proves (2). In the source measure with compact mass
\(v_K\), the unnormalized mass integral is \(v_K^3\mathcal M\);
there are three Haar integrations/scalings as in the split
unit-level chapter. No factor may be dropped.

## 5. Verification and boundary

The dependency-free
[exact checker](../scripts/check_nonsplit_rank_one_gauss.js)
evaluates (6) by counting the two coordinates of each
element of the unramified quadratic ring modulo \(\pi^h\),
convolving norm counts, and reducing the resulting
trace-phase polynomial by the prime-power cyclotomic
polynomial. It checks all 135 cases with rational primes
2, 3, 5, ranks 2, 3, 4, and \(0\le d\le2,0\le e\le4\).
The [certificate](../certificates/nonsplit-rank-one-gauss.json)
records the exact values, including the dyadic case.
The proof is for arbitrary residue size and all depths;
the finite computation independently checks the box formula
only in the stated cases.

In particular the individual one-plane nonsplit radical
has the exponentially small mass excess needed of an
isolated high-rank floor, without a noncompact shell
majorant. The actual source Bessel radical has many
successive line radicals with coupled phases. The
\(K\)-average for their product is not the product of
these averages, and (1) is not a positive-type domination
inequality for every intermediate representation.
A conditional iteration would need an intertwining
or operator estimate on the earlier-floor vector spaces.
Neither that estimate nor the weighted floor system
is supplied here. No full sharp open-link moment is claimed.
