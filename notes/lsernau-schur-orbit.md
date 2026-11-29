# The minor-gauge orbit bound by one matrix beta integral

This chapter supplies the absolute-amplitude branch of the orbit estimate (7) of [the single-link moment argument](lsernau-single-link-energy-frontier.md), on the actual admissible filling systems. The signed branch is treated separately. The [integral link cut](lsernau-integral-link-cut.md) gives the cell classification and the common tails.

## Local estimate

Write $a=\min(j,\rho)\ge1$, $n=\rho+1$, and use the normalized real frame whose last vector has norm minus one. Let $F_*$ consist of the first $a$ isotropic vectors and the last negative vector. Put $B=F_*^*J\gamma F_*$, $\delta=\det B$. The shared last relation in a lower cell gives $|\delta|=|D_j|$ in normalized coordinates, by column elimination. In the top cell this is the full minor.

The negative plane $Y=yV_-$ pairs perfectly with the full frame: the orthogonal space of the latter is nonnegative. Put $I=A\cap\gamma A$. Restrict to $Y\cap I^\perp$; the common triangular tail expresses all omitted products from those with $F_*$. Choose an orthonormal negative basis $\omega$ with $L=F_*^*J\omega$ lower triangular and invertible (orthonormalize the dual basis in reverse order). Set $\omega'=\gamma F_* B^{-1}L$. Its full products with $F$ agree with those of $\omega$, by the same tail relations. Hence $\omega'-\omega\in A+W$; let $v$ be its $W$ part. For $K=\omega^*J\omega'$,
$$-K-K^*\ge1+v^*v,$$
by expanding the difference Gram and using nonpositivity of the form on $\gamma F_*$. A matrix with positive Hermitian part $H$ has determinant modulus at least $\det H$ (factor as $H^{1/2}(1+iT)H^{1/2}$ with $T$ Hermitian). Cancel the common triangular tail in the ratio of frame determinants defining $\nu_y(\gamma)$; the norm-one leading coefficients cancel in absolute value. Then $|\det K|=\nu_y(\gamma)|\det L|^2/|\delta|$, whence
$$\nu_y(\gamma)^{-(k+a)}\le
(2^{a+1}|\det L|^2/|\delta|)^{k+a}
\det(1+vv^*)^{-(k+a)}. \tag{1}$$

At a boxed point $|\det L|\le R^{a+1}$, $R=b^{37n}$. Write $v_z$ for the last column, $G_0=1+v_zv_z^*$. In a lower cell $\omega'_z$ is a multiple of the shared last vector; it is orthogonal to the difference, so $|L_{zz}|^2=1+\|v_z\|^2$. In the top cell $\omega_z$ is orthogonal to $A$; the product with the last frame vector is unchanged by Bessel shifts of $y$, so the length cutoff gives $|L_{zz}|\le\theta=b^{6n+2}$. In both cases
$$|L_{zz}|^2/\det G_0\le\theta^{2(j-a)}. \tag{2}$$

An Eichler shift along the first $a$ isotropic directions changes the $W$-part of the frame by $X$ times the first $a$ rows of $B$. Therefore $v$ changes by $X[L_1,0]$, with $L_1$ the leading $a$-square block of $L$. The product Gram and $L$ do not change. The integral of the resulting majorant is explicit:
$$\int_{\mathbb C^{k\times a}}\det(1+TT^*)^{-(k+a)}dT
=\pi^{ka}\prod_{s=1}^a\frac{\Gamma(s)}{\Gamma(k+s)}\le1
\quad(k\ge7). \tag{3}$$
Indeed, successively integrate one column using the rank-one determinant lemma and $\int_{\mathbb C^k}(1+\|x\|^2)^{-s}dx=\pi^k\Gamma(s-k)/\Gamma(s)$; each step lowers the exponent by one. The final bound follows from $\pi^7<7!$ and $\pi/(k+1)<1$.

Make the substitution $v_W+XL_1=G_0^{1/2}T$ in (1). Its Jacobian is $\det(G_0)^a|\det L_1|^{-2k}$. Using (2), (3) and the boxed determinant bound gives an integrated nonnegative majorant
$$K_{\rm raw}\le
\frac{(2R^2)^{a(a+1)}(2^{a+1}\theta^{2(j-a)})^k}{|\delta|^{k+a}}. \tag{4}$$
This avoids a separate lower bound on each singular value of the moving frame.

## Exact scale and averaging

