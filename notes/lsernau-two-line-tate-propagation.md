# The two line models and the remaining Tate exponents

This completes the qualitative **one-plane constant-term** calculation
of [positive hyperbolic propagation](lsernau-positive-hyperbolic-propagation.md)
at the remaining integral exponents. In particular it handles the
rank-zero bottom of the equal-rank period tower. The earlier finite
line calculation and full-rank support decay are used as proved
there. The argument does not prove the initial large-triple identity,
the mixed terminal squares, or quantitative integral bounds for the
real vectors.

## 1. One common quotient, two opposite polarizations

Use the notation of the propagation chapter:
\(W'=W\oplus H_A,\ V'=V\oplus H_B\).
Write \(A,A^*\) and \(B,B^*\) for the two pairs of dual
isotropic lines. The Hom form on a rank-one tensor is
the product of the target form and the inverse source
form. Thus
\[
  D=\operatorname{Hom}(W\oplus A^*,B)
        \oplus\operatorname{Hom}(A^*,V)
\]
is totally isotropic. Its opposite space is
\(\operatorname{Hom}(W\oplus A,B^*)\oplus
\operatorname{Hom}(A,V)\).
They pair perfectly, by the two dual-plane pairings
and the nondegeneracy of the middle forms. Their
orthogonal complement is
\[
  \operatorname{Hom}(W,V)\ \perp\
       \big(\operatorname{Hom}(A,B)\oplus
                  \operatorname{Hom}(A^*,B^*)\big).
\]
The last summand is one hyperbolic plane, with
isotropic lines dual to one another.

