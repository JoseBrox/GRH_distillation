# Effective arithmetic bound for sparse labelled algebraic inertia

This extends the [cyclotomic relation bound](lsernau-exact-cyclotomic-loss-and-budget.md) to arbitrary local fields and locally algebraic semisimple inertia, retaining the labelled weights rather than their enclosing interval. It gives an effective all-prime estimate for a growing field under explicit hypotheses. It is **not** an estimate for general nonabelian crystalline inertia.

## 1. Local theorem

Let \(K/\mathbf Q_p\) be finite of degree \(d\), ramification degree \(e\), integers \(O_K\), and different \(\mathfrak D_K\). Write \(v_p(p)=1\) and \(\delta_K=v_p(\mathfrak D_K)\), meaning the different exponent divided by \(e\). Take a finite coefficient DVR \(O\) containing all the embedding images of \(K\). Put \(A_n=O/\varpi^n\) with trivial Galois action.

Fix a set \(\mathcal S\) of \(N\ge1\) distinct nonzero integral labelled weight vectors \((s_\tau)_{\tau:K\hookrightarrow\overline{\mathbf Q}_p}\). Suppose the rational inertia actions of a finite family of stable lattices are direct sums of characters which, on inertia via local reciprocity, are
\[
 u\longmapsto \chi_{\mathbf s}(u)=\prod_\tau\tau(u)^{s_\tau},
 \qquad u\in O_K^\times,\quad \mathbf s\in\mathcal S\cup\{0\}.
\]
There are no restrictions on the multiplicities, the stable lattices,
the size of the family, or their Frobenius action. There is no extra
finite-order inertial character in this statement.

As in the relation-lattice chapter, consider \(A_n\)-valued cocycles
respecting all the integral linear relations among the simultaneous
matrices \((\rho_\alpha(g)-1)_\alpha\). For the trivial target these
cocycles are homomorphisms. Restriction to inertia measures their
obstruction modulo reductions of crystalline cocycles: crystalline
classes of the trivial representation are unramified, and every
unramified homomorphism to \(A_n\) lifts integrally by choosing a
Frobenius value. Because \(\rho_\alpha(g)=1\) on the kernel of the
inertia reciprocity map to \(O_K^\times\), every relation-respecting
cocycle kills that kernel. Its restriction is therefore a continuous
homomorphism \(O_K^\times\to A_n\).

Let
\[
 a=\begin{cases}1&p>2,\\2&p=2,\end{cases}\qquad
 J=\lceil\log_p(2N)\rceil,\qquad
 w_{\mathbf s}=\sum_\tau s_\tau,\quad
 g_{\mathbf s}=\gcd_\tau |s_\tau|>0.
\]
Write \(\mathcal S_p=\{\mathbf s:p-1\mid w_{\mathbf s}\}\) for odd
\(p\), and \(\mathcal S_p=\mathcal S\) at 2.
Let \(h_K\) be the \(p\)-valuation of the order of the finite group
\(O_K^\times/\exp(p^a O_K)\). The normalized \(O\)-length of the
obstruction, uniformly at all precisions, is bounded by
\[
 \boxed{\quad h_K+d\sum_{\mathbf s\in\mathcal S_p}
   (a+J+1+\delta_K+v_p(g_{\mathbf s})).\quad}                 \tag{1}
\]
If \(\mathcal S\) is empty, the obstruction is zero.

### Proof: a simultaneously good integral basis

For a fixed \(\mathbf Z_p\)-basis \(e_i\) of \(O_K\), define
\(\ell_{\mathbf s}(x)=\sum_\tau s_\tau\tau(x)\) and
\(a_{\mathbf s}=\min_i v_p(\ell_{\mathbf s}(e_i))\).
The trace-dual basis \(e_i^*\) belongs to \(\mathfrak D_K^{-1}\).
The separable trace-duality identity
\(\sum_i\tau(e_i)\sigma(e_i^*)=1_{\tau=\sigma}\)
recovers \(s_\sigma=\sum_i\ell_{\mathbf s}(e_i)\sigma(e_i^*)\).
Consequently
\[
 0\le a_{\mathbf s}\le\delta_K+v_p(g_{\mathbf s}).
\]
In particular the linear form is not identically zero.

We can replace each \(e_i\) by \(x_i=e_i+p\sum_h y_h e_h\),
with \(y_h\in\{0,\ldots,p^J-1\}\), so that
\[
 v_p(\ell_{\mathbf s}(x_i))<a_{\mathbf s}+J+1
 \quad\text{for every }\mathbf s.
\]
Indeed for a particular \(\mathbf s\), fix all coefficients except
one attaining \(a_{\mathbf s}\). Two distinct choices of this last
coefficient have linear-form values differing by valuation at most
\(a_{\mathbf s}+J\). At most one choice lies in the forbidden ball.
The union of forbidden events has probability at most \(N/p^J<1\).
Choose each \(x_i\) independently; the basis-change matrix is the
identity modulo \(p\), hence the \(x_i\) are an integral basis.

### Proof: evaluating relation-respecting cocycles

