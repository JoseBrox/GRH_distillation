# Current continuation checkpoint

RH and Dirichlet GRH are **not yet proved by this ordinary reconstruction**.
Read the [shared manuscript](../paper/determinant/body.tex) and
[dependency plan](../blueprint/merged-proof-plan.md). Use modulus 18480
for RH and a fixed multiple of 18480 and the target conductor for
Dirichlet GRH. The immutable readable source is `grh/src/` at
`72fead102f663d5c7a407964a13dc0cf9d977207`.

## The current proof structure (29 November 2026)

The new ordinary-mathematics derivations below are a working checkpoint,
not an independently audited proof. The PDFs and earlier verification
certificates have not been rebuilt for this checkpoint.

| Construction | Proved suppliers | Exact remaining boundary |
| --- | --- | --- |
| Common theta data | [Finite data](lsernau-common-theta-finite.md), [Weil transport](lsernau-nonstandard-weil-transport.md), [common conjugation](lsernau-common-jet-conjugation.md), [graded unfolding](lsernau-graded-period-unfolding.md), [terminal matching](lsernau-terminal-period-matching.md), [convergent Rallis](lsernau-rallis-sharp-inversion.md), [Triangle peeling](lsernau-chain-nonvanishing-peeling.md) proves all interior nonvanishing and exact product Gram factors from the matched square laws and injective base Grams. | Full analytic see-saw datum, actual noncompact base Gram and square hypotheses, and admissible-scale realization. A nonzero source and chain injectivity force the final raw scalar nonzero once the common identity holds. |
| A: actual short chain | [Charged scalar jets](lsernau-charged-jet-estimate.md), [common-chain transport](lsernau-common-chain-transport.md), [norm budget](lsernau-common-chain-norm-budget.md). The jet scale cancels the level denominator; joint invariance gives exact class sums. Actual pointwise norm error is at most `108 f a log b`, within the original `f a(log b)^3`; the indicated terminal class norm costs 109. | Analytic construction of the supplied datum and exceptional-prime arithmetic corrections. Baseline gauge and asymptotic definite-chain norm are closed. |
| A: sharp comparisons | [Six-copy scalar bound](lsernau-sharp-scalar-couplings.md), [actual six-copy transport](lsernau-six-copy-test-transport.md), [false-lift periods](lsernau-rank-one-false-lift-periods.md), [branching](lsernau-branching-normalization.md), [marked Hecke index](lsernau-marked-hecke-index.md), [exceptional middle edge](lsernau-exceptional-middle-edge.md). Blocks `(6,4,4,2z-14)` preserve the original target and vacuum exponent; the sharp Fourier exponent is `6f`. Actual rank-one false-lift orthogonality is proved for `33<2z`. | The common-chain analytic realization and arithmetic budgets remain separate. The rank-one test-form orthogonality supplier is closed. |
| Noncompact edges | [Explicit harmonics](lsernau-noncompact-real-edges.md), [classical representation inputs](lsernau-discrete-series-suppliers.md), [projection lower bound](lsernau-projection-lower-bound.md), [quantitative smoothing](lsernau-quantitative-local-smearing.md). | Whole projected-quotient inverse and the remaining noncompact global cost. Harmonic-line control and finite Fischer-input control are proved. |
| B: returns and finite types | [Quantitative returns](lsernau-quantitative-returns.md), [exact Bessel subgroup](lsernau-bessel-subgroup-moment.md), [equal good multiplicities](lsernau-good-form-multiplicities.md), [direct Bessel transfer](lsernau-bessel-good-type-transfer.md), [weighted lattice count](lsernau-link-lattice-counting.md), [three-quotient frame count](lsernau-corank-frame-fibres.md). Bad mass is at most `2b^(-9)` at each prime and equals the normalized actual source trace. The weighted near-pair count, [integral cut and zero-term reduction](lsernau-integral-link-cut.md), [minor-gauge orbit bound](lsernau-schur-orbit.md) and [signed open-cell orbit bound](lsernau-signed-open-cell-orbits.md) give both restricted strips on the stipulated filling data, with squared error at most `9b^(-40)|R|dim X`. Identity and good-source deficit follow. [Terminal-fixer deduction](lsernau-terminal-fixer-reduction.md) now removes the terminal estimate; [elementary root exchange](lsernau-finite-root-exchange-and-compact-mass.md) removes the external polarization theorem and proves the full and fixer compact masses; [split local cancellation](lsernau-split-noncompact-phase-mass.md) makes these the complete conjugacy masses at the chosen split positive-level primes. | Audit the new derivations; construct actual admissible filling systems and prove sharp open same-link energy for partial fixers. [Unit-level Fourier induction](lsernau-split-unit-level-mass.md) bounds the entire split unit-level conjugacy mass, including its noncompact tail. Nonsplit masses, weighted floor/frequency estimates and the matching global Poisson/Siegel average remain open. |
| General gluing | [Higher-rank false-lift periods](lsernau-higher-rank-false-lift-periods.md), [divided-lattice gluing](lsernau-general-gluing.md). The latter gives exact finite congruence, gauge and adjoint pairing identities; the period theorem uses the matching harmonic supplier and rank condition. Corrected: the adjoint of a false lift is perpendicular to the residual-kernel span, which suffices for comparison on the genuine lift range. | Actual common first-factor identity, nonzero three-exchange volumes and products spanning; these are not implied by the local gluing algebra. |
| C: attachment | [Spherical attachment](lsernau-split-galois-attachment.md), [dominant matching](lsernau-iwahori-dominant-matching.md), [type sorting](lsernau-iwahori-type-sorting.md), [Shintani products](lsernau-shintani-product-types.md), [CM tower assembly](lsernau-tame-local-global-assembly.md). Valid at every rank and coefficient prime, including 2. | Apply on the same actual spaces and preserve integral normalizations; rational occurrence does not imply integral splitting. Older quadratic/odd-rank constructions are alternatives. |
| C: selected values | [Small twists](lsernau-general-small-twist.md), [main-summand data](lsernau-main-summand-data.md), [critical systems](lsernau-critical-value-systems.md), [stable-range critical norms](lsernau-normalized-transfer-critical-norm.md), [integral kernels](lsernau-integral-critical-kernels.md). At rank two, [arithmetic](lsernau-rank-two-period-arithmetic.md) and [analytic period](lsernau-rank-two-period-norm.md) now supply the measure, Euler law, fully ramified norm and nonzero base case. | Their common-chain application and the remaining arithmetic denominator budget. The rank-two analytic endpoint is closed; imprimitive Euler factors can still vanish. [Definite even-rank doubling](lsernau-definite-even-rank-period.md) extends the period calculation to every positive definite even rank (under the indicated spherical lattice normalization); the noncompact cone/plane propagation and the common first factors remain to be proved. |
| C: integral operators | [Separators](lsernau-integral-separators.md), [tied rows](lsernau-tied-row-construction.md), [local derivatives](lsernau-local-tied-derivatives.md), [integral extraction](lsernau-tied-integral-extraction.md), [triangle detection](lsernau-triangle-detection.md), [Kummer](lsernau-kummer-relations.md), [root selectors](lsernau-root-chain-selectors.md). Hyperplane avoidance combines detected operators without added valuation loss. | Simultaneous numerical Selmer, detection, crystalline and extraction bounds. A generic spectral projector requires its own congruence-module cost. |
| C: crystalline loss | [Fontaine–Laffaille zero range](lsernau-fontaine-laffaille-zero-defect.md), [fixed-family Smith](lsernau-fixed-relation-smith-bounds.md), [inertia algebra](lsernau-uniform-inertia-relations.md), [full bounded class](lsernau-bounded-class-crystalline-loss.md). [Exact cyclotomic loss and aggregate budget](lsernau-exact-cyclotomic-loss-and-budget.md) computes a linear lower bound and an explicit sparse cyclotomic-inertia upper bound. [Labelled algebraic inertia](lsernau-labelled-algebraic-inertia-budget.md) gives an effective growing-field bound for semisimple algebraic inertia and trivial target under the stated weight hypotheses. [Sparse integral Sen estimates](lsernau-sparse-sen-filtration.md) give rank-independent annihilators of selected Hodge-filtration torsion and integral weight-window projectors, with effective all-prime products, also for nonabelian crystalline representations. | The actual growing-field cup defects and aggregate bound remain open: the Sen estimates do not supply Frobenius-compatible integral lifts or cup-safe moves. Fixed-data uniformity in family size and precision is proved; Hodge weights alone do not imply cyclotomic inertia. |
| Final determinant and zero criterion | [One-lift comparison](lsernau-one-lift-comparison.md), [signed determinant](lsernau-mathematical-extraction-2026-11-26.md), [prime reduction](lsernau-moment-and-prime-reductions.md), [zero detection](lsernau-zero-detection.md). | [Global budget and complement](lsernau-global-budget-and-complement.md) proves the elementary sum of the stipulated local allowances and the numerical complement cost for a controlled quotient-spanning family. Construct the actual common integral objects, local bounds, selected family and controlled quotient-spanning auxiliary vectors at the same scales. Preserve actual rank and the signed missing-rank term. [Partial-rank comparison](lsernau-partial-rank-comparison.md) would remove the full projection cost, complement and main moment if a common integral terminal comparator with the signed scalar ratio can be built; this remains an alternative. [Comparator transport](lsernau-terminal-comparator-transport.md) gives its exact Hilbert-space construction, the integral extension criterion and a mixed square law sufficient to construct it arithmetically; the actual mixed law and signed height are not established. |