Return to the rational frame with last norm $-N$, level $M$, $f$ complex places, and put
$$\mu=|N_{E/\mathbb Q}D_j|/N^{2f(j-\rho)_+},\qquad
g=N^f\mu/(I_\gamma I_{\gamma^{-1}}),\quad \tau=b^{kf/4}.$$
Here the $I$'s are the isotropic-row indices. At a place write $w_v=|\operatorname{realM}(v)|^{\sum_{l<j}(\rho-l)}\ge1$. The prescribed diagonal basis scales give $|\delta_v|=w_v^2|\sigma_vD_j|/N^j$ and the shift-scaling determinant $(M\sqrt N)^a/w_v$. Inserting its inverse Jacobian in (4), use $2^{a+1}\theta^{2(j-a)}\le b^{13a}$ (for the top cell $a=\rho\ge10^5$, $2^{a+1}\le b^{a-17}$). The leftover factors are bounded by
$$[(2R^2)^{(a+1)f}N^{jf}/\prod_v|\sigma_vD_j|]^a
\le b^{135n^3f}\le\tau.$$
The denominator is at least one by integrality; $k\ge1000(2n)^9$. Thus the product of normalized integrals is at most
$$\prod_v K_v\le\tau(b^{13}/M^2)^{akf}\mu^{-k/2}. \tag{5}$$

In a fixed double orbit under the two level-$M$ frame-fixing unipotent groups, the $W$-part changes by $M$ times integral combinations of the isotropic rows. Colour the $k$ coefficient rows in local bases by the quotient of all isotropic rows by the first $a$ rows. There are at most $I_\gamma^k$ colours, including nonfree global lattices (use local bases). In a colour, a rational right inverse to the independent rows gives a unique column shift $\ell\in\Lambda_W^a$. At fixed $\ell$ all remaining frame differences are in $A$. The weighted frame packing of [quantitative returns](lsernau-quantitative-returns.md) §5 bounds the sum of target cutoff weights in that fibre by
$$(1+4Nb^{74n})^{2f\rho n}\le b^{12n^4 f}\le\tau.$$
This is a weighted bound, not a bound for the possibly infinite set of elements with a fixed frame.

The fundamental parallelepiped $D$ of the column lattice has covolume $2^{-fka}|D_E|^{ka/2}\ge1$ (the positive class lattice is unimodular, and $E$ contains $\mathbb Q(i)$). A real column shift $x\in D$ replaces $\ell$ by $\ell+x$ in the majorant: multiplication of the frame-fixing unipotent matrices adds their $W,A^*$ blocks, with the cross term confined to the central $A,A^*$ block. For each colour integrate the periodized positive majorant over $D$; the translates tile the column space. Its mean is therefore at most $\tau\prod K_v$. Summing colours gives $I_\gamma^k\tau\prod K_v$.

To apply this mean inside the Schur integral, disintegrate along the real frame-fixing unipotent subgroup. The arithmetic cutoff is a partition for the discrete subgroup there; the double-orbit sum is invariant under that discrete group, and the reduced/boxed indicator and squared Bessel norm are invariant along the real subgroup. Right shifts on its arithmetic quotient preserve Haar measure by unimodularity. Thus the mean over $D$ leaves the integral unchanged. Tonelli and the normalized Bessel squared quotient norm give the forward Schur sum at most
$$Vd_B\tau^2(b^{13}/M^2)^{akf}(I_\gamma/\sqrt\mu)^k. \tag{6}$$
Here $V$ is the unipotent covolume, $d_B$ the tensor Bessel-coordinate dimension. The same proof applies to the inverse orbit.

## Orbit budget

Cauchy–Schwarz in the amplitude integral with reciprocal volume-ratio weights, then Cauchy–Schwarz over the orbit, bounds the squared sum of absolute amplitude majorants by
$$[Vd_B\tau^2(b^{13}/M^2)^{akf}]^2(N^f/g)^k.$$
Put $Q=|R_{\rm red}|\#\mathcal C/N^{kf}$, $I=|R_{\rm red}|d_X$, $d_X=\#\mathcal C\,d_B$. The cell moment $D_j^{\rm mom}$ is $D_{\rm main}$ at the top and $I/\tau^{16}$ below. Dividing by $V^2\tau^4D_j^{\rm mom}/[Q(M^{2af}g)^k]$ gives
$$\frac{d_B I}{D_j^{\rm mom}}(b^{13}/M)^{2akf}
\le\frac{I}{D_j^{\rm mom}}\tau^{8-32a}\le1,$$
since $M\ge b^{19},d_B\le\tau^8,D_{\rm main}\ge\tau^{44}I$. Consequently
$$\boxed{\sum_{p\in U_c^0\gamma U_{c'}^0}
\operatorname{amplitudeMajorant}(p)
\le V\tau^2\sqrt{D_j^{\rm mom}/[Q(M^{2af}g)^k]}.}$$
When the minor gauge attains the maximum in the term gauge, this is precisely the required orbit allowance. It includes every lower cell. Non-near orbits have zero cut amplitude. For the other branch see [signed open-cell orbits](lsernau-signed-open-cell-orbits.md).

Source: immutable [72fead102f663d5c7a407964a13dc0cf9d977207](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207/grh/src), New/Spanning/RemainingTerms/OneRealPlace.lean 382–521, 644–1012; SchurOrbit.lean 350–1008; SchurTest.lean 160–325; ColumnLattice.lean. Ordinary reconstruction on the stipulated filling data, pending independent audit; no Lean replay or construction of the global filling is claimed.
