# Integral descent of relation cocycles from one inertia projector

This supplies a new effective alternative for the actual relation-cocycle colength used in the tied-row argument. Unlike the previous sparse algebraic-inertia bound it works with nontrivial target lattices, and can even allow noncommutative inertia if a common projector is available. The projector hypothesis is not proved for the full growing crystalline family. This does not claim an effective bound on every modular cup test in dualDefect.

## 1. An integral group-ring theorem

Let \(K/\mathbf Q_p\) be finite, \(G=G_K\), \(I\) its inertia, and \(O\) a coefficient DVR with uniformizer \(\varpi\). Let \(T\) and a finite auxiliary family \(U_j\) be finite free continuous \(O[G]\)-lattices. Include \(T\) in the family, or assume it satisfies every integral group-ring relation of the family. Write \(T_n=T/\varpi^nT\).

Suppose an element \(A\in O[I]\) of the ordinary group ring (finite sums) has augmentation \(D\ne0\) and acts on each \(U_j\otimes\operatorname{Frac}(O)\), and on \(T\otimes\operatorname{Frac}(O)\), as \(D\) times a projection onto the inertia-invariants that commutes with \(G\). No integral splitting is assumed. The projection is allowed to be different in different representations.

Let \(c:G\to T_n\) be a continuous cocycle satisfying every integral relation among the tuples \((U_j(g)-1)_j\). Then
\[
                  D[c]\in\operatorname{red} H_f^1(K,T).
                                                               \tag{1}
\]
Here \(H_f^1\) is the inverse image of the rational crystalline local condition. In fact (1) is the reduction of an unramified cocycle on \(T\).

Proof: on the extension \(E_c=T_n\oplus O/\varpi^n\) write
\(g(t,z)=(gt+zc(g),z)\). If \(B=\sum b_g g\in O[G]\)
has augmentation zero and annihilates all \(U_j\), its upper-right block on \(E_c\) is \(\sum b_g c(g)=0\), by the defining relation on \(c\); its other blocks vanish by the target hypothesis and augmentation. Thus \(B\) annihilates \(E_c\). In particular
\((h-1)A\) for \(h\in I\), and \(gA-Ag\) for \(g\in G\),
annihilate \(E_c\): the asserted rational identities hold integrally on the torsion-free family, and these elements have augmentation zero. Therefore \(A\) has invariant image under \(I\) on \(E_c\) and commutes with \(G\) there.

Write \(A(0,1)=(w,D)\). For every \(g\) we have the exact identity in \(T_n\)
\[
                 D c(g)+(g-1)w=A_Tc(g).                    \tag{2}
\]
Indeed both sides are the first component of \((g-1)A(0,1)\). The right side is a cocycle, since \(A_T\) commutes with \(G\), and vanishes on \(I\). Its values belong to the image of \(T^I/\varpi^n T^I\): \(A_T\) is integral and its rational image is in the invariants. Also \(T^I\) is saturated, so this quotient injects into \(T_n\). Thus the right side is an unramified cocycle with values in this fixed invariant lattice modulo \(\varpi^n\). It lifts to an integral unramified cocycle. Explicitly \(G/I=\widehat{\mathbf Z}\); choose an integral lift of its Frobenius value and use geometric sums on the integer powers. For each finite quotient of \(T^I\) the resulting cocycle factors through a finite quotient of \(\widehat{\mathbf Z}\) (take a multiple of the order of Frobenius on the finite module and then its additive exponent). These compatible reductions give the continuous integral cocycle. The rational representation of \(T^I\) is unramified, and an extension of unramified representations is unramified and crystalline. Its image in \(T\) is an \(H_f^1\)-class by functoriality. The coboundary in (2) also lifts integrally. This proves (1).

This argument is important because there is **no second factor of \(D\)** for lifting the residual inertia-invariants. Merely splitting the cocycle on inertia and then lifting those invariants would give an unnecessary squared cost.

The cohomological cap of [uniform inertia relations](lsernau-uniform-inertia-relations.md), §1 now gives the normalized colength bound
\[
   \ell_p(R_n/(R_n\cap\operatorname{red} Z_f(T)))
       \le (d_f+\operatorname{rank}_O T)\,v_p(D),           \tag{3}
\]
where \(d_f=\dim_{\operatorname{Frac}(O)}H^1(K,T_F)/H_f^1(K,T_F)\).
Indeed the obstruction injects into the \(D\)-torsion of the quotient of finite cohomology by the crystalline reductions; its free cohomology part costs \(d_f v_p(D)\) and its \(H^2\) torsion part costs at most \(\operatorname{rank}T\cdot v_p(D)\) by local Tate duality. A sharper length follows by retaining the actual \(H^2\) Smith factors. For trivial \(T\) this theorem also gives an exponent bound on the whole inertia restriction, rather than separate bounds on deep generators.

## 2. A single element of inertia can supply the projector

