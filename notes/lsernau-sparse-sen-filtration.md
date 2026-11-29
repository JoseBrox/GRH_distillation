# Sparse integral Sen annihilators and weight-window splitting

This gives an effective **label/weight-sensitive** estimate at the level
of integral Hodge and Hodge--Tate filtrations, including nonabelian
crystalline representations. It is not yet a bound for the full
\(\operatorname{dualDefect}\) or the first-order projection denominator.
The new classical input is Gao--Liu's integral filtered Sen theorem.

## 1. An elementary filtered-module theorem

Let \(R\) be a DVR of mixed characteristic \((0,p)\), fraction field \(F\),
with valuation \(v(p)=1\). Let \(M\) be finite free, \(\alpha\in R\setminus0\),
and \(\Theta\in\operatorname{End}_R M\). Assume that \(\Theta_F\) is
semisimple with eigenvalues \(\alpha s\) for a finite set \(S\) of
integers; write \(d_s\) for their multiplicities. Suppose \(F_n\subset M\)
is an increasing, bounded below and exhaustive filtration by submodules
such that
\[
                   (\Theta-\alpha n)F_n\subset F_{n-1}.
                                                               \tag{1}
\]
In particular every \(F_n\) is \(\Theta\)-stable. Over \(F\), (1)
and exhaustivity imply
\[
 F_n\otimes F=\bigoplus_{s\le n}M_F[\alpha s].
\]
Indeed the successive rational quotients have their indicated scalar
eigenvalue, and semisimplicity gives the assertion by induction.
The statement below uses actual submodules, not their saturations.

Let \(T_n\) be the torsion of \(F_n/F_{n-1}\). There is a canonical injection
\[
 T_n\hookrightarrow F_{n-1}/(\Theta-\alpha n)F_{n-1},\qquad
             [x]\longmapsto[(\Theta-\alpha n)x].               \tag{2}
\]
To prove injectivity, \(x\) representing torsion lies in
\(F_{n-1}\otimes F\). The right-hand endomorphism is invertible there,
since none of its rational eigenvalues is zero. If its image on \(x\)
equals its image on \(y\in F_{n-1}\), this invertibility gives \(x=y\).
The map is well-defined by (1).

Consequently normalized length, defined by dividing the usual DVR length
by \(v_\varpi(p)\), satisfies
\[
 \operatorname{nlen}_R T_n
       \le\sum_{\substack{s\in S\\s<n}}d_s\,v(\alpha(n-s)).       \tag{3}
\]
The right side is the determinant valuation of the endomorphism in
(2), by Smith normal form. More importantly the **rank-independent**
annihilator
\[
                    A_n=\prod_{\substack{s\in S\\s<n}}
                                     \alpha(n-s)               \tag{4}
\]
kills \(T_n\). In fact \(P(X)=\prod_{s<n}(X-\alpha s)\) annihilates
\(F_{n-1}\) rationally, hence integrally by torsion-freeness.
The identity \(P(X)-P(\alpha n)=(X-\alpha n)Q(X)\), \(Q\in R[X]\),
proves that \(P(\alpha n)=A_n\) kills the cokernel in (2).
The empty product is 1.

Thus the exponent depends only on the **distinct actual weights**
below the grade \(n\), not their multiplicities, or all the
integers between them. For \(S\) and \(n\) in an interval of width
\(W\ge1\), it is at most \(|S|(v(\alpha)+\log_p W)\).
At an unramified place with \(\alpha\) a unit, only differences
divisible by \(p\) contribute. This refines the factorial annihilator
at individual grades for sparse spectra. It does not assert that
the sum of lengths over all integer grades is of logarithmic size.

## 2. A simultaneous integral window projector

Partition \(S=S_1\sqcup S_2\) into disjoint sets. Write \(V_j\) for
the sum of the corresponding rational eigenspaces and \(E_j\) for
the projections along the other sum. Set
\[
 P_j(X)=\prod_{s\in S_j}(X-\alpha s),\qquad
 D_{12}=\prod_{s\in S_1,\ t\in S_2}\alpha(s-t).
\]
Up to sign \(D_{12}\) is the resultant of \(P_1,P_2\).
The Sylvester matrix gives integral polynomials \(A,B\) with
\(A P_1+B P_2=D_{12}\) (multiply the linear coefficient system by its
adjugate, with the appropriate sign). On \(V_1\) the second summand
acts by \(D_{12}\); on \(V_2\) it acts by zero. Therefore
\[
                    D_{12} E_j M\subset M\cap V_j.             \tag{5}
\]
The same conclusion holds for every \(\Theta\)-stable sublattice,
including \(F_n\), interpreted in its rational span.
This is a common denominator for the **whole window**, rather than
a separate Lagrange interpolation polynomial for every eigenline.

