# Split unit-level Bessel mass from positive-type domination

This completes the full conjugacy phase mass at **split places of unit
level**, complementing [positive-level cancellation](lsernau-split-noncompact-phase-mass.md).
It does not prove the frequency-weighted floor estimates, nor the analogous
nonsplit mass. The proof is independent of Cartan shell counts and of the
classification of spherical representations.

## 1. A general induction and positivity lemma

Let \(G\) be a unimodular locally compact totally disconnected group and
\(K\) a compact open subgroup. For the proof normalize Haar measure
by \(\operatorname{vol}K=1\). Let \(U\) be a closed unimodular subgroup
and \(\chi\) a continuous unitary character trivial on \(U\cap K\).
Define
\[
 f_{U,\chi}(uk)=\chi(u)\quad(u\in U,\ k\in K),\qquad f_{U,\chi}=0
 \ \text{off }UK.
\]
It is well-defined and locally constant. Define its compact conjugacy mean
\[
 m_{U,\chi}(g)=\int_K f_{U,\chi}(hgh^{-1})\,dh
             =\int_K f_{U,\chi}(hg)\,dh .
\]
This is \(K\)-bi-invariant, of positive type, and has value 1 at the identity.
Indeed realize unitary induction from \(U\) using functions transforming on
the left by \(\chi\), with norm on \(U\backslash G\). The function \(f_{U,\chi}\)
is a unit vector if the quotient measure is normalized to give the image of \(K\) in \(U\backslash G\) mass one. Unimodularity
ensures the invariant quotient measure exists. Its matrix coefficient under
right translation is exactly the displayed mean. The statement also
follows by integrating the Gram matrix of its right translates.

Write \(f\preceq g\) when \(g-f\) is of positive type. If a
\(K\)-bi-invariant function \(m\) of positive type satisfies
\[
 m(1)=1,\qquad m\preceq C1_K,
\]
then
\[
                    \int_G|m(g)|^2\,dg\le C.                 \tag{1}
\]
To prove this choose any finite list of distinct right \(K\)-cosets
\(x_iK\), including \(K\) itself. The matrix
\(A_{ij}=m(x_i^{-1}x_j)\) satisfies \(0\le A\le C I\), because the
Gram matrix of \(1_K\) on this list is the identity. Hence
\(A^2\le C A\) by the spectral theorem for a finite Hermitian matrix.
Its entry corresponding to the identity gives
\(\sum_i|m(x_i)|^2\le C\). Take the supremum over finite lists.
Every right coset has mass one, so this is (1), including convergence.
No Følner sequence or spherical Plancherel theorem is used.

## 2. Successive Fourier averages in the one-sided hook

Let \(F\) be a nonarchimedean local field, \(\mathcal O\) its integers,
\(q\) its residue size, and \(\psi_0\) an additive character of conductor
\(\mathcal O\). Let \(G=GL_r(F)\), \(K=GL_r(\mathcal O)\).
For \(0\le a\le L<r\) let \(U_a\) be the block unipotent radical of
type \((1^a,r-a)\) and
\[
 \chi_a(u)=\psi_0\left(\sum_{i=1}^{a}u_{i,i+1}\right).
\]
In particular \(U_0=1\). Denote the corresponding positive-type means
by \(m_a\), so \(m_0=1_K\).

