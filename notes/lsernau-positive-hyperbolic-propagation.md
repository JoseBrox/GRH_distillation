# Positive-exponent hyperbolic propagation by mixed slices

This chapter continues the
[definite even-rank calculation](lsernau-definite-even-rank-period.md).
For the ordinary Schwartz data it supplies qualitative noncompact convergence,
a uniform-in-character real cone image, the finite line factor, and
equal-rank propagation from a positive definite even-rank bottom. It uses
classical reduction theory and strong approximation, not the quantitative
weighted orbit estimates. Constants in this chapter are allowed to depend
on the fixed field, spaces, and weights. In particular this is not the
sharp open-link estimate or an integral terminal comparison.

Throughout use the actual normalized mixed models, splitting character,
and Haar measures of
[Weil transport](lsernau-nonstandard-weil-transport.md) and
[Weil normalization](lsernau-weil-normalization.md).
Write \(E/F\) for the CM extension, \(S\ne\varnothing\) for the chosen
half of the finite split tame ramification, \(\nu\) for the character of
fixed weights \(\mu_\sigma\), \(\widetilde\nu(a)=\nu(a/\bar a)\), and
\(Q=\prod_{w\in S}q_w\). We write \(L^S(z,\nu)\) for the partial L-value
in the source's base-change convention. A standard row datum has the
value \(\chi^{-1}(\det M)\) when its stacked square matrix \(M\) is
integral invertible, and zero otherwise. Here \(\chi\) denotes the
unit character on the selected half. At the other finite places use
the normalized vacuum.

## 1. Convergence on full-rank finite data

We first give the needed qualitative form of support decay. Let \(X,Y\)
be fixed rational Hermitian spaces, \(r=\dim Y\leq \dim X=n\), and let
the datum on \(\operatorname{Hom}(X,Y)\) be Schwartz, with support at
one selected split place contained in matrices of rank \(r\).
The finite matrix here is the Schrödinger variable on the selected
half, not a simultaneous rational matrix on both halves. Then its
theta kernel is absolutely integrable on the target quotient
\([U(Y)]\), uniformly for the source variable in a compact set and
for the real Schwartz vector in a bounded set of Schwartz
seminorms with fixed finite datum. In fact it decreases faster than
every inverse power of the split torus coordinates on fixed Siegel
sets for that quotient.

Here are details. By the finiteness of class number at an open
compact level, and the rational Siegel-set reduction theorem, we may
work on finitely many sets with a fixed rational minimal parabolic
and compact finite moves. Equivalently apply rational reduction
theory to the group \(\operatorname{Res}_{F/\mathbf Q}U(Y)\);
its center has no rational split part. A fixed rational Witt flag
of length \(s\) has split torus coordinates \(t_1,\ldots,t_s>0\);
the Siegel inequalities are \(t_i/t_{i+1}\ge c\) and
\(t_s\ge c'\) for fixed positive \(c,c'\). Choose the torus to
expand the isotropic flag by \(t_i\) and contract its dual by
\(t_i^{-1}\). The torus can be chosen rational before taking real
points: choose rational dual isotropic frames and a maximal compact
adapted to them. The real Siegel-set factors are \(p a k\), with
\(p\) in a compact subset of the flag parabolic and \(k\) in a compact
group. Rational representatives in the finite union can be moved
into the finite datum by rational invariance; the remaining finite
moves range over a compact set. They preserve the rank support and,
by smoothness at the finite places, give only finitely many data.
The same is true of a compact set of source moves. If \(s=0\) the
quotient is compact and ordinary Schwartz continuity suffices.