There is a sharper exact length bound. The map \(E_1\) identifies
\[
 \frac{M}{(M\cap V_1)\oplus(M\cap V_2)}
       \simeq\frac{E_1 M}{M\cap V_1},
\]
and similarly with 2. Since \(P_2(\Theta)M\subset M\cap V_1\),
the latter quotient has length no greater than the determinant
valuation of \(P_2(\Theta)\) on \(V_1\), acting on the projected
lattice \(E_1 M\) (which is \(\Theta\)-stable). Thus the normalized
splitting cost is bounded by the minimum of
\[
 \begin{split}
 &\sum_{s\in S_1}d_s\sum_{t\in S_2}v(\alpha(s-t)),\\
 &\sum_{t\in S_2}d_t\sum_{s\in S_1}v(\alpha(t-s)).
 \end{split}                                                   \tag{6}
\]
This retains a small low-window rank when one side is small.

For a second free lattice \(M'\) carrying an operator \(\Theta'\) with
spectrum in the disjoint set \(\alpha S_2\), every modular intertwiner
\(f:M/p^nM\to M'/p^nM'\) from a source spectrum \(\alpha S_1\)
is killed by \(D_{12}\): apply the same Bezout identity, using that
\(f\) commutes with polynomials of the operators. This conclusion
also holds with a uniformizer precision instead of \(p^n\).
It concerns morphisms of the integral operator modules. A modular
Galois intertwiner is not assumed to induce such a morphism of
Hodge--Tate lattices.

## 3. Application of the integral Sen theorem

