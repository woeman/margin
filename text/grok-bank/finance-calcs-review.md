# Review of Grok's finance calculations

Every calculation was redone in Python. 28 of 30 were right; 2 were fixed. All 30 added to the tutorial questions.

## Where they went

- Time value of money (f4): 1–14, 21
- Compounding, APR and EAR (f5): 22–24, then 15–20 as extra practice
- Bonds (f6): 25–27
- Shares (f7): 28–30

## Fixes

- 19: the repayment factor was rounded to 0.5455 too early, giving $2,727.50. Unrounded it is 0.545437, so the repayment is $2,727.18.
- 20: same early rounding (0.3672). Unrounded the factor is 0.367209, so the repayment is $3,672.09.

## Notes

- 15–20 (annuities and loan repayments) are labelled extra practice, because they are outside the WUCB105 time value of money list (PV, FV, solving for i and n, compounding frequency, simple interest, APR v EAR).
- Grok's branch deleted the file in its last commit, so this set was taken from its first commit (2bfabbc).
