# fcc Consumer credit

Sample practice for WUCB105. Card rates, loan amounts and fees in the calculations are examples, except where a legal cap is named and sourced.

Official rules checked 22 December 2026 (Australia/Sydney):
- Payday loans (small amount credit contracts): up to $2,000, term 16 days to 1 year. Maximum establishment fee 20% of the amount borrowed. Maximum monthly fee 4% of the amount borrowed. No interest. Repayments must be no more than 10% of after-tax income. Source: Moneysmart (ASIC), https://moneysmart.gov.au/loans/payday-loans (last updated 17 September 2026).
- Buy now pay later: from 10 June 2025, BNPL is regulated as credit. Providers must hold an Australian credit licence (or have an accepted application in the transition) and be AFCA members. Source: ASIC, https://www.asic.gov.au/regulatory-resources/credit/buy-now-pay-later-credit-contracts-credit-licensing
- Credit reports: free copy every 3 months; repayment history for the last 2 years; a default stays for 5 years. Source: Moneysmart, https://moneysmart.gov.au/managing-debt/credit-scores-and-credit-reports (last updated 30 November 2026).
- Live card rates: look up RBA statistical table F5. Do not treat example card rates as today's average.

Methods used: daily interest = balance × annual rate ÷ 365; loan repayment = P × r ÷ (1 − (1 + r)^(−n)), with r the monthly rate and n the number of months; total cost of credit = total repaid − amount borrowed; payday fees (max) = 20% of the amount + 4% of the amount × months.

## Worked examples

### Easy

**Situation:** You owe $1,600 on a credit card at 22% a year. You did not pay the full balance, so interest-free days do not apply. Find interest for 1 day and for 21 days. (Example figures.)

**Steps:**
1. Daily interest = balance × annual rate ÷ 365.
2. One day: $1,600 × 0.22 ÷ 365 = $0.96.
3. 21 days: $1,600 × 0.22 ÷ 365 × 21 = $20.25.
4. Interest-free days apply to purchases only if you pay the full closing balance by the due date.

**Answer:** About $0.96 for one day, and $20.25 for 21 days.

**What it means:** Card interest is worked out every day on what you still owe. Paying only part of the balance turns the interest-free period off.

### Medium

**Situation:** You borrow $7,500 for a used car. The personal loan is 10% a year, repaid monthly for 30 months, with no fees. (Example figures.)

**Steps:**
1. Monthly rate r = 10% ÷ 12 = 0.10 ÷ 12 = 0.008333.
2. Number of payments n = 30.
3. Repayment = P × r ÷ (1 − (1 + r)^(−n)).
4. Repayment = $7,500 × 0.008333 ÷ (1 − 1.008333^(−30)) = $283.59.
5. Total repaid = $283.59 × 30 = $8,507.57.
6. Total cost of credit = $8,507.57 − $7,500.00 = $1,007.57.

**Answer:** The repayment is $283.59 a month. The cost of credit is $1,007.57.

**What it means:** The advertised rate is not the whole story, but with no fees you can turn the rate into a monthly repayment and a total cost.

### Exam

**Situation:** Sam borrows $1,100 as a payday loan over 7 months. The lender charges the maximum fees allowed. (Example loan. Fee caps checked on Moneysmart, 22 December 2026.)

**Steps:**
1. A payday loan is a small amount credit contract: up to $2,000, for 16 days to 1 year. $1,100 and 7 months fit those limits.
2. Establishment fee = 20% × $1,100 = $220.00.
3. Monthly fee = 4% × $1,100 = $44.00.
4. Monthly fees over 7 months = $44.00 × 7 = $308.00.
5. Total fees = $220.00 + $308.00 = $528.00.
6. Total repaid = $1,100.00 + $528.00 = $1,628.00.
7. There is no interest, but the fees are still a high price for a short loan. Repayments must stay within 10% of after-tax income.

**Answer:** Sam repays $1,628.00, including $528.00 of fees.

**What it means:** Payday loans look small, but the capped fees add up quickly. Cheaper options can include a no-interest loan or a Centrelink advance, if you qualify.

## Multiple-choice questions

1. Interest-free days on a credit card usually apply when you:
   a) Pay at least the minimum by the due date
   b) Pay the full closing balance by the due date
   c) Take a cash advance on the same credit card
   d) Use the card for an overseas purchase
   **Correct:** b
   **Explanation:** Interest-free days usually apply only when you pay the full closing balance by the due date. Paying the minimum stops you being late. It does not keep the interest-free period.