## Structural cuts to preserve

1. Use one finite chain transport, followed by its proved norm budget.
   The Gram-matrix/intermediate-module class count replaces quantitative
   adelic approximation. Do not reopen that norm supplier.
2. Use six sharp copies directly in the four-block comparison. Its
   false-lift proof uses two finite orbits, first occurrence and one
   small Hecke inverse, followed by Fourier detection of the block
   period. The twelve-copy [alternative](lsernau-sharp-global-extraction.md)
   and quantitative hyperbolic-plane recursion are not prerequisites.
3. Use elementary root exchange, the induced Bessel measure and the
   mirabolic generic representation for good-type trace. One finite flag
   count supplies both masses at split positive level, by exact
   noncompact cancellation. At split unit level, Fourier induction and
   positive-type domination give the full integral with exponentially
   small excess. Conjugacy-averaged noncompact
   integrals are not prerequisites of the good-type trace.
4. Use the weighted lattice mean and three finite frame quotients for
   pair counting. Congruence and torsion-index cancellation reduce the
   geometric gain and its range to one integral cut, supplied in the
   new link-cut note. Use the two orbit arguments for the restricted
   moments and terminal fixer. Only the sharp open same-link energy
   is an independent remaining moment obligation.
5. Use equal-rank constancy, anisotropic Siegel–Weil and the spherical
   doubling integral for definite even-rank periods. Three complementary
   theta exchanges are not required for the rank-two endpoint. Do not
   infer the noncompact equal-rank result without the cone matching.