Both source line operators are the common zero
term along \(D\), followed by slicing in the
remaining plane. In the positive model translate
in \(\operatorname{Hom}(A,B)\) and average in its
dual; in the other model exchange those roles.
Indeed the source slice averages
\(\operatorname{Hom}(A^*,V')\) and the target
zero term averages \(\operatorname{Hom}(W,B)\);
after restricting to the other order the two
averaged spaces still contain \(D\), with just the
opposite remaining plane line. This assertion can
also be checked by listing the individual Hom
summands: in the first order the extra line is
\(\operatorname{Hom}(A^*,B^*)\), and in the
second it is \(\operatorname{Hom}(A,B)\).
The translation vector is the stated remaining
dual line in each case. The common quotient is
therefore the same and all the zero terms are
probability means. Fubini for the means on
orthogonal additive isotropic spaces proves the
composition identity; no measure factor occurs.

Let \(\mathcal F_\pm(b;h,\kappa,g)\) denote the
lower theta value of the two line terms at \(b\),
after the compact target move \(\kappa\) upstairs
and the lower \((g,h)\) move. By the mixed
summation formula in
[Weil transport](lsernau-nonstandard-weil-transport.md),
the two sums over \(b\in E\) both give the theta
value of the common zero term on the remaining
hyperbolic plane. This is precisely Poisson
summation in its two polarizations, with the
source measures. It proves equality of the sums,
not equality of the individual line terms.

For the scaled identity the source Levi acts on
\(A\) by \(u\); the target line Levi with
parameter \(a\) acts on \(B\) by \(a^{-1}\).
Let \(n=\dim W\) be even, \(r=\dim V\), and
\(\alpha=\nu^{-1}\upsilon_{U(1)}^{n/2}\).
The twist on the upstairs pair is
\(\alpha\upsilon_{U(1)}\). Write
\(\alpha_m=\alpha^{BC}\upsilon^{-m}\) for its
space character in rank \(m\). The rank-\(n\)
space character is \(\widetilde\nu^{-1}\).

We record the exact multipliers, including the
order of taking the two zero terms. By the
mixed Levi law of the transport chapter (or
simply the determinant in the indicated removed
coordinate space), the positive-order factors
are
\[
 \big((\alpha\upsilon_{U(1)})_{r+2}(u)\big)^{-1}
                  |u|^{(r+2)/2}
 \quad\text{and}\quad
       \alpha_n(a)^{-1}|a|^{-n/2}.
\]
In the opposite order they are
\[
 \big((\alpha\upsilon_{U(1)})_{n+2}(a)\big)^{-1}
                  |a|^{-(n+2)/2}
 \quad\text{and}\quad
       \alpha_r(u)^{-1}|u|^{r/2}.
\]
The base change of \(\upsilon_{U(1)}\) is
\(\upsilon^2\). Thus if \(u=1\), or if \(r=n\),
the products are respectively
\[
 |u|^{r+1}\widetilde\nu(au)|au|^{-n/2},
 \qquad
 |u|^{r+1}\widetilde\nu(au)|au|^{-(n+2)/2}.
                                                        \tag{1}
\]
The line arguments change to \(\xi au\) and
\(\xi\overline{au}^{-1}\), respectively, by the
rank-one Hom action. This gives a direct check
of the scalar in §4 of the propagation chapter
and of its opposite-order counterpart.

Take \(u=1\) and apply the equal mixed sums to
the datum moved by the Levi parameter \(a\).
Cancel the common factors in (1). By the
primitive tame Gauss calculation of the
propagation chapter both terms at zero vanish.
It follows that
\[
 |a|\sum_{\xi\in E^\times}\mathcal F_+(\xi a;h,\kappa,g)
   =\sum_{\xi\in E^\times}
           \mathcal F_-(\xi\bar a^{-1};h,\kappa,g).
                                                        \tag{2}
\]
There is no constant on the right, since the
two mixed sums evaluate the same normalized
theta functional on the common quotient.
In particular one need not separately compute
a Fourier-transform phase in the scalar model.

## 2. Entire continuation with the zero terms removed

Let \([A]=E^\times\backslash\mathbb A_E^\times\)
and use the fixed quotient Haar measure. Put
\[
 Z_\pm(s)=
   \int_{[A]}\int_{[U(V)]}\int_{K}
     \widetilde\nu(a)|a|^s
       \sum_{\xi\ne0}\mathcal F_\pm(\xi a;h,\kappa,g)
                   \,d\kappa\,dh\,d^\times a .
                                                        \tag{3}
\]
The absolute value of the integral is controlled
for \(\Re(s)>1\), by unfolding the sum over \(\xi\):
both line data factor by the finite line factor
of §3 of the propagation chapter, with the
appropriate fixed nonzero vacuum multiplier.
The absolute finite integral has the majorant
of the absolute Euler product; the real line
term is Schwartz in the line coordinate, in
every lower Schwartz seminorm, uniformly for
compact \(\kappa\). Full-rank support decay
bounds the lower theta value uniformly on
\([U(V)]\) by these seminorms, with \(g\)
fixed. The real Mellin integral converges
for every \(\Re(s)>0\).
The lower quotient has finite volume.
In rank zero the lower theta value is just
evaluation on the zero-dimensional space,
so the same assertion holds with no decay
estimate needed.

There is a simple way to avoid any new
uniform estimate on the idele-class quotient.
On \(|a|\ge1\) and a compact complex strip
choose a real \(s_0>\max(1,\sup\Re(s)+1)\).
The absolute sum with exponent \(s_0\) is
integrable by the preceding unfolding.
It dominates the integrand and all of its
derivatives of any fixed order in \(s\)
on the strip: \((\log |a|)^j\ll_j |a|\)
for \(|a|\ge1\). On the complementary set
\(|a|<1\), apply (2) to the summed expression
and substitute \(a\mapsto\bar a^{-1}\).
Haar measure on the idele-class group is
preserved by this involution, its norm is
inverted, and
\(\widetilde\nu(\bar a^{-1})=\widetilde\nu(a)\).
The second half of the integral becomes
the integral on \(|a|>1\) of the opposite
model with exponent \(1-s\). The same
majorant applies there. Hence the summed
integrals (3) are entire and satisfy
\[
                         Z_+(s)=Z_-(1-s).
                                                        \tag{4}
\]
In this argument, outside the initial right
half-plane it is the **summed** integrand
which is absolutely integrable; we do not
replace it by the sum of the absolute
values of all individual rational line
terms. For the unfolding of the constant
term, group by rational lines first. Their
orbit sum is absolutely integrable by
the integrability of the summed integrand
on the line-stabilizer quotient, now
proved for all real exponents.

For \(\Re(s)>1\), finite Euler integration
of either line model gives the factor
computed in §3 of the propagation chapter:
a fixed nonzero normalization times
\(\widetilde\nu(c_S^{-1}) Q^s\gamma_S
L^S(s,\nu)\), with the fixed scalar-idele
shift understood. The real factor is
the lower theta period of the cone or
dual cone at \(s\). In \(\Re(s)>0\) its
integral is holomorphic, by the Schwartz
bound at infinity and boundedness near
zero, with \(|a|^{\Re(s)}\) in
multiplicative measure. The same
bounds allow integration of every
fixed Schwartz seminorm. Thus the cone
itself remains an ordinary real Schwartz
vector. Since \(\nu\) has nonzero
angular infinity type, its base-change
Hecke L-function is holomorphic at 1.
The classical degree-one continuation
and nonvanishing at 1 used in the
definite period chapter apply here.
The finite Euler identity therefore
extends to \(s=1\) by holomorphy (or
continuity from the right). This does
not claim absolute convergence of the
unsummed finite Euler integral at 1.

## 3. Constant term at every integral exponent

The center integration, elimination of the zero
vector, rational isotropic-line orbit, and
Iwasawa density in §4 of the propagation chapter
are independent of \(s\). By (1) their actual
constant-term integral is a fixed nonzero
normalization times \(Z_+(s_*)\), where
\[
                         s_*=r-n/2+1.
\]
We use arbitrary \(u\) only in equal rank, as
in (1). Its change of variable \(a\mapsto au\)
removes \(u\) on the idele-class quotient.
The convergence justification at \(s_*\)
is now that of §2. For every integer \(s_*\)
at least one of \(s_*\) and \(1-s_*\)
is an integer \(j\ge1\).
Evaluate directly if \(s_*=j\), and use
(4) if \(1-s_*=j\).
Consequently
\[
 C_A I'_\nu(u,g)=\lambda_\nu
    \begin{cases}
       I_\nu(\operatorname{cone}_{j}v';g,y),&s_*=j,\\
       I_\nu(\operatorname{dualCone}_{j}v';g,y),&1-s_*=j,
    \end{cases}
 \quad
 |\lambda_\nu|=C_j Q^{j-1/2}|L^S(j,\nu)|,\quad C_j>0.
                                                        \tag{5}
\]
Here the finite and archimedean normalizations
are exactly the two line models of the
propagation chapter; the fixed factor \(C_j\)
may differ between the two branches. It
does not depend on the tame character.
All the hypotheses of that chapter on
adapted splittings, the common finite row
datum, and the selected nonempty split
ramification are retained. The nonzero
scalar in (5) follows from the Euler
product for \(j>1\) and the already
used Hecke nonvanishing at \(j=1\).
This is a qualitative period identity,
not a bound on the integral size of
the input or output Schwartz vectors.

## 4. Consequences for equal-rank periods

For the rank-zero bottom \(W=V=0\) take the
nonzero normalized scalar on the zero-dimensional
oscillator representation. Its theta value
and quotient measure are fixed and nonzero.
The cone construction (2)--(4) of the
propagation chapter works also with \(n=0\):
the lower zero term is evaluation in a
zero-dimensional space, and the bump on
the target nonzero isotropic cone still
has positive Mellin integral at \(1\).
Now use (5) with \(j=1\), then the
equal-rank constancy argument of §5 of
the propagation chapter. That argument
uses rank \(N=2\) upstairs, so strong
approximation still applies. The
constant term no longer requires
\(n\ge2\), because the endpoint
\(s_*=1\) has just been proved.
This supplies the nonzero equal-rank
period in rank two with signature
\((1,1)\), even from rank zero.

At every further adapted plane addition,
the normalized squared modulus is
multiplied by \(Q^{2d+1}|L^S(d+1,\nu)|^2\)
times a fixed positive scalar, with
\(2d\) the rank below. Thus the
induction of §6 of the propagation
chapter applies starting from any
positive definite even-rank bottom
(including zero). For the signatures
of the source with \(2k\) positive
definite middle coordinates and \(q\)
hyperbolic planes, the equal-rank
period has the required nonzero
normalized modulus whenever the
bottom weight condition \(\mu_\sigma\ge k\)
holds, with positive \(\mu_\sigma\).
For \(k=0\) this uses the rank-zero
construction just given. The adapted
splittings and common pointed-space
transport are the ones already fixed
in the transport chapter.

This closes the qualitative hyperbolic
propagation and the two constant-term
branches. To obtain the full exchange
theorem on the actual higher-rank
chain one must still establish the
initial large-triple exchange, the
small-side companion identity and
their application to the required
mixed square. Qualitative existence
of these real vectors does not
supply their integral comparison
or norm estimates.

## Source correspondence

The source is the pinned
[lsernau/grh-lean revision](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src).
LineTerms.lean, 65--276 gives the two
line models, Levi multipliers and
common quotient. RealConeIntegral.lean,
59--76 defines the two real cones.
LargeSideConstantTerm.lean, 280--365
and 607--882 gives the reflected
Tate integral and endpoint formula.
Here the absolute majorants in the
right half-plane, the common mixed
sum, and the split into \(|a|\ge1\)
and \(|a|<1\) replace the longer
continuation argument. The classical
Hecke input is the degree-one
functional equation, continuation
and nonvanishing on \(\Re(s)=1\)
for nontrivial angular-type characters
already cited in the rank-two
and definite even-rank period notes.
No new independent audit or Lean
replay is claimed.