In the mixed model along the maximal rational isotropic subspace
\(I\subset Y\), the slice variable \(Z\) consists of \(s\) rows of
length \(n\), with entries in \(\mathbb A_E\). Use the dual isotropic
frames to identify these rows. There is a crucial zero:
\[
       f[Z]=0\quad\text{if the first row of }Z\text{ is zero}.
       \tag{1}
\]
To see this at the selected split pair, the two halves of
\(\operatorname{Hom}(X,Y)\) are a matrix space and its dual.
The part of \(\operatorname{Hom}(X,I)\) on the opposite half
acts by modulations on the selected matrix variable \(B\).
For its first isotropic line these modulations are the linear
forms in the row \(d^*B\), where \(d\ne0\) is the local coordinate
of that isotropic vector at the opposite place. In taking the
mixed model, keep that linear row as a coordinate of the
Schrödinger variable, and Fourier transform the complementary
translation coordinates. This is possible by extending \(d\)
to a basis; the isotropy of \(I\) makes the translation and
modulation coordinates disjoint. Evaluation at zero in the first
mixed row consequently requires \(d^*B=0\). This contradicts
surjectivity of \(B\). The argument is unchanged by any invertible
local source or target move. This proves (1), including after
the partial Fourier transform. In fact only the component
on the specified half of the first row needs to vanish.

The mixed sum runs over \(Z\in E^{s\times n}\). Its finite
support is contained in a single fractional-ideal lattice.
For the compact parabolic factor \(p\), write \(P\) for its
action on \(I\). By the slice covariance in the transport
chapter, its action on the slice at \(Z\) is the slice at
\(P^* Z\), with the determinant multiplier, a unit-modulus
phase, a middle Weil action, and a middle Heisenberg
translation depending on \(Z\). This follows by commuting the
translation defining the slice through \(p\) and applying the
zero-term law. The middle translation is isometric for the
integrable vacuum-coefficient norm, since it translates the
absolute value of the coefficient. The norm of the middle
Weil operator is uniformly bounded on the compact set.
Thus evaluation by the bounded middle theta functional
costs a bounded constant. The matrix \(P^*\) is lower
triangular and its diagonal entries and inverses are bounded
on the compact set. Applying \(a\) next in the slice argument
gives \(a_I^*P^* Z\), where \(a_I=\operatorname{diag}(t_i)\).
The determinant multipliers are bounded by a fixed power of
\(1+t_1\), since all \(t_i\) are bounded below and bounded
above by constant multiples of \(t_1\).

Write \(\|\cdot\|\) for an archimedean Euclidean norm in the
rational slice coordinates. For the surviving lattice points
one has
\[
 \|a_I^*P^*Z\|\gg \|Z\|,\qquad
 \|a_I^*P^*Z\|\gg t_1 .
\]
The first assertion uses the uniformly bounded inverse of
\(P^*\) and the lower bounds on the \(t_i\). For the second,
the first row is a nonzero vector in a fixed lattice by (1)
and is multiplied at every archimedean place by \(t_1\) and
a diagonal scalar of absolute value bounded below. A rational
split torus in the restriction of scalars gives the same
positive real \(t_i\) at all archimedean places; no separate
unbounded place-dependent scaling has been omitted. Bounded
Schwartz seminorms of the moved real vector imply, for every
\(M\), the bound
\[
  \|f[a_I^*P^*Z]\|_{\rm middle}
        \ll_M (1+\|a_I^*P^*Z\|)^{-M}.
\]
Indeed the middle data norm is bounded by finitely many
Schwartz seminorms, as follows from the coherent-state
resolution in the transport chapter. The compact real
Weil actions preserve bounded sets of these seminorms.
Choosing \(M\) large, splitting its exponent between the two
displayed lower bounds and summing the remaining lattice
power gives a bound \(O_A((1+t_1)^{-A})\) for any \(A\),
even after the determinant multiplier. The sum is an
absolute sum of middle theta values. This proves the claimed
decay and uniform boundedness. The quotient has finite Haar
volume, so absolute convergence and continuity of the
integral follow. Compact source radical averages are also
permitted, since they have compact representatives. This
argument uses ordinary Schwartz vectors, not uniform
quantitative estimates for a varying family of fields.

