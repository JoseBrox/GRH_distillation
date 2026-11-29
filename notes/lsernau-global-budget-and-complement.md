# Global arithmetic budget and the complement

This note separates two elementary terminal arguments from their still
substantive suppliers. It does not assert the sparse local crystalline
bound, construction of the selected auxiliary Galois family, or the
existence of the common auxiliary spanning family.

## 1. One integer for the global clearing budget

Use the admissible-data notation of the determinant manuscript:
(a=xb), (B_0=\mathrm{natB}\le b), (h=r^8), (t=5r),
(m\le2\sqrt{x}), (k=r+1-m), (r\le3x^5), and (f\le x^{12}).
Put
\[
 N_*=(2B_0)!\left(\prod_{\substack{B_0-30h^3<j\le B_0+30h^3\\j\ge1}}j\right)^{h^3}.
\]
This is the integer in the source crystallineLoss. The source allowance
for local defects, at a rational prime (p), is
\[
 L_p=4\cdot10^6 f\frac{m}{k}
                (B_0 v_p(M)+v_p(N_*)).
\]
**The assertion that this allowance bounds the actual local defects remains
an input**, not a consequence of this note.

For every positive integer (A), unique factorization gives
\(\sum_p v_p(A)\log p=\log A\). No prime distribution estimate is needed.
In particular, the entire local allowance has sum
\[
 4\cdot10^6 f\frac{m}{k}(B_0\log M+\log N_*).
\]
The admissible scale separation gives (h\le x^{41}),
(60h^6\le b), (30h^3\le b), (M\le b^{22}).
Using ((2B_0)!\le(2b)^{2b}), the interval product with at most
(60h^3) factors each at most (2b), and (b\ge2), we obtain
\[
 B_0\log M+\log N_*\le 28b\log b.
\]
Consequently the ratio of the summed local allowance to the target
\(\mathcal B=fa(\log b)^3/(mk)\) is at most
\[
 \frac{112\cdot10^6m^2}{x(\log b)^2}
 \le\frac{448\cdot10^6}{(\log b)^2}<\frac12.
\]
The last comparison uses the actual large scale lower bound on
\(\log b\), not an asymptotic in a fixed field.

Write (G) for the source finite group order, (B_{\rm odd}) for its
odd auxiliary class number, and (H_1) for the torus class number.
The remaining allowances in FitTwistsExist.lean are exactly
\[
 (1+2t)((4f+3)r v_p(G)+2^{-p})+
 t v_p(B_{\rm odd})+C v_p(G)+v_p(G)+v_p(H_1),
\]
where (C=8ft+2+(4t+1)h^{22}+h).
Their sum weighted by \(\log p\) is at most
\[
 \log H+2(1+2t),\qquad
 H=B_{\rm odd}^{t}G^{C+(1+2t)(4f+3)r+1}H_1,
\]
since \(\sum_{n\ge2}2^{-n}\log n\le\sum_{n\ge1}n2^{-n}=2\).
Thus it suffices to bound this single integer instead of estimating
each local contribution independently.

For clarity, under the source class/order bounds
\(\log B_{\rm odd}\le x^{2000},\log G\le x^{30},
\log H_1\le x^{60}\), the displayed expression is at most (x^{4000}):
(t\le x^6), (h\le x^{41}), and (C\le x^{910})
for the admissibly large (x). The source scale separation
(b\ge x^{10^{12}}), (k\le4x^5) gives
\(\mathcal B\ge b/(8x^{9/2})\), so this is less than
\(\mathcal B/2\). The class/order bounds and the local valuation
allowances are hypotheses of this global summation lemma. The sum
is valid uniformly for the growing fields once those hypotheses
have been established on the same datum.

This is a sharper elementary replacement for the final prime summation
in FitTwistsExist.lean. It does not pay an additional, unaccounted
projection or congruence-module cost.

## 2. Complement cost and a weaker spanning requirement

Let (D) be the dimension of the final form space and let (S) be
the span of the short forms, with dimension (\nu\ge(1-4/b^2)D).
Suppose the auxiliary family has images spanning **the quotient**
by (S); it need not span the entire space independently. Select
(d=D-\nu\) members successively whose images form a quotient basis.
Together with any basis of (S) these give a basis of the whole space.
There is no loss proportional to the cardinality of the auxiliary family.

Assume that these members have, with the same twist corrections and
common chain as in the determinant argument, integral corrected lifts
away from the twist modulus and squared norms at the trivial twist
bounded at every conjugate by (\exp(2x_1^2b^2)).
Assume also that the inverse correction height per chosen column
is at most (b), in the source determinant-height normalization.
In a Hermitian metric, projecting to the orthogonal complement of
the images of the short basis does not increase norms.
The Gram determinant of the complete independent family factors into
the short Gram determinant and that of the projected complement,
by triangular elimination. Hadamard gives an upper bound
(\exp(2d x_1^2b^2)) for the latter. The same argument applies
after every coefficient embedding with its specified positive metric.

The entire extra logarithmic allowance in the source convention is
therefore at most
\[
 d(2x_1^2b^2+b)\le4D(2x_1^2+1/b)\le Db.
\]
Here (b\ge x_1^{10^6}) and the admissible lower bound on (x_1)
imply the final inequality. This proves the numerical complement
estimate. If inverse correction heights are initially expressed
for unsquared scalars, their doubling must be included before applying
the hypothesis of height at most (b).

In particular, the remaining auxiliary construction only needs to
produce a quotient-spanning family with the common correction and
the indicated integral/norm bounds. The source's stronger onto map
from grid-level forms is sufficient, not necessary. It remains to
construct that family from the actual last-path period and restriction
identities; arbitrary integral vectors in the quotient do not
automatically have these controlled lifts.

## Source correspondence and verification boundary

Pinned source:
[72fead102f663d5c7a407964a13dc0cf9d977207](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207).
See New/Congruences/LocalLoss/Basic.lean 130–145,
New/Congruences/FitTwistsExist.lean 109–264 and 475–559,
New/Determinant/Twist/LongForms.lean 59–139,
and New/Determinant/AuxiliaryForms/SpanningForms.lean 667–820.
The above are ordinary inequalities and finite-dimensional linear algebra;
they have not been independently replayed in Lean.