The subgroup \(U_{a-1}\) is normal in \(U_a\), and
\[
 U_a=U_{a-1}\rtimes X_a,\qquad
 X_a=\{1+e_a x:x\in F^{r-a}\},
\]
where the row \(x\) uses only columns \(a+1,\ldots,r\).
The old character is invariant under \(X_a\): the commutators
with earlier rows only add entries with chain gap at least two.
For each column \(\lambda\in\mathcal O^{r-a}\) define the
character
\[
 \chi_{a,\lambda}(u'x)=\chi_{a-1}(u')\psi_0(x\lambda),
\]
and its mean \(m_{a,\lambda}\). All are trivial on the respective
integral radical. With probability additive measure on
\(\mathcal O^{r-a}\), Fourier orthogonality gives the exact
pointwise identity
\[
 f_{U_{a-1},\chi_{a-1}}(g)
     =\int_{\mathcal O^{r-a}} f_{U_a,\chi_{a,\lambda}}(g)\,d\lambda.
                                                               \tag{2}
\]
In fact outside \(U_a K\) both sides are zero. Inside, write
\(g=u'xk\). The Fourier integral is the old character times
\(1_{\mathcal O^{r-a}}(x)\). Membership in \(U_{a-1}K\) is
equivalent to integrality of this row: apply the quotient
\(U_a\to X_a\) to \(u'x\) modulo \(U_a\cap K\).
This also proves independence of all chosen representatives.

Conjugation by the integral group of the last \(r-a\) coordinates
normalizes \(U_a\), preserves the old character on \(U_{a-1}\),
and acts transitively on the primitive columns \(\lambda\).
A primitive column extends to an integral basis by a unit pivot,
so the transitivity is valid over every local DVR.
Conjugacy averaging over \(K\) therefore identifies
\(m_{a,\lambda}=m_a\) on the primitive columns, with measure
\(1-q^{-(r-a)}\). Average (2) over \(K\); all integrands have
modulus at most one, so Fubini applies to the two compact integrations.
The remaining integral over nonprimitive columns is a positive-type
function, by integrating its finite Gram matrices. Thus
\[
 (1-q^{-(r-a)})m_a\preceq m_{a-1}.
\]
Inducting from \(a=0\) proves
\[
 m_L\preceq C_{r,L}(q)1_K,\qquad
 C_{r,L}(q)=\prod_{a=1}^L(1-q^{-(r-a)})^{-1}.
\]
Apply (1). The resulting bound on the **entire local group** is
\[
 \boxed{\quad 1\le\int_{GL_r(F)}|m_L(g)|^2\,dg
                  \le\prod_{j=r-L}^{r-1}(1-q^{-j})^{-1}.\quad} \tag{3}
\]
The lower bound is the identity compact coset. The same proof allows
any unit coefficients on the chain, by integral diagonal conjugation.
It even permits some zero coefficients: omit the primitive-orbit
deduction for such a step only if a separate positive-weight Fourier
component can be supplied. We do not need that case here.

## 3. Unit-level root exchange, including the normalization

Use the balanced hook with \(L=2\rho\), \(r=k+L+1\) from
[split positive-level cancellation](lsernau-split-noncompact-phase-mass.md).
The same root exchange works at unit level with a simpler conclusion.
In the notation of that proof let \(\mu_i\) be the character-weighted
Haar distribution on the radical with \(W\) in chain block \(i\),
and \(e_K\) probability Haar on \(K\). With the integral root groups
of volume one, \(\mu_i*e_K\) has density \(f_{U_i,\chi_i}\), since
\(\operatorname{vol}(U_i\cap K)=1\). All dimensions are identical.

In one root exchange \(\mu_i=\mu_{U_0}*\mu_X\) and
\(\mu_{i+1}=\mu_{U_0}*\mu_Y\), using the *common* radical and the
two complementary root groups of that proof. Average the first
compressed distribution \(e_K*\mu_i*e_K\) by conjugation by
\(Y(\mathcal O)\subset K\). It is unchanged, and the perfect
commutator pairing with the conductor-\(\mathcal O\) character
cuts the \(X(F)\) integral down exactly to \(X(\mathcal O)\).
That root group is inside \(K\), so its probability Haar
convolution is absorbed into \(e_K\). Similarly average the
second distribution by \(X(\mathcal O)\), cutting \(Y\) to its
integral group. Both compressed distributions therefore equal
\[
                        e_K*\mu_{U_0}*e_K .
\]
All distribution calculations are justified against compactly
supported locally constant test functions: the parametrizations
\(U_0\times X\) and \(U_0\times Y\) of the corresponding closed
unipotent groups are homeomorphisms, and the \(K\) factors and
averaging groups are compact. Thus integrations of the test
function have compact support in the root coordinates before
Fubini is applied. These are the same commutator and invariant
Haar identities as in the positive-level proof, with \(j=0\);
no nontrivial finite central character is needed at this level.

It follows that the balanced hook conjugacy mean equals the
one-sided mean of Section 2. In particular (3) applies to the
actual split unit-level phase with \(r-L=k+1\).

## 4. Numerical effect and product normalization

At unit level the intermediate group is \(K\) itself. If the
source group measure assigns \(K\) volume \(v_K\), its
unnormalized conjugacy mass is
\[
 {\cal M}(K)=v_K^3\int_G|m_L(g)|^2\,dg
             \le v_K^3 C_{r,L}(q),
\]
where the integral on the right uses the probability normalization
of \(K\). This includes the cube of the actual volume; one must
not substitute probability Haar in just one factor of the source
mass. In the source floor-0 normalization the mass divided by
\(\operatorname{vol}Z\,\operatorname{vol}K(g)\) is consequently
at most \(v_K C_{r,L}(q)\) at this place.

For \(k\ge2,\ L\ge1\),
\[
 \log C_{r,L}(q)\le 2\sum_{j\ge k+1}q^{-j}
                          \le4 q^{-k-1}.
\]
For a number field of degree \(2f\), at most \(f\) split pairs
lie over any rational prime, and the residue size is at least that
prime. Hence at every finite set of split unit-level places
\[
 \sum_v\log C_{r,L}(q_v)\le4f\sum_{n\ge2}n^{-k-1}
                              \le 8f\,2^{-k}.
\]
The last comparison follows from the decreasing-function integral
test. This estimate is independent of the chosen set of places.
On the actual scale range \(f\le b\), \(2^{-\rho}\le b^{-6}\),
\(k\ge2\rho+10\), the logarithmic error is at most
\(8b\,2^{-2\rho-10}\le b^{-11}/128\).
Combine this with the already proved split positive-level
mass, and retain the separate source volume factors.
The frequency-weighted floor terms are not positive-type averages
of this unweighted form, and this argument does not estimate them.

At nonsplit places the successive quotients in the isotropic flag
radical are Heisenberg groups rather than the additive row groups
used in (2). The characters trivial on their noncompact center
cannot simply be assigned positive mass in a Fourier decomposition
of a compact-open subgroup indicator. Thus a direct nonsplit
extension of this proof requires another idea.

Source: pinned revision
[72fead102f663d5c7a407964a13dc0cf9d977207](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src),
New/Spanning/Frames/BesselVector.lean (phase and mass),
MainTerm/FiniteSieveSystem.lean (full-group mass normalization).
The only classical facts used are invariant quotient Haar measure
for unimodular groups, Fourier orthogonality of a compact open
additive subgroup, and finite Hermitian matrix calculus.
This is a new ordinary proof for the split unit-level input,
not a Lean replay or proof of the full open-link energy.