The reduction input is Borel, *Introduction aux groupes
arithmétiques* (1969), Théorème 13.1 (the finite union of rational
translates of a Siegel set; see also Daw--Orr, *Quantitative
reduction theory and unlikely intersections*, IMRN 2022,
Theorem 3.2 and §3.3, where the rational version is stated).
The finite class-number reduction uses Borel's standard finiteness
theorem for reductive adelic double cosets at compact open level.
Both apply to the restriction of scalars of this reductive group.
This avoids needing a uniform estimate on moving short
rational isotropic subspaces. Only qualitative convergence
is concluded.

## 2. A single smooth bump gives the cone image

Let \(W'=W\oplus H\), \(V'=V\oplus H\) have base-adapted
hyperbolic splittings \(A,X\), and put \(n=\dim W\) even,
\(r=\dim V\). Use \(b\ne0\) for the isotropic vector on the
target plane in the source line convention. Let
\(K_\infty\) be the real maximal compact of \(U(V')\),
\(a\in(\mathbb C^\times)^{[F:\mathbf Q]}\), and
\(x=\kappa^{-1}ba\). The orbit of \(b\) under \(U(V')\) is the
nonzero isotropic cone, place by place. Near \(b\) the orbit
map has a smooth section \(s(x)\) with \(s(b)=1\) and
\(s(x)b=x\): this is the local-section theorem for a
transitive smooth Lie group action. The cone is a smooth
embedded real submanifold away from zero (the derivative of
the norm equation there is nonzero). A local smooth
retraction to it extends the section to an ambient
neighborhood. Do this at all archimedean places.

Choose a nonnegative smooth bump \(\beta\) positive at \(b\),
compactly supported in that neighborhood, with
\(\|b_\sigma\|^2/2<\|x_\sigma\|^2<2\|b_\sigma\|^2\)
on its support. Given a lower real Schwartz vector \(v\),
choose a Schwartz vector \(v_B\) on \(\operatorname{Hom}(W,V')\)
whose target zero term is \(v\). Surjectivity of that
zero term follows in the mixed model from evaluation at
zero: tensor with a Schwartz function with the prescribed
nonzero value at zero. In the source mixed model along \(A\)
prescribe the slices of the upstairs real vector by
\[
             v'[x]=\beta(x)\omega_{n,\mu}(1,s(x))v_B.
             \tag{2}
\]
Here the twisted action has target determinant weight
\(n/2-\mu_\sigma\). Extend by zero off the neighborhood.
Formula (2) is a Schwartz function of the mixed variables:
the smooth group action is differentiable on the Schwartz
space, its derivatives being the usual polynomial
differential operators of the oscillator representation,
and the parameter ranges over a compact set. Every
Schwartz seminorm of (2) and of its derivatives is therefore
bounded. The inverse partial Fourier transform gives the
desired \(v'\) in the upstairs Schwartz space.

For \(x=\kappa^{-1}ba\) in the support,
\(\kappa s(x)\) preserves the target line and scales \(b\)
by \(a\). It induces some \(h\) on \(V\). Apply the mixed
zero-term covariance to (2). In the source conventions
the line term of \(\omega_{n+2,\mu}(1,\kappa)v'\) is
\[
 \beta(\kappa^{-1}ba)
 \left(\prod_\sigma (a_\sigma/|a_\sigma|)^{-2\mu_\sigma}\right)
 |a|_E^{n/2}\omega_{n,\mu}(1,h)v.                         \tag{3}
\]
For the phase, the target determinant weight increases by
one on passing from \(n\) to \(n+2\), canceling the extra
splitting-character power in the source slice. On the
remaining \(n\) target-line variables the zero-term Levi
factor is \(\chi(\det)^{-1}\) of the transport chapter:
its absolute multiplier is \(|a|_E^{n/2}\).
Combining its angular factor with the determinant character
of weight \(n/2-\mu_\sigma\) gives the displayed
\(a_\sigma/|a_\sigma|\) exponent \(-2\mu_\sigma\).
These are the line term and real target zero-term conventions
in ConeImage.lean, 330--386; the covariance acts on the actual
normalized slices, so the scalar in the evaluation map cancels.

The positive cone integrand includes
\(\prod_\sigma(a_\sigma/|a_\sigma|)^{2\mu_\sigma}|a|_E^z\).
The angular factors in (3) cancel exactly. After applying
the lower theta period, the action of \(\omega(1,h)\)
is removed by right Haar translation of \([U(V)]\).
We obtain the following equality of **periods**, not of
unaveraged Schwartz vectors:
\[
  I_{\nu}(\operatorname{cone}_z v';g,y)
     = B(z) I_\nu(v;g,y),\quad
  B(z)=\int_{K_\infty}\int
      \beta(\kappa^{-1}ba)|a|_E^{n/2+z}\,d^\times a\,d\kappa.
                                                               \tag{4}
\]
It holds simultaneously for the tame characters of the
fixed weights, the lower standard row data \(y\), and the
lower source points \(g\). The annular support makes the
parameter integral compact, because \(K_\infty\) preserves
the chosen Euclidean norm and
\(\|\kappa_\sigma^{-1}b_\sigma a_\sigma\|
  =\|b_\sigma\||a_\sigma|\). Hence \(B\) is entire by
differentiation under the compact integral and is strictly
positive for real \(z\) (the bump is positive at the identity
parameter). Section 1 justifies interchanging the lower
period and this compact integral. At a fixed real \(z\) we
can divide \(v'\) by \(B(z)\), independently of the character.
In particular there is no separate nonvanishing problem
for the real cone multiplier.

## 3. The finite line calculation

In the two mixed splittings along the planes, order the
source and target frames with the two line coordinates
outside the middle block. In the positive line term,
fix the source slice at \(c b\), and take the target
zero term. In split matrix coordinates the stacked square
matrix of the row datum, on the variables read in this
mixed restriction and partial Fourier transform, has form
\[
          \begin{pmatrix}c&u&0\\0&M&v\\0&0&t\end{pmatrix}.
                                                               \tag{5}
\]
Here \(M\) is the lower stacked square matrix,
\(u\) is the free row on its columns, and the entries
of \(v\) in the prescribed rows are zero, with the
remaining entries free. To check (5), the first
column of the variable map is the prescribed multiple
of the target isotropic vector; the extra fixed rows
of the source datum are composed with the middle
projection, so they vanish on both line columns.
Taking the target zero term sets the opposite isotropic
row to zero on the middle columns. The final corner
\(t\) is Fourier-paired with the conjugate of \(c\).
This gives exactly the block matrix (5); the dual
line term interchanges \(c\) and \(t\). Changes from
the adapted frames to the normalized standard frames
multiply this determinant by a unit and preserve
the integral matrix box. This is the coordinate
calculation in LineGaussSums.lean, 352--443.
In particular \(\det(5)=ct\det M\), and integrality
is componentwise in these coordinates.

Use the source common scalar idele in the mixed model
to write the line variable as that fixed idele times
\(a\). It rescales only the fixed coordinate measure
and its standard lattice. At the selected split place
the free \(u,v\) coordinates integrate out with factor
one, in the volume-one integral-lattice measure.
The final coordinate contributes the elementary Gauss
integral. For a nontrivial tame unit character \(\chi\)
and additive character \(\psi\) of conductor \(O_w\),
\[
 \int_{O_w^\times}\chi(t)^{-1}\psi(dt)\,dt
    =\gamma_w\,1_{\pi_wd\in O_w^\times}\chi(\pi_wd),
 \qquad
 \gamma_w=q_w^{-1}\sum_{t\in k_w^\times}
                          \chi(t)^{-1}\psi(t/\pi_w).
                                                               \tag{6}
\]
If \(d\) is integral the unit-character mean is zero.
If \(v_w(d)<-1\), averaging over the residue cosets of
units gives zero by additive orthogonality. In the
remaining case change variable by the unit \(\pi_w d\).
For the finite Gauss sum its squared absolute value
before the \(q_w^{-1}\) scaling is \(q_w\):
expand the square, substitute one nonzero variable
as a multiple of the other, and use that the sum of
the nontrivial multiplicative character is zero.
Thus \(|\gamma_w|^2=q_w^{-1}\).

At the unselected places the vacuum in the adapted
mixed coordinates is the product of the self-dual
lattice indicators and the lower vacuum, with the
fixed source scale and normalization. Evaluation at
zero and the partial Fourier transform of these
lattice indicators keep precisely the integral
condition for the rescaled line variable. This follows
from the self-dual lattice identity in the transport
chapter; at the selected places (5) and (6) replace
that identity on the changed finite factor.
Collecting the factors, the finite scalar for either
line term is a nonzero fixed normalization times
\(\gamma_S F_\nu(a)\), with
\[
 |\gamma_S|^2=Q^{-1},\qquad
 F_\nu(a)=1_{\text{integral off }S\cup\bar S}
 \prod_{w\in S}
  1_{a_w,\;\pi_w a_{\bar w}\in O_w^\times}
  \chi_w(a_w)^{-1}\chi_w(\pi_w a_{\bar w}).                \tag{7}
\]
Conjugate-place coordinates are read using the conjugation
isomorphism. The frame-determinant phases from (5) have
modulus one and are included in \(\gamma_S\). All remaining
normalization factors are fixed by the spaces, not by \(S\)
or its tame character. In particular both line terms at
zero vanish, though only the positive side is needed below.

For the multiplicative integral put \(c_S\) equal to the
idele with component \(\pi_w\) at the conjugate of each
\(w\in S\) and 1 elsewhere. Then \(F_\nu(a)\) is the
unshifted factor \(F_\nu^0(ac_S)\), and \(|c_S|=Q^{-1}\).
The unshifted factor cancels \(\widetilde\nu\) on the unit
idele group, is supported on units at \(S\cup\bar S\),
and elsewhere imposes integrality. For \(z>1\) the absolute
Euler product converges, and summing over the valuations
off \(S\cup\bar S\) gives
\[
 \int_{\mathbb A_{E,f}^{\times}}F_\nu(a)\widetilde\nu(a)
              |a|^z\,d^\times a
   = \operatorname{vol}(\widehat O_E^\times)
       \widetilde\nu(c_S^{-1})\,Q^z L^S(z,\nu).
                                                               \tag{8}
\]
A further fixed scalar-idele change in the mixed
normalization contributes a character of modulus one
and a fixed positive real norm to the power \(z\).
Together with \(\gamma_S\), the modulus of the line
factor is therefore
\[
                 C_z Q^{z-1/2}|L^S(z,\nu)|,\qquad C_z>0,
                                                               \tag{9}
\]
independent of the tame character. This uses actual
primitive tame data at the selected primes; it does not
extend to a trivial residue character by the same Gauss
formula.

## 4. Positive-exponent constant term for the constructed data

We describe precisely the range in which the above
calculations give the global constant term without any
continuation at \(1\) or reflection across \(1/2\).

Let \(n=\dim W\) be even, \(r=\dim V\le n\),
and \(z=r-n/2+1>1\). Consider the standard row datum
upstairs with the prescribed rows of the lower datum
composed with the middle projection. Use the real
vector constructed in (2). Write \(I'_\nu\) for the
upstairs theta integral, and \(I_\nu\) for the lower one.
Let \(C_A I'_\nu(u,g)\) denote the probability-normalized
constant term along the source plane radical at the
Levi point \((u,g)\). We use \(u=1\), or allow arbitrary
\(u\) if \(r=n\).

First expand the source mixed sum in rational target
vectors. Averaging the central coordinate of the radical
gives zero unless \(h(x,x)=0\), by orthogonality of
additive characters on the adelic quotient (in the
skew coordinate the pairing is the source trace form).
The contribution \(x=0\) is zero: the prescribed rows
annihilate the source isotropic vector, and if the
variable matrix annihilates it as well the stacked
matrix cannot be invertible. This remains true under
target moves. For \(x\ne0\) isotropic, the remaining
radical coordinates translate the middle slice by
\(x y^*\). At \(x=\xi b\) the change \(y\mapsto \xi y^*\)
is an automorphism of the compact additive adelic
quotient (with the Hermitian middle identification).
Its probability measure is preserved. Its mean is
exactly the target mixed zero term following the
source slice at \(\xi b\). This proves the surviving
line-term identity with no variable Jacobian.

Rational Witt extension gives one orbit of nonzero
isotropic lines. Unfold by that orbit, leaving the sum
over \(\xi\in E^\times\) on the reference line.
The line term is invariant under the adelic radical
of the target line stabilizer by the mixed zero-term
law. In its Iwasawa coordinates use the convention
that \(a\) in \(\operatorname{lineLevi}(a,h)\) scales
the reference vector by the inverse of the slice
variable change. The radical vector part has \(r\)
coordinates over \(E\) and its center one coordinate
over \(F\); conjugating by the line Levi gives
determinant modulus \(|a|_E^{-(r+1)}\). Thus the
quotient Iwasawa weight is \(|a|_E^{r+1}\).
All choices of Haar normalization contribute a fixed
positive constant.

For clarity the two dilation factors in this
convention are as follows. In taking the source slice
and then the target zero term the positive line variable
changes from \(\xi\) to \(\xi au\).
The first removed block has \(r+2\) target coordinates;
one is the fixed line coordinate in the second
restriction. The remaining source-line modulus is
\(|u|_E^{r+1}\); the target zero-term inverse dilation
has \(n\) coordinates over \(E\) and modulus
\(|au|_E^{-n/2}\). Equivalently take the determinants
of the two removed isotropic coordinate spaces in
the mixed zero-term law (8) of the transport chapter.
The angular factors combine with the two rank-twisted
characters: the rank increment of two is one power of
\(\upsilon_{U(1)}\), so the remaining factor is
\(\widetilde\nu(au)\). This yields the scalar
\[
 |u|_E^{r+1}\widetilde\nu(au)|au|_E^{-n/2}.
\]
Multiplying by the Iwasawa weight gives exactly
\(\widetilde\nu(au)|au|_E^{r-n/2+1}\).
The statement with arbitrary \(u\) here is used only
when \(r=n\); otherwise the assertion is at \(u=1\).
This is the positive-side Levi identity of
LargeSideConstantTerm.lean, 233--279, in the same
normalization.

The remaining integral over \(E^\times\backslash
\mathbb A_E^\times\), with the sum over \(\xi\),
unfolds to a multiplicative adelic integral; changing
\(a\) to \(au\) removes \(u\). Equations (7)--(8)
and the real cone integrand identify the result with
\[
 C_A I'_\nu(u,g)=
   \lambda_\nu I_\nu(\operatorname{cone}_z v';g,y),
 \qquad
 |\lambda_\nu|=C_z Q^{z-1/2}|L^S(z,\nu)|.                 \tag{10}
\]
The constants are independent of the varying tame
character. Absolute convergence in this computation
is important. The upstairs target integral and the
compact source radical average are integrable by
Section 1, since the finite row datum is supported on
surjective maps to \(V'\). For fixed target point the
mixed rational expansion is absolutely summable by
(6)--(7) of the transport chapter, so grouping its
radical means by rational lines is legitimate.
On the unfolded line quotient the integral of the
absolute sum over \(\xi\) is finite: the finite
factor is bounded by the shifted integral-lattice
indicator with Euler majorant \(\zeta_E(z)\), and the
constructed real slices have compact annular support;
the lower theta kernel is uniformly bounded on its
target quotient by Section 1. Integrate first in the
multiplicative variable and the compact variables
and then use finite volume of the lower quotient.
This proves absolute line unfolding by Tonelli on
that majorant. It does not assert absolute integrability
of every mixed expansion over both full unitary
quotients. No use of conditional Euler products is
needed for \(z>1\).

For constancy below one needs (10) also for arbitrary
upstairs real Schwartz data in equal rank, not just
the compact cone construction. The same proof works:
the norms of the real line terms of
\(\omega(1,\kappa)v'\) are bounded by
\(O_M(\prod_\sigma(1+|a_\sigma|)^{-M})\) for every \(M\),
uniformly on the compact \(\kappa\)-set, with the
necessary lower Schwartz seminorms. This is the
Schwartz bound on the slice followed by restriction
in the target mixed model (the two operations are
partial evaluation and partial Fourier transform
on disjoint remaining variables). Near \(a_\sigma=0\)
these seminorms are bounded. The cone multiplier in
this general expression has absolute value
\(|a|_E^z\), with \(z>1\), so its multiplicative
integral near zero converges at every complex place.
The same lower-quotient bound proves Fubini.
Thus (10), in equal rank \(r=n\ge2\), is independent
of \(u\) for every such Schwartz vector, and not only
for those selected by (2).

## 5. Equal-rank constancy by local coinvariants

There is a shorter way to prove the constancy needed
in the propagation than checking invariance under
several different adelic subgroups. Suppose the two
spaces have equal rank \(N\ge2\) and identical
rank-twisted characters. At a selected split place
the finite square datum is supported in
\(\mathrm{GL}_N(E_w)\). Hold all other factors fixed
and integrate the target variable. By Section 1
the resulting continuous theta integral defines a
linear functional of the local test function
\(\phi\in C_c^\infty(\mathrm{GL}_N(E_w))\).
The split Weil action, with the equal rank and
equal characters, has the form
\[
       \omega(g,h)\phi(B)=c(g)c(h)^{-1}
                                      \phi(h^{-1} B g),
                                                               \tag{11}
\]
where \(c\) is the same scalar character of
\(\mathrm{GL}_N(E_w)\) in both factors (including
the determinant absolute-value exponent).
This follows from the ordinary split matrix action
and its two determinant multipliers. Target Haar
translation implies invariance of the period
functional under the twisted left translation
\(c(h)^{-1}\phi(h^{-1}\cdot)\).

Every such invariant functional is a multiple of
\(\phi\mapsto\int c(B)\phi(B)\,d^\times B\).
To prove this without a distribution theorem, remove
the twist by multiplying the function by \(c\), and
use ordinary left invariance. A compactly supported
locally constant function on the group is a finite
linear combination of translates of indicators of
one common compact open subgroup \(J\). Invariance
fixes its value to be a constant times Haar measure.
For different \(J\)'s use their intersection and
finite coset decomposition to see that this
constant is independent of \(J\). This proves the
claim on all test functions. Unimodularity now
shows invariance under the twisted right translation
\(c(g)\phi(\cdot g)\) as well. Hence the equal-rank
theta integral is right invariant under the entire
source split local group at this place. This argument
does not require any square-integrability of the
output or a spherical Hecke eigenvalue.

Let \(G=U(W')\) and \(F_\nu\) be the resulting
automorphic function. By strong approximation for
the simply connected absolutely almost simple group
\(SU(W')\) off the selected split place, this local
invariance and continuity imply that \(F_\nu\)
factors through the determinant. Explicitly, for
\(s\in SU(W')(\mathbb A_F)\) and \(g\in G(\mathbb A_F)\),
approximate \(s\) outside that place by rational
special unitary elements. Adjust the omitted
component of their products with \(g\) by the
right action of the full local group. The resulting
points tend to \(sg\), and all values equal \(F_\nu(g)\).
Thus \(F_\nu(sg)=F_\nu(g)\). The hypotheses of strong
approximation hold since at that split place
\(SU(W')\) is \(\mathrm{SL}_N\) and is noncompact.
This is the usual strong approximation theorem for
simply connected almost simple groups (the same
input used in the definite period chapter).

A function factoring through the determinant is
unchanged by the source unipotent radical, so equals
its probability constant term there. Every norm-one
adelic determinant is realized by the Levi of the
hyperbolic plane: its determinant is \(u/\bar u\)
(up to the choice of opposite line), and Hilbert 90
gives surjectivity on ideles. At almost all unramified
nonsplit places one can take a unit solution by
adjusting the valuation by a base-field uniformizer;
at split places this assertion is immediate.
Thus constancy of (10) in \(u\), at lower point \(g=1\),
implies constancy on the whole group. In the
application the lower rank is \(n=N-2\ge2\), so
\(z=n/2+1>1\), and the preceding proof covers all
real Schwartz vectors. This argument is also
valid for any fixed character in the stated class.

## 6. Propagation and its scope

Take \(W=V\) of even rank \(n=2d\ge2\), with a
nonzero equal-rank test vector \(v\) whose theta
integral is a constant \(I_\nu(v)\) and whose
normalized squared modulus is independent of the
tame character:
\[
           |I_\nu(v)|^2=A L_*(d,\nu),\qquad A>0.
\]
Use the definite even-rank theorem for the bottom.
Choose (2) and divide by \(B(d+1)\), which is
positive and independent of \(\nu\). By Sections
4--5 the equal-rank integral upstairs is constant,
equals its constant term, and is
\(\lambda_\nu I_\nu(v)\). Therefore
\[
 |I'_\nu(v')|^2=C_{d+1}^2
       Q^{2d+1}|L^S(d+1,\nu)|^2\,|I_\nu(v)|^2
       = A' L_*(d+1,\nu),\quad A'>0.
\]
Here \(L_*(d,\nu)=Q^{d^2}\prod_{j=1}^d|L^S(j,\nu)|^2\);
the exponent is exact, since \((d+1)^2-d^2=2d+1\).
The absolute Euler product for \(d+1>1\) is nonzero.
Induction proves the same statement after any finite
number of base-adapted hyperbolic additions, starting
from a positive definite bottom of even rank at least
two with the weight hypothesis of the definite
period theorem. In particular neither an extra
rank-dependent real nonvanishing assertion nor a
comparison via the zero group is needed in this range.

The rank-zero bottom would require \(z=1\) at the
first addition; the absolute Euler-product argument
above does not cover that endpoint. Nor does it
supply the negative-exponent branch of the general
unequal-rank exchange (that branch needs Poisson
summation and a reflected Tate integral), the
full compatible mixed terminal square, or a
controlled integral norm for the resulting
Schwartz vectors. Those remain separate obligations.
The full-rank support convergence and cone image
are usable independently of these restrictions.

## Source correspondence and references

Pinned source revision
[lsernau/grh-lean@72fead102f663d5c7a407964a13dc0cf9d977207](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src):
* Lib/Weil/DualPair/KernelDecay.lean, 370--468 (support decay);
* New/Determinant/Exchange/ConeImage.lean, 330--453 (cone image);
* Lib/SiegelWeil/Tower/LineGaussSums.lean, 352--527 (finite line);
* Lib/SiegelWeil/Tower/ConstantTerm.lean (line orbit);
* Lib/SiegelWeil/Tower/LargeSideConstantTerm.lean, 233--279,
  390--430, 688--882 (Levi exponent and Tate calculation);
* Lib/SiegelWeil/Tower/FiniteTateIntegral.lean, 133--230 (Euler integral);
* New/Determinant/Exchange/LargeTriple.lean, 387--429 (constancy);
* New/Determinant/Exchange/TheoremForPartners.lean, 745--790
  (hyperbolic propagation).

The ordinary mixed-model input is the already reconstructed transport
chapter. Standard classical inputs retained are Lie-group local
sections, reduction theory (see §1), Witt extension, Haar
disintegration, Hilbert 90, and strong approximation. The rational
Siegel-set reference is also stated in
[Daw and Orr, Theorem 3.2](https://academic.oup.com/imrn/article/2022/20/16138/6322312).
No new formal replay or independent external audit is claimed.