2. You owe $900 on a card at 21% a year, with no interest-free days. Interest for 15 days is closest to:
   a) $189.00
   b) $15.75
   c) $7.77
   d) $0.21
   **Correct:** c
   **Explanation:** Interest for 15 days is 900 × 0.21 ÷ 365 × 15 = $7.77. The figure $189.00 is a full year's interest. The question asks for 15 days, so divide by 365 and multiply by 15.

3. A $3,600 loan at 8% a year, repaid monthly for 24 months, has a repayment closest to:
   a) $150.00
   b) $3,600.00
   c) $288.00
   d) $162.82
   **Correct:** d
   **Explanation:** The monthly repayment on $3,600 at 8% for 24 months is about $162.82. Dividing 3,600 by 24 gives $150.00, which ignores interest. The loan costs more than the amount borrowed.

4. Total cost of credit is:
   a) Total repaid minus the amount borrowed
   b) The original amount of money borrowed
   c) The cash-rate target of the Reserve Bank
   d) The unused part of the card credit limit
   **Correct:** a
   **Explanation:** The cost of credit is the interest and fees paid on top of the amount borrowed. The amount borrowed itself is not the cost.

5. The maximum establishment fee on a payday loan is:
   a) 4% of the amount borrowed
   b) 20% of the amount borrowed
   c) 12% of wages
   d) Zero, because payday loans charge only interest
   **Correct:** b
   **Explanation:** On a payday loan the establishment fee is capped at 20% of the amount borrowed. The 4% figure is the monthly fee, not the up-front fee. Check the current caps on Moneysmart.

6. A $700 payday loan over 4 months, at the maximum fees, costs in total:
   a) $700.00
   b) $140.00
   c) $952.00
   d) $112.00
   **Correct:** c
   **Explanation:** Fees on a $700 payday loan over 4 months are $140 + $112, so the total repaid is $952. Quoting $700 ignores the fees. You repay more than you borrowed.

7. Since 10 June 2025, buy now pay later providers in Australia must:
   a) Charge interest on every buy now pay later plan
   b) Become banks that are allowed to take deposits
   c) Lend only amounts larger than $2,000
   d) Hold a credit licence and be members of AFCA
   **Correct:** d
   **Explanation:** From 10 June 2025, buy now pay later providers must meet credit licensing rules, including AFCA membership. That does not mean every plan charges interest. Many plans charge fees instead, and a plan with no interest can still have a cost.

8. A comparison rate is useful because it:
   a) Combines the rate and most fees into one yearly rate
   b) Is always lower than the advertised interest rate
   c) Must appear on every credit-card statement
   d) Is set for each loan by the Reserve Bank
   **Correct:** a
   **Explanation:** The comparison rate includes the interest rate and most fees, so it can be higher than the advertised rate, not always lower. It is meant for fixed-term loans, not as a credit-card rule.

9. You can get a free credit report:
   a) Only once in your life
   b) Every 3 months
   c) Only if a bank asks you to
   d) Never
   **Correct:** b
   **Explanation:** You can get a free credit report every 3 months. It is not limited to once in your life. Check again if your details may have changed.

10. Under responsible lending, a licensed lender must not:
    a) Ask the borrower about income and expenses
    b) Check the information the borrower gives
    c) Give the borrower credit that is unsuitable
    d) Give a written assessment if the borrower asks
    **Correct:** c
    **Explanation:** Under responsible lending, the lender must not provide credit that is unsuitable. Asking about income and expenses is something the lender must do, not something it must avoid.

## Short-answer questions

1. **Q:** Why can paying only the minimum on a credit card become expensive?
   **Model answer:** The minimum is a small share of the balance, and a large part of it can go on interest. The remaining balance keeps attracting daily interest. As the balance falls, a percentage minimum can fall too, so the debt shrinks slowly. Paying a fixed amount well above the minimum clears the debt faster.

2. **Q:** What must a lender do under responsible lending, in plain words?
   **Model answer:** The lender must ask about your income, expenses, debts and what you want the credit for. It must take reasonable steps to check what you told it. It must not give you credit that is unsuitable, such as a loan you could not repay without substantial hardship. ASIC enforces these conduct rules.

3. **Q:** A friend says buy now pay later is free money because it charges no interest. What should you tell them?
   **Model answer:** Many BNPL plans charge no interest, but fees can still apply, including late fees. Several plans at once are easy to lose track of. From 10 June 2025 BNPL is regulated as credit, and late payments can affect a credit report. Check the fees and whether the repayments fit the budget.
