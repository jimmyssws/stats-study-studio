# IST401 — Multivariate Statistical Methods Summary

## 1. MANOVA (Multivariate Analysis of Variance)
- Tests equality of mean vectors across $k$ groups simultaneously ($H_0: \boldsymbol{\mu}_1 = \boldsymbol{\mu}_2 = \dots = \boldsymbol{\mu}_k$).
- Key test statistics:
  - **Pillai's Trace** (most robust against unequal covariance matrices / Box's M violation)
  - **Wilks' Lambda ($\Lambda$)**
  - **Hotelling-Lawley Trace**
  - **Roy's Largest Root**

## 2. Principal Component Analysis (PCA)
- Orthogonal linear transformation maximizing explained variance:
  - Standardized variables are used when feature scales differ ($\mathbf{R}$ correlation matrix vs. $\mathbf{S}$ covariance matrix).
  - Component retention criteria: Kaiser criterion ($\lambda_i > 1$), Scree Plot elbow, and cumulative variance explained ($\ge 75\%$).