For odd \(p\) let \(\omega\in\mathbf Z_p^\times\) be a primitive
\((p-1)\)-th root of unity; at 2 put \(\omega=1\).
Choose a lift \(\gamma_i\) in inertia of the unit
\(u_i=\omega\exp(p^a x_i)\). Its nontrivial labelled eigenvalues are
\[
 \lambda_{\mathbf s,i}
 =\omega^{w_{\mathbf s}}\exp(p^a\ell_{\mathbf s}(x_i)).
\]
The exponential and logarithm are inverse isometries on these
sufficiently deep ideals. In particular every \(\lambda_{\mathbf s,i}\)
for nonzero \(\mathbf s\) differs from 1. The ones outside
\(\mathcal S_p\) differ from 1 by a unit; for the others
\[
 v_p(\lambda_{\mathbf s,i}-1)
 =a+v_p(\ell_{\mathbf s}(x_i))
 <a+J+1+\delta_K+v_p(g_{\mathbf s}).
\]
The polynomial
\[
 Q_i(T)=(T-1)\prod_{\mathbf s\in\mathcal S}(T-\lambda_{\mathbf s,i})
\]
has integral coefficients in the coefficient ring and kills every
matrix \(\rho_\alpha(\gamma_i)\), by the assumed semisimple rational
inertia decomposition. It kills the integral matrices too, without
requiring an integral splitting into characters. If \(Q_i=\sum b_hT^h\),
the resulting relation is \(\sum b_h(\rho_\alpha(\gamma_i^h)-1)=0\),
as \(Q_i(1)=0\). Applying a relation-respecting homomorphism gives
\(Q_i'(1)c(\gamma_i)=0\), since \(c(\gamma_i^h)=h c(\gamma_i)\).
The prime-to-\(p\) torsion unit \(\omega\) contributes zero to the
homomorphism on units, so these are also the values on the deep units
\(\exp(p^a x_i)\). Those \(d\) generators determine the restriction
to \(\exp(p^a O_K)\). The space of possible values on each has
normalized length bounded by the sum of the active eigenvalue
valuations. The kernel of restriction to deep units consists of
homomorphisms from the finite quotient defining \(h_K\). Its normalized
length is at most \(h_K\), by decomposition of a finite abelian
\(p\)-group into cyclic factors. This proves (1).

In general \(h_K\le ad\), since the deep group is \(1+p^aO_K\)
and the reduction quotient has cardinal at most \(p^{ad}\).
If \(K/\mathbf Q_p\) is unramified and \(p>2\), the quotient has
order \(p^d-1\), so \(h_K=0\). Enlarging the coefficient DVR to contain
the embeddings costs no normalized length: base change of a
finite-length module multiplies its length by the ramification
index, and the original module embeds after such base change.
All statements here use valuation normalized by \(v_p(p)=1\).

## 2. All-prime bound for a moving field

Let \(E\) have degree \(D\) and absolute discriminant \(\Delta_E\).
Assume at each \(p\) and each \(v\mid p\) a weight set as above
of cardinality at most \(N\), with entries bounded in absolute
value by \(W\ge1\). Assume additionally that all the nonzero
labelled vectors have **nonzero** total weight and that their
possible total weights belong to a common finite set
\(\mathcal T\subset\mathbf Z\setminus\{0\}\) of cardinality \(H\),
absolute values at most \(B\ge1\).

Let \(\mathcal P\) consist of 2 and the odd primes with
\(p-1\mid |w|\) for some \(w\in\mathcal T\).
Counting divisors in pairs gives
\[
 P:=|\mathcal P|\le1+2H\sqrt B,\qquad p\le B+1\quad(p\in\mathcal P).
\]
The sum of the non-different terms of (1), weighted by \(\log p\),
is at most
\[
 DN P\left(4\log(B+2)+\log(2N)+\log W\right).
\]
Here \(\sum_{v\mid p}d_v=D\),
\(J\log p\le\log(2N)+\log p\), and
\(v_p(g_{\mathbf s})\log p\le\log W\).
The total different contribution is at most \(N\log\Delta_E\), by
\(\sum_{p,v}d_v\delta_v\log p=\log\Delta_E\).
Finally the \(h_K\) term is supported only at 2 and the ramified
primes, with weighted sum at most \(2D(\log2+\log\Delta_E)\).
Thus the full sum is bounded by
\[
 \boxed{
 DN(1+2H\sqrt B)
 \bigl(4\log(B+2)+\log(2N)+\log W\bigr)
 +N\log\Delta_E+2D(\log2+\log\Delta_E).}                   \tag{2}
\]
This is an effective estimate for a growing field. For instance, if
\(D,N,H,\log\Delta_E\) are polynomial in \(x\), and \(B,W\) are at
most \(b\) times a polynomial in \(x\), the bound is
\(O(\operatorname{poly}(x)\sqrt b\log b)\). It is below an allowance
\(fa(\log b)^3/(mk)\) on the project's scales with \(a=xb\),
provided the polynomial exponents are bounded and \(b\) dominates
the corresponding powers of \(x\). This last statement is an
asymptotic consequence under these model hypotheses, not a bound for
the actual family.

The local theorem still applies when a nonzero labelled vector has
zero total weight; then the corresponding term is active at every
odd prime and the particular global estimate (2) is unavailable.
More importantly, the actual nonabelian crystalline automorphic
representations are not known to have the algebraic inertia
decomposition assumed here. Formula (1) isolates a genuinely
sparse effective case, and the existing rank-one cyclotomic bound
is a special case with more precise constants. No use of (2) to
discharge the general crystalline projection budget is justified
without an additional structural theorem.
