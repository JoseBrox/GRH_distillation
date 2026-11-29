# Chain nonvanishing and Gram identity by peeling the exchange triangle

This is a short ordinary proof of the algebraic step in the pinned
New/Determinant/Chain/TriangleNorms.lean, with the scalar factors
written explicitly. It applies once the analytic square relations
and the positive base Rallis Grams have been established. It does
not assume that the full chain or individual exchange scalars are
nonzero in advance.

## 1. Peeling without division by an unproved nonzero scalar

Fix a twist and a triangle with the source notation \(F_{i,n}\),
\(0\le i,\ i+n\le m\), base isometries \(J_i:V\to F_{i,0}\),
ascending arrows \(a_{i,n}\), descending arrows \(d_{i,n}\), and
positive weights \(w_n\). Write \(A_{i,n}=w_na_{i,n}\) and
\(T_{i,n}=A_{i,n-1}\cdots A_{i,0}J_i\).
The base identities are
\[
 d_{i,0} A_{i,0}J_i=J_{i+1}S_i,\qquad
 \langle z,a_{i,0}J_i y\rangle=\langle d_{i,0}z,J_{i+1}y\rangle.
\]
We use the convention conjugate-linear in the first variable.
Thus \(S_i=w_0(a_{i,0}J_i)^*(a_{i,0}J_i)\) is positive
definite if the base arrow on \(V\) is injective. The source's
stable-range Gram argument is precisely the supplier of these
base identities and injectivities.

The source square commutation is
\[
 A_{i+1,n}d_{i,n}=\lambda_{i,n}d_{i,n+1}A_{i,n+1},\qquad
 \lambda_{i,n}=\frac{w_{n+2}}{w_{n+1}\overline{\beta_{i,n}}},
\]
with the convention that the quotient is zero when \(\beta=0\).
For \(n\ge1\) repeated substitution gives the identity **without
any division**:
\[
 T_{i+1,n-1}S_i=
 \left(\prod_{h=0}^{n-2}\lambda_{i,h}\right)d_{i,n-1}T_{i,n}. \tag{1}
\]
The case \(n=1\) is the base identity. Applying \(A_{i+1,n-1}\)
and using the next square proves the induction.

Suppose \(V\ne0\) and every \(S_i\) is invertible. Induct on \(n\)
simultaneously for all admissible \(i\). At \(n=0\), \(T_{i,0}=J_i\)
is injective. At \(n\ge1\), the left side of (1) is injective, by
the induction hypothesis and invertibility of \(S_i\).
Hence all scalars occurring in its right side are nonzero and
\(T_{i,n}\) is injective. In particular every square parameter
\(\beta_{i,h}\) is nonzero (use \(n=h+2\)), and every chain Gram
is positive definite. There is no separate nonvanishing theorem
to prove for the interior squares. If \(V=0\) the rank-positive
application is vacuous, so positivity of an empty Gram does not
supply any missing form.

## 2. The exact product Gram

The source square-adjoint identities imply the chain-adjoint law
\[
 \langle z,a_{i,n}T_{i,n}y\rangle
   =\kappa_{i,n}\langle d_{i,n}z,T_{i+1,n}y\rangle,
 \qquad
 \kappa_{i,n}=\prod_{h=0}^{n-1}\kappa^{\rm sq}_{i,h}.       \tag{2}
\]
For \(n=0\) it is the base adjoint identity. For the next step
move \(a_{i,n+1}\) across the inner product using its adjoint
vector, apply the previous chain law, and use the square-adjoint
identity to move that vector through \(d_{i,n}\).
The common positive weight \(w_n\) appears on both sides.
This proves (2) also when the source provides adjoint vectors
only as witnesses, not as bounded operators on a completion.

Write \(B_{i,n}=T_{i,n}^*T_{i,n}\). Substitute
\(z=T_{i,n+1}x\) in (2) and use (1), now with all factors
nonzero. Since \(S_i\) is self-adjoint,
\[
 B_{i,n+1}
  =w_n\kappa_{i,n}
    \overline{\left(\prod_{h=0}^{n-1}\lambda_{i,h}\right)}^{-1}
    S_i B_{i+1,n}.
\]
Thus the full Gram is a scalar times the ordered product
\(S_0 S_1\cdots S_{m-1}\). If the \(S_i\) commute, as do
the common positive Hecke Gram operators, this product is positive
definite and the scalar is positive real. If the moduli of all
square-adjoint constants are 1, the scalar is exactly
\[
 \frac{w_0w_1^m}{w_m}
 \prod_{\substack{i,h\ge0\\i+h\le m-2}}|\beta_{i,h}|.
\]
Indeed each individual recurrence contributes
\(w_n w_1/w_{n+1}\) times its product of \(|\beta|\)'s, and
the weights telescope. This proves the claimed product and its
positivity in one induction. For the actual theta chain the
additional fixed or twist-dependent normalization of the terminal
inner product must still be inserted, as in NormOfChain.lean.

## 3. Global see-saw scalar

The earlier [terminal matching](lsernau-terminal-period-matching.md)
establishes the terminal coefficient contraction up to a common
scalar (possibly zero). For the normalized statement allowing zero
datum, the zero case has already been handled there. If the final
identity on the genuine good source is established, and its left
side is a positive-rank map, the scalar is necessarily nonzero:
an identity with zero scalar would make that left side zero.
In particular the restricted moment rank estimate and the above
chain injectivity supply nonvanishing as soon as the analytic
identities hold on those same spaces. No lower bound for a
specific terminal highest-vector contraction is required merely
to prove nonzero volume.

The genuinely remaining analytical work is establishing the
base positive Grams and matched square laws on the prescribed
noncompact data, the initial reproducing operator and support-to-cut
identity, and the complete global see-saw there. The algebraic
argument above is not a proof of these hypotheses. For a common
comparison form independent of the twist, the ordinary descents
would have to be replaced by the modified descents of
[terminal comparator transport](lsernau-terminal-comparator-transport.md),
whose mixed square laws remain open.