For a crystalline lattice over a finite extension \(K/\mathbf Q_p\),
Gao--Liu, *Integral filtered Sen theory and applications*,
[arXiv:2411.11084v3](https://arxiv.org/pdf/2411.11084v3),
Theorems 1.5 and 5.6, construct the integral amplified Sen operator
on the Breuil--Kisin Hodge--Tate module. In their convention an
effective representation has weights \(0\le r_1\le\cdots\le r_d\).
The module is finite free over \(O_K\); its conjugate filtration
has the same graded modules as the Hodge filtration (Lemma 2.4).
For a uniformizer \(\pi\) and its Eisenstein polynomial \(E(u)\)
over the maximal unramified field, the amplification in the
crystalline case is \(\alpha=E'(\pi)\). Their theorem gives (1)
for that conjugate filtration, and rational Hodge--Tate decomposition
gives the semisimple integer eigenvalues of the unamplified operator
(Corollary 5.3). The different formula gives
\(v_p(\alpha)=v_p(\mathfrak D_K)\).
An integral Tate twist puts a bounded collection of weights into
the effective convention; we use the shifted weights and the
correspondingly shifted grade throughout. Differences of weights
are unchanged. For the unramified case \(\alpha\) is a unit.
Equations (2)--(4) refine their Lemmas 7.2--7.3 and the factorial
exponent consequence in Theorem 7.4, using the annihilating
polynomial of the actual rational spectrum rather than a product
over all intermediate degrees.

The argument is valid without any decomposition of the Galois
inertia representation into characters. In particular it applies
to the Hodge--Tate modules of the actual nonabelian crystalline
family (at places where the crystalline hypothesis is verified).
When forgetting a coefficient ring, use the union of the labelled
weights of the underlying representation; multiplicities only
affect (3) and (6), not (4) and (5). The label-specific version
applies on any coefficient factor on which the integral module
and operator are already defined. We do not assume an integral
splitting of coefficient embeddings at ramified places.

The cited primary PDF text was inspected at Theorem 1.5,
Theorem 5.6 and the unramified case in §7.1, pp. 25--26;
the web page-image endpoint did not return the corresponding
screenshots. The new algebraic estimates above are independent
of a numerical simulation of Breuil--Kisin modules.

## 4. Effective aggregate estimates in a moving field

Let a number field \(E\) of degree \(D\) vary. At each completion
\(K=E_v\) where the crystalline hypotheses hold, suppose the
relevant spectra lie in one common finite set \(S\) of integers.
A common Tate shift is allowed. Set \(N=|S|\) and suppose all
relevant differences have absolute values at most \(W\ge1\).
Let \(\delta_v=v_p(\mathfrak D_{E_v})\), \(d_v=[E_v:\mathbf Q_p]\).

For selected grades in a finite common set \(T\), \(|T|=H\),
define
\[
 Q(S,T)=\prod_{\substack{s\in S,\ n\in T\\s<n}}(n-s).
\]
By (4), a simultaneous annihilator of the graded torsions in
those grades at \(v\) has valuation at most
\(NH\delta_v+v_p(Q(S,T))\). Multiplying over all finite
primes, with the local degree weights, yields
\[
 \boxed{\quad
 \sum_{p,v\mid p}d_v\,(\text{required exponent})\,\log p
   \le NH\log|\Delta_E|+D\log Q(S,T)
   \le NH(\log|\Delta_E|+D\log W).
 \quad}                                                        \tag{7}
\]
Here the sum can be restricted to the crystalline places.
We used \(\sum_{v\mid p}d_v=D\) and
\(\sum_{p,v\mid p}d_v\delta_v\log p=\log|\Delta_E|\);
these are exactly the local different/discriminant identities.
There is no prime number estimate or loss depending on
congruence precision.

Likewise the simultaneous window projectors for disjoint common
sets \(S_1,S_2\) have total weighted denominator exponent at most
\[
 |S_1||S_2|\log|\Delta_E|
     +D\log\prod_{s\in S_1,t\in S_2}|s-t|.                     \tag{8}
\]
Local subsets of the indicated disjoint common sets only
decrease the bound. Formula (6) provides the corresponding
rank-weighted version if one needs a splitting index.

On the project's scale, if the number of retained grades and
weights, the field degree and log discriminant are polynomial
in \(x\), and \(W\) is bounded by \(b\) times a polynomial in \(x\),
(7) and (8) are polynomial in \(x\) times \(1+\log b\).
They fit the indicated budget \(fa(\log b)^3/(mk)\) whenever
the source scale separation dominates those fixed polynomials.
This pays the **integral Sen filtration and window-splitting
costs just proved**, not the crystalline relation or cup cost.
The source's main/dual weight windows provide candidate sparse
sets for this computation. Tame potentially crystalline
places would need a separate descent-data comparison.

## 5. A limitation of the replacement

The elementary shrinking law alone cannot control the entire
Hodge filtration's colength at sparse weights. To see the precise
obstruction, fix \(R=\mathbf Z_p\), \(\alpha=1\), and
\(M=Re_0\oplus Re_B\), with \(\Theta=\operatorname{diag}(0,B)\)
for \(B>p\). Put \(A=v_p((B-1)!)\) and define
\[
 F_n=
 \begin{cases}
 0&n<0,\\
 p^{A-v_p(n!)}Re_0&0\le n<B,\\
 M&n\ge B.
 \end{cases}
\]
For \(1\le n<B\) we have
\(nF_n=F_{n-1}\), up to a unit, by the factorial identity;
the two endpoints and the constant tail satisfy (1) directly.
The rational weights are precisely \(0,B\).
But the sum of torsion lengths of the grades \(1,\ldots,B-1\)
is \(v_p((B-1)!)\), and \(F_0\) has that same index in its
saturation. Thus the abstract hypotheses allow genuine
linear-width loss even with only two distinct weights.
This is an abstract filtered-module example; it is **not**
a claim of realization by a crystalline Galois lattice.

The effective cup-product estimates in the pinned source
(New/Congruences/Lifting/CupProductBound.lean, CutExponentBounds.lean,
FewLowJumps.lean) need integral lifts with controlled orders at
several Frobenius translates of the Hodge prime, and safe moves
whose pairings remain integral. Neither the existence of the
integral Sen operator nor (7)--(8) by itself supplies those
lifts, their Frobenius compatibility, or a torsion Galois-to-Sen
comparison with controlled loss. This is the exact remaining
bridge. The proposed replacement by sparse resultants should
be used only once that bridge is proved. In particular the
growing-field \(\operatorname{dualDefect}\) and Selmer extraction
budgets remain open.
