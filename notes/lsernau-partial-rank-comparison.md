# Partial-rank comparison without a complement or spectral projection

29 November 2026. A different determinant interface has the potential
to eliminate several large proof sections simultaneously. The theorem
below is unconditional linear algebra and the product formula. Its
application to the full chain is **conditional on a new terminal
comparison identity**, not a consequence of the current single-lift
identities. It is an alternative research route, not a replacement of
the present accepted dependencies.

## 1. One common form on the retained span

Let \(V\) be the common source space, \(\Theta_\xi:V\to H_\xi\) the
twisted lifts, and \(G_\xi:T\to H_\xi\) comparison maps with a common
tuple space \(T\). Suppose
\[
            c_\xi G_\xi^*\Theta_\xi=P^\circ                 \tag{A}
\]
with \(c_\xi\ne0\) and fixed \(P^\circ:V\to T\).
It suffices that \(P^\circ\) be injective on the retained span.
For a fixed positive scalar \(\alpha\), put \(U_\xi=\alpha G_\xi G_\xi^*\).
Then
\[
 Q_\xi=\Theta_\xi^* U_\xi\Theta_\xi
       =\alpha|c_\xi|^{-2}(P^\circ)^*P^\circ.
\]
Thus on **any** \(n\)-dimensional span, not just the full space,
\[
 \Delta_1/\Delta_\xi=(|c_\xi|^2/|c_1|^2)^n,\qquad
 \Delta_\xi=\det\left(\langle\Theta_\xi y_i,
                                  U_\xi\Theta_\xi y_j\rangle\right).
                                                               \tag{1}
\]
All these determinants are nonzero positive numbers if \(P^\circ\)
is injective on the span of the \(y_i\).
The same argument works if the \(Q_\xi\)'s are proportional by
a known positive scalar without a factorization (A).

