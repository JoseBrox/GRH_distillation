# The sole sharp open-link energy obligation

29 November 2026. This is a deduction on the same admissible filling data,
with the hypotheses of [single-link energy](lsernau-single-link-energy-frontier.md).
It does not independently establish the preceding orbit and cut package.
In particular it removes the terminal-fixer estimate as a separate task.

Use the notation of that chapter: \(t=kf,\ I=|R|d_X,\ D=D_{\rm main}\),
\(S=b^{6k}\), \(b\ge1000\), \(D\ge b^{11t}I\), \(M\le b^{23}\),
\(p_0\ge b^{10}\), \(t\ge40,\ k\ge1000\). Put
\[
             \beta(s)=\|P^*\rho(s)P\|_{\rm HS}^2 .
\]
This is of positive type, by the Gram representation in
[positive-type moment](lsernau-positive-type-moment.md), Section 2.
In particular \(\beta(s)\le\beta(1)\). The restricted strips already
give \(\|P^*P-1\|_{\rm HS}\le3b^{-20}\sqrt{d_X}\), so
\(\beta(1)\le(1+3b^{-20})^2d_X\le2d_X\).

## 1. Terminal fixer, without any further local-density estimate

Let \(H\) fix one prescribed nonzero frame vector or frame covector at
each of the \(f\) chosen places above \(p_0\). In the covector case
use the frame at the conjugate place. Each condition gives a meeting
place, and hence \(z(s)\ge p_0^f\) for \(s\in H\). Do not use the stronger
two-half estimate \(p_0^{2f}\) from the restricted strips.

All reductions of integral scalars times \(R\) together have at most
\(M^f|R|\) elements (overcount the independent residue scalars).
Their total \(\beta\)-mass is at most \(2M^fI\). With
\(T_*=S^{-f}D=b^{-6t}D\), the rank and level inequalities give
\[
                 8M^fI\le b^{5t}I\le T_*.
\]
Indeed \(8b^{23f}\le b^{5kf}\). On the complement of the scalar cosets
in \(H\), the full matrix equals the non-Bessel part; the reduction
condition of the single-link theorem is satisfied. Its (17) gives
\[
    L(H\setminus\text{scalar cosets})
        \le (b^{2f}/p_0^f)^kD\le b^{-8t}D\le T_*/8.
\]
By (20) of that theorem, the square root of the mass here is at most
\(\sqrt{T_*/8}+(b^{-t/2}+b^{-20})\sqrt I\).
The second term has square at most \(4b^{-40}I\le T_*/8\).
Using \((x+y)^2\le2x^2+2y^2\), the mass here is at most \(T_*/2\).
Adding the scalar contribution proves
\[
                  \sum_{s\in H}\beta(s)\le S^{-f}D.
\]
This is the terminal-fixer supplier of MomentBounds.lean, 202ff.
It uses only the already needed meet estimate, not the sharp
open-cell main term.

## 2. What must actually be proved for the main term

For a partial fixer \(H_J\) on \(a=|J|\le f\) places put
\(T_J=S^{-a}D\), so \(T_J\ge b^{5t}I\). Let \(O\) be the source
open set (all specified proper leading minors nonzero at some
chosen place above \(p_0\)). It avoids the scalar cosets, since
the first isotropic Gram entry vanishes on every scalar coset.

The single remaining sharp moment hypothesis is
\[
                 L(H_J\cap O)\le(1+b^{-4})T_J.                \tag{S}
\]
Here \(L\) is the same normalized *same-link cut energy* (16);
there is no mixed-link or full-kernel term in (S).
Indeed (20) implies
\[
 \left(\sum_{H_J\cap O}\beta\right)^{1/2}
 \le \sqrt{(1+b^{-4})T_J}+2b^{-20}\sqrt I
 \le (1+b^{-4})\sqrt{T_J}.
\]
The last step uses \(\sqrt{1+x}\le1+x/2\) and
\(2b^{-20}\le b^{-4}/2\). The maximal-fixer argument in the
positive-type chapter then applies, with its sharper constant,
to conclude
\[
                     \sum_s\beta(s)\le (1+3b^{-4})D .
\]
Together with (24) of the single-link chapter this gives the
two scalar moment bounds needed by the original spanning deduction
(at its stated admissible parameters). It does not construct
the filling datum or prove its norm normalization.

Thus, conditional on the earlier return, orbit, cut, counting and
zero-term package, there is no remaining *independent* terminal-fixer,
non-open-moment, mixed-link or good-source calculation. The outstanding
sharp analytic moment supplier is precisely (S). The finite compact
averages in [elementary root exchange](lsernau-finite-root-exchange-and-compact-mass.md)
are new progress on one part of its local input, not a proof of (S).
The noncompact local tail, floor recursion/frequency estimates,
and the matching global Poisson/Siegel averaging still need to be
supplied or replaced.

Source: pinned New/Spanning/Unfolding/MomentBounds.lean, 113--307,
330--499ff., and New/Spanning/MainTerm/EnergyEstimate.lean.
No new Lean replay or assertion of the open-link theorem is made.
