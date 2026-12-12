# IST301 — Sampling Theory Estimators

## 1. Simple Random Sampling (SRS)
- Unbiased estimator of population mean: $\bar{y} = \frac{1}{n}\sum_{i=1}^n y_i$
- Finite population correction (FPC): $1 - f = 1 - \frac{n}{N}$
- Variance of sample mean: $\text{Var}(\bar{y}) = \frac{1 - f}{n} S^2$

## 2. Stratified Random Sampling
- Improves precision when strata are homogeneous internally and heterogeneous between strata.
- **Neyman Allocation:** $n_h = n \cdot \frac{N_h S_h}{\sum_{k=1}^L N_k S_k}$