For every selected finite-place twist, suppose local right and left
clearing matrices \(B_v,B'_v\) on these \(n\) vectors have determinant
costs \(a_v,a'_v\) and the cleared **mixed comparison Gram** is integral.
Precisely the needed condition is integrality of
\[
                   c(B'_v)\,(\langle\Theta_\xi y_i,
                         U_\xi\Theta_\xi y_j\rangle)_{ij}\,B_v^t .
\]
This follows if the cleared lifts are integral, the comparison
operator preserves their lattice, and the lattice pairing is integral.
Any additional pairing denominator must be charged; it cannot be
suppressed by the notation. Both sides must use the same local twist.
Taking determinants gives \(\log|\Delta_\xi|_v\le a_v+a'_v\).

At the trivial twist assume finite value coordinates with rational
positive definite Gram matrix \(H\), as in the actual terminal
algebraic-form space. Write \(W=(\Theta_1 y_i)_i\) in these coordinates,
and suppose its squared Gram determinant under every conjugation is
at most \(e^C\). Let \(A\) bound the logarithm of the operator norm of
\(U_1\) at every conjugation in the transported metric. For a complex
automorphism \(\sigma\), put \(\sigma^c=c\sigma c\).
Exterior-power Cauchy--Schwarz gives
\[
 |\sigma\Delta_1|
 =\big|\det((\sigma^c W)^*H(\sigma U_1)(\sigma W))\big|
 \le e^{nA}
  \det((\sigma W)^*H\sigma W)^{1/2}
  \det((\sigma^c W)^*H\sigma^c W)^{1/2}
 \le e^{C+nA}.
\]
Thus \(\Delta_1\) is algebraic by the bounded-conjugate observation
of [the determinant chapter](lsernau-mathematical-extraction-2026-11-26.md),
even if the individual theta coordinates have not yet been proved
algebraic. This mixed identity does not assume that \(\sigma\)
commutes with complex conjugation.

Apply the common-multiplier product formula of that chapter to
(1): if the selected family \((|c_\xi|^2/|c_1|^2)^n\) has combined
height certificate \(B\), then
\[
                 0\le C+nA+I+B,\qquad
              I=\sum_v\omega_v(a_v+a'_v).                   \tag{2}
\]
The usual convention of an arbitrary selected algebraically closed
coefficient realization at each place is allowed, as only the common
determinant and common multiplier enter the product formula.
No projection onto the true-lift range, projected-operator determinant,
or complement to \(y_1,\ldots,y_n\) appears.

In particular, if the actual shortness bound is
\(C\le n(H_0-mR+E_A)\), and a terminal comparison can supply
\(B\le-nH_0+nE_B\), then
\[
                    mR\le E_A+A+E_B+I/n.                    \tag{3}
\]
Unlike the full-rank comparison, there is no missing-rank term
\((D-n)H_0\), and no complement cost.

## 2. Why this could remove the main moment, not merely the complement

On the stipulated filling data the restricted strips give
\(\operatorname{tr}(1-P^*e_0e_1P)_+\le5b^{-9}d_X\).
The positive endomorphism \(P^*e_0e_1P\) has a kernel of
dimension at most that trace, because every zero eigenvalue
contributes one. Therefore the single good-projected source map
has rank \(n\ge(1-5b^{-9})d_X\). If a full source spanning
family of short vectors is given, its images contain \(n\)
independent vectors. In particular a common bound for clearing
that single source list transfers to the retained list by
intersecting its coefficient submodule with the clearing module:
the quotient injects into the original finite-length quotient.

Consequently, a terminal comparison satisfying (A), the integral
mixed pairing condition, and the height budget in (3) would make
the sharp all-group moment unnecessary **for this determinant
route**, provided the single-list clearing cost divided by \(n\)
fits the budget. The restricted moments, which are already
deduced from the weighted link package, would suffice for the
rank input. The original full-rank argument requires the stronger
rank near the target dimension \(D\) because its volume ratio is
known only in rank \(D\).

## 3. Exact relation to the available one-lift data

For one lift the actual gluing construction and its stated
analytic suppliers aim to give (A), precisely with
\(\alpha=g_0h^2\) in
[one-lift comparison](lsernau-one-lift-comparison.md).
There the source's scalar relation yields
\[
       |c_\xi|^2/|c_1|^2=\Gamma_1/\Gamma_\xi ,
\]
where \(\Gamma_\xi\) is the three-exchange Hecke-value product.
Equation (2) is therefore a direct partial-rank comparison in
this situation for vectors with the required integral twisted
single-lift images. In that application false-lift orthogonality
is not needed for the linear algebra or product formula (it
remains necessary for the separate rank-one projected-pairing
height supplier if that is how the Hecke-value heights are proved).

For the actual \(m\)-step determinant, the existing Rallis/exchange
identities give the ratio of **full** Gram determinants, using
products of single-lift Gram determinants on equal-dimension
but distinct comparison spaces. They do not give (A) at the
terminal space. Even proportional comparison forms on each
intermediate space do not automatically compose: the comparison
operators need not commute with the Hecke Gram operators, and
the local integrality currently concerns the final twisted images,
not arbitrary intermediate single-lift images.
Equality of finite Hecke multiplicities does not furnish the
required integral isometries. Introducing spectral projections
to manufacture them would reintroduce the denominators that
this route seeks to avoid.

The [terminal transport criterion](lsernau-terminal-comparator-transport.md) now constructs the exact complex comparator, proves its necessary and sufficient local pairing test, exhibits an obstruction to formal integral composition, and gives a sufficient modified square law. The precise target for this alternative is a direct common
terminal adjoint identity, obtained by assembling the divided
lattice gluing with the actual chain exchanges, with controlled
integral operator, shortness at every conjugation, and a scalar
ratio having the sum of the signed Hecke-value savings.
The available last-path and common-chain identities are candidates
for that construction, but the stated terminal identity and its
height have not been derived. The existing arithmetic proof plan
must therefore retain the all-group main moment, full projection
budget, and complement construction until this stronger
interface is established. This note proves a sufficient condition,
not a new proof of RH or GRH.