6. Prove the single weighted aggregate projection inequality in
   [the budget chapter, §4](lsernau-exact-cyclotomic-loss-and-budget.md#4-the-aggregate-projection-budget-is-the-needed-input).
   A separate original-sized bound at every prime/eigenform/critical pair
   is stronger than necessary. Include every actual cost in the sum.

## Immediate priorities

1. Complete the common-chain analytic see-saw, actual first factors,
   actual base Grams and matched squares, products spanning and exceptional corrections. Interior nonvanishing is automatic under those hypotheses.
2. Attack the direct terminal comparison alternative: can the existing
   common-chain and last-path identities realize the modified descents and
   mixed square law of the comparator-transport note, with integral
   bounds and signed scalar height? Until proved, retain the original
   full-rank route. Audit the integral-cut, orbit and cancellation proofs;
   on that route construct the filling datum and establish the sharp
   open same-link estimate, including nonsplit masses and the weighted
   floor/Poisson/Siegel comparison, not the terminal or restricted moments.
3. Establish effective sparse labelled local defects for the growing
   Galois family, selection, detection and Selmer extraction. The
   prime summation itself is elementary; fixed-data finiteness does
   not prove the actual aggregate projection inequality. Investigate
   whether the sparse Sen projectors can reduce the needed integral
   Frobenius-lift and cup-product estimates.
4. Construct controlled auxiliary forms spanning the quotient by the short
   span, and apply the signed determinant and analytic criterion on one datum.

## Verification and resumption

The latest split unit-level proof, sparse Sen estimates and definite
higher-rank period proof have been added as working arguments. Their
precise scope is in the linked notes. Primary PDF text was inspected
for the imported Sen and doubling results; page screenshot retrieval
failed. No independent audit of these additions is claimed.

The [verification index](../certificates/README.md) records pinned source
bytes, exact finite computation and internal proof review separately.
The [split-phase cancellation checker](../scripts/check_split_phase_cancellation.js)
checks 13,828 conjugations, 190 primitive row phase counts and 220 column counts over finite congruence rings. The [exact finite root-exchange check](../certificates/finite-root-exchange.json)
verifies equality of orbit means for GL4(F2) and all three nonzero
frame vectors, with exact rational masses. Earlier checkers cover common-chain expansion/Gram and norm exponents,
Bessel induction and rational weights, rank-two Cartan/Fock identities,
weighted lattice and integral frame formulas, rank-one finite orbits,
and exact cyclotomic coinvariants and sparse certificates. These checks
supplement the proofs and primary classical references; they do not
prove the analytic theorems by numerical testing or replay Lean.

At the preceding checkpoint, the decisive norm-counting, Bessel, rank-two and cyclotomic arguments
received independent internal mathematical checks. No external review,
explicit computation for the actual growing Galois family, or fresh
full Lean replay is claimed. Current PDF build and visual-review details
are in the [manuscript index](../paper/README.md).

Use the [recovery index](recovery-crosswalk.md),
[source atlas](../blueprint/lean-source-atlas.md),
[formal audit](../audit/lsernau-formal-audit-2026-11-26.md) and
[attribution](../sources/README.md) for earlier work and evidence.
Read the independent [Hecke checkpoint](../hecke/notes/current-state.md)
before changing that track; its cubic datum, critical formulas,
exceptional primes and infinite-order phases remain separate.

Legacy whole-node counts: RH **6/9**, Dirichlet **18/31**, Hecke **6/9**.
No whole historical node is closed by these supplier advances.