If some \(\gamma\in I\) has, in every rational member of the family, generalized 1-eigenspace equal to the inertia-fixed subspace, and acts semisimply there, let \(P(X)\in O[X]\) annihilate all other primary components of the matrices \(U_j(\gamma)\), with \(P(1)\ne0\). Then \(A=P(\gamma)\) satisfies §1, provided the resulting complementary projection is \(G\)-equivariant. This last assertion holds, for example, if the rational inertia representation is semisimple: its trivial isotypic summand and the sum of all nontrivial simple summands are both canonical, and are preserved by conjugation by \(G\). No assumption that the nontrivial simple modules have dimension one is needed in this criterion.

Alternatively, for a family whose rational inertia restrictions are direct sums of a common finite set of characters \(\chi_s\), including possibly the trivial character, select \(\gamma_s\in I\) with \(\chi_s(\gamma_s)\ne1\) for each nontrivial \(s\). Then take
\[
 A=\prod_{s\ne0}(\gamma_s-\chi_s(\gamma_s)),\qquad
 D=\prod_{s\ne0}(1-\chi_s(\gamma_s)).
\]
The product can be taken in any fixed order; on each rational summand it acts diagonally and kills the nontrivial summands, while on the trivial summand it acts by \(D\). The isotypic projection commutes with \(G\), as just explained. This proves (1)--(3) for arbitrary stable lattices in these representations and arbitrary multiplicities, with no denominator from splitting those lattices.

## 3. Sparse labelled spectra over moving local fields

Apply the construction of [labelled algebraic inertia](lsernau-labelled-algebraic-inertia-budget.md) with its hypotheses on the local field, characters, and coefficient embeddings. Use just **one** of the good integral basis vectors \(x_i\) constructed there, and take \(\gamma\) with reciprocity value \(\omega\exp(p^a x_i)\). Its eigenvalues \(\lambda_{s,i}\) differ from 1 for every nonzero labelled vector \(s\). The polynomial with these eigenvalues as roots, without the extra root 1, has
\[
 v_p(D)\le \sum_{s\in\mathcal S_p}
       \big(a+J+1+\delta_K+v_p(g_s)\big).                   \tag{4}
\]
This follows from the trace-dual-basis estimate and the finite union bound in that chapter. It needs no separate loss for generators of the torsion part of \(O_K^\times\): equation (2) holds for every inertia element. In the trivial target case it bounds the ramified obstruction by the same exponent, multiplied by its cohomological generator count; in the nontrivial target case (3) is a new extension.

For a fixed field \(E\) of degree \(D_E\), targets of ranks at most \(R\), and the sparse local sets of the previous labelled-inertia theorem, for potentially crystalline targets the Bloch–Kato dimension formula gives \(\dim H_f^1\ge\dim H^0\). The local Euler characteristic and Tate duality therefore give \(d_f+\operatorname{rank}T\le ([K:\mathbf Q_p]+2)\operatorname{rank}T\le 3[K:\mathbf Q_p]R\). If the common set of nonzero total weights has size \(H\) and absolute bound \(B\), and the local sets have size at most \(N\) and coordinate bound \(W\), then summing (3)--(4) yields, for one target,
\[
 3R\left[
 D_E N(1+2H\sqrt B)
       (4\log(B+2)+\log(2N)+\log W)
       +N\log|\Delta_E|
       \right].                                          \tag{5}
\]
The proof is the divisor count and different sum in the cited chapter; the former separate finite-unit-quotient term is unnecessary. The same bound sums over target ranks instead of counting targets separately. The normalization is independent of coefficient ramification because the valuations are \(v_p(p)=1\) throughout.

This is an effective growing-field bound on the actual relation-defined local obstruction, conditional on the specified rational inertia description. The proof does not require the auxiliary family to consist of unramified twists of a fixed Galois representation.

## 4. Boundary for the actual source

The original main summand and the enlarged family in RibetElement.lean are potentially crystalline, but their inertia actions need not be sums of algebraic characters. The existence of a common projector onto inertia invariants, with the valuations in (4), is not a consequence of their Hodge--Tate spectra. Even for a fixed semisimple nonabelian group a torus element may have extra fixed vectors not fixed by the whole group. Nor is the crystalline cup-defect class defined using only relation-respecting cocycles: arbitrary pushouts of crystalline extensions need not have semisimple inertia. We therefore apply the theorem directly to relation colength when its projector hypothesis can be verified; we do not claim a uniform bound on the larger dualDefect from it.

The remaining growing-field problem is to produce a comparable effective integral projector or to establish the source's full crystalline cup exponent on the actual nonabelian families. The present theorem shows precisely what a one-projector certificate would suffice to prove. It does not assert such a certificate, or the final signed denominator budget.

Source: pinned New/Congruences/FirstOrder/RibetElement.lean (actual auxiliary family and tied lengths); New/Congruences/LocalLoss/Basic.lean and CrystallineDefect.lean (relation and defect conditions). The proof here uses only finite group-ring relations, the elementary unramified cohomology calculation, and the same local Tate duality used by the earlier integral separator chapter.
