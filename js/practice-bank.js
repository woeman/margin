/* Practice bank generated from text/grok-bank. Do not edit by hand. */
const PRACTICE={
 "f1": {
  "checked": "22 December 2026",
  "notes": [
   "Sample practice for WUCB105. Dollar amounts and interest rates marked as examples are illustrative. They are not current market rates."
  ],
  "rules": [
   "Financial Claims Scheme: deposits protected up to $250,000 per account holder per authorised deposit-taking institution (ADI). Source: APRA, https://www.apra.gov.au/financial-claims-scheme-banks-building-societies-and-credit-unions",
   "Current deposit and loan rates: look them up in RBA statistical tables (for example F4 for deposits and F6 for housing). Do not treat the example rates below as today's rates."
  ],
  "examples": [
   {
    "level": "Easy",
    "situation": "A student deposits $18,000 in a savings account. The bank pays 3.5% a year on the deposit and lends the same $18,000 as a home loan at 6.2% a year. (Example rates.)",
    "steps": [
     "Interest the bank pays the saver = $18,000 × 0.035 = $630.00 a year.",
     "Interest the bank charges the borrower = $18,000 × 0.062 = $1,116.00 a year.",
     "Spread in dollars = $1,116.00 − $630.00 = $486.00 a year.",
     "Spread in percentage points = 6.2% − 3.5% = 2.7 percentage points."
    ],
    "answer": "The bank's spread is $486.00 a year, or 2.7 percentage points.",
    "means": "This is indirect finance. The bank stands between the saver and the borrower and earns the gap."
   },
   {
    "level": "Medium",
    "situation": "A company sells 400,000 new shares to the public at $16 each in an initial public offering (IPO). Six months later the same shares trade on the ASX at $18. (Example prices.)",
    "steps": [
     "Money the company raises in the IPO = 400,000 × $16 = $6,400,000.",
     "This first sale is the primary market. The company receives the $6,400,000.",
     "Later ASX trades at $18 are the secondary market. Buyers pay sellers. The company receives $0 from those trades.",
     "Value of 400,000 shares at $18 = 400,000 × $18 = $7,200,000. That $7,200,000 changes hands between investors. It does not go to the company."
    ],
    "answer": "The company raises $6,400,000 in the primary market and $0 from later secondary-market trades.",
    "means": "The primary market funds the issuer. The secondary market gives investors a way to sell."
   },
   {
    "level": "Exam",
    "situation": "Priya has $310,000 in deposit accounts at one Australian bank (one ADI). The bank fails and the government activates the Financial Claims Scheme. (Example balance. The $250,000 cap is the APRA rule checked on 22 December 2026.)",
    "steps": [
     "FCS cover = $250,000 per account holder per ADI.",
     "Protected amount = $250,000.",
     "Amount above the cap = $310,000 − $250,000 = $60,000.",
     "The $60,000 is not covered by the FCS. Priya may still claim it later in the bank's wind-up, but that is not the FCS guarantee.",
     "Shares, bonds and super are not FCS deposits. Spreading money across separately licensed ADIs can extend cover. Two brand names under the same banking licence still count as one ADI."
    ],
    "answer": "$250,000 is protected. $60,000 is above the cap.",
    "means": "The FCS is a deposit safety net with a clear limit. It does not cover every investment."
   }
  ],
  "mcq": [
   [
    "A 9-month Treasury note is traded between investors. Which market is this?",
    [
     "Money market",
     "Capital market",
     "Equity market",
     "Foreign exchange market"
    ],
    0,
    "The money market is for short-term debt of up to one year. The likeliest wrong answer is “Capital market”, because students often call every debt market a capital market. Capital markets are for debt longer than one year, and for shares."
   ],
   [
    "You deposit wages at a credit union. The credit union lends to a local café. What kind of finance is this?",
    [
     "Direct finance",
     "Indirect finance",
     "Primary market issue",
     "A secondary market trade"
    ],
    1,
    "The credit union is an intermediary between saver and borrower. The likeliest wrong answer is “Direct finance”, because money did move from you to a borrower. Direct finance would mean the café borrowed straight from you, with no institution in the middle."
   ],
   [
    "Asset transformation by a bank includes which of these?",
    [
     "Setting the cash-rate target for the banks",
     "Keeping every deposit as cash in the vault",
     "Turning many small deposits into one large loan",
     "Choosing the national inflation target"
    ],
    2,
    "Banks change size, maturity, risk and liquidity. The likeliest wrong answer is “Setting the cash-rate target for the banks”, because students mix up banks and the RBA. The RBA sets a cash-rate target. A bank transforms the deposits it already holds."
   ],
   [
    "Why does a liquid secondary market help a company sell new shares?",
    [
     "The company is paid again each time a share is resold",
     "The RBA must buy any shares the company cannot sell",
     "Secondary trading counts as a type of bank deposit",
     "Investors buy new shares if they know they can sell later"
    ],
    3,
    "Liquidity makes the primary market work. The likeliest wrong answer is “The company is paid again each time a share is resold”. In the secondary market the company gets no new money. Later buyers pay later sellers."
   ],
   [
    "Which of these is a deficit unit?",
    [
     "A builder that needs a loan to buy equipment",
     "A household that spends less than it earns",
     "A student whose income is larger than spending this month",
     "A bank acting only as a go-between"
    ],
    0,
    "A deficit unit needs more funds than it has. The likeliest wrong answer is “A bank acting only as a go-between”. A bank can be an intermediary. The builder is the one short of funds."
   ],
   [
    "A 3-year company bond is a capital-market instrument because:",
    [
     "It is always sold on the ASX share board",
     "Its term is longer than one year",
     "It is a bank deposit",
     "It matures in 90 days"
    ],
    1,
    "Capital markets cover longer-term debt and shares. The likeliest wrong answer is “It matures in 90 days”, which would be a money-market instrument. Term, not the issuer's name, splits the two markets."
   ],
   [
    "Direct finance happens when:",
    [
     "You leave cash in a transaction account",
     "A bank uses your deposit to fund a car loan",
     "A company sells bonds straight to investors",
     "APRA pays an FCS claim"
    ],
    2,
    "Direct finance means the borrower raises funds from investors without a bank lending on its own books. The likeliest wrong answer is “A bank uses your deposit to fund a car loan”, which is indirect finance."
   ],
   [
    "Liquidity, in this topic, mainly means:",
    [
     "The cash-rate target that the Reserve Bank sets",
     "How fast consumer prices are rising each year",
     "The cash dividend paid on a company's shares",
     "How easily an asset turns into cash without a big loss"
    ],
    3,
    "A secondary market adds liquidity. The likeliest wrong answer is “The cash-rate target that the Reserve Bank sets”. Students hear \"liquid\" and think of the cash rate. Here it means ease of sale."
   ],
   [
    "Households as a group are often surplus units. What does that allow?",
    [
     "Households can lend spare funds to firms and governments",
     "Households as a group are always short of funds",
     "Firms as a group never need to borrow funds",
     "Only banks can ever be described as surplus units"
    ],
    0,
    "Surplus units have spare funds to lend. The likeliest wrong answer is “Firms as a group never need to borrow funds”. Many firms are deficit units and do need to borrow."
   ],
   [
    "Which statement about the Australian financial system is right?",
    [
     "Only the big four banks can move funds from savers to borrowers",
     "Markets, intermediaries and regulators all play a part",
     "The secondary market is where new shares are first sold",
     "Money-market debt always lasts more than ten years"
    ],
    1,
    "The system has several parts. The likeliest wrong answer is “Only the big four banks can move funds from savers to borrowers”. Banks matter, but markets and other intermediaries also move funds, and regulators set the rules."
   ]
  ],
  "short": [
   [
    "Explain the difference between the money market and the capital market. Give one Australian-style example of each.",
    "The money market trades short-term debt, up to one year, such as a 90-day bank bill. The capital market trades longer-term debt and shares, such as a 5-year government bond or shares on the ASX. The split is about time to maturity and the type of claim, not about which city the trade happens in."
   ],
   [
    "What is asset transformation? Give two ways a bank does it.",
    "Asset transformation means changing the size, maturity, risk or liquidity of funds. A bank pools many small deposits into one large home loan. It also takes deposits you can withdraw today and makes loans that last many years. Pooling many borrowers also spreads risk."
   ],
   [
    "A friend says, \"If my bank fails, the government will repay every dollar I have there, and also my shares.\" What is wrong with this?",
    "If the Financial Claims Scheme is activated, APRA protects deposits up to $250,000 per account holder per ADI. Amounts above that cap are not covered by the FCS. Shares are not deposits, so the FCS does not cover them. Check APRA for the current cap and which accounts qualify."
   ]
  ]
 },
 "f2": {
  "checked": "22 December 2026",
  "notes": [
   "Sample practice for WUCB105. Fees, returns and wages marked as examples are illustrative."
  ],
  "rules": [
   "Super guarantee: the ATO lists 12% from 1 July 2025, and 12% for 1 July 2026 to 30 June 2027. From 1 July 2026, Payday Super means employers pay super on each payday, and the base is qualifying earnings. The ATO says qualifying earnings are the payments included when calculating super guarantee: ordinary time earnings, all commissions, salary sacrifice amounts that would have been qualifying earnings, and certain payments under the expanded definition of employee. Source: ATO, https://www.ato.gov.au/tax-rates-and-codes/key-superannuation-rates-and-thresholds/super-guarantee (page last updated 17 April 2026) and https://www.ato.gov.au/businesses-and-organisations/super-for-employers/paying-super-on-payday/what-payments-are-qualifying-earnings (page last updated 2 September 2026). Look up the current rate on the ATO site before you rely on it. The course notes still say ordinary time earnings.",
   "Only ADIs (banks, credit unions, building societies) may take deposits from the public. APRA supervises ADIs. Source for the FCS deposit net: APRA FCS pages, checked the same day."
  ],
  "examples": [
   {
    "level": "Easy",
    "situation": "You invest $12,000 in a managed fund that earns 7% a year before fees. Fund A charges 0.4% a year. Fund B charges 1.2% a year. (Example figures.)",
    "steps": [
     "Net return: Fund A = 7% − 0.4% = 6.6%. Fund B = 7% − 1.2% = 5.8%.",
     "After 1 year: A = $12,000 × 1.066 = $12,792.00.",
     "After 1 year: B = $12,000 × 1.058 = $12,696.00.",
     "Gap after 1 year = $12,792.00 − $12,696.00 = $96.00."
    ],
    "answer": "Fund A ends the year $96.00 ahead.",
    "means": "A fee is taken every year. Even a small gap already shows after one year. A managed fund is an investment: its value can fall."
   },
   {
    "level": "Medium",
    "situation": "The same $12,000 stays in Fund A or Fund B for 8 years, with the same net returns of 6.6% and 5.8%. (Example figures.)",
    "steps": [
     "Use FV = PV × (1 + r)ⁿ, with yearly compounding.",
     "Fund A: $12,000 × 1.066⁸ = $20,009.62.",
     "Fund B: $12,000 × 1.058⁸ = $18,839.38.",
     "Gap after 8 years = $20,009.62 − $18,839.38 = $1,170.24.",
     "The 1-year gap was only $96.00. Over 8 years the gap is much larger, because the fee also costs you the return that money would have earned."
    ],
    "answer": "After 8 years Fund A is ahead by $1,170.24.",
    "means": "Compare funds on fees as well as on last year's return. Compounding makes a yearly fee expensive."
   },
   {
    "level": "Exam",
    "situation": "Jordan works casual shifts and earns $540 a week in qualifying earnings for 48 weeks. The super guarantee is 12% of qualifying earnings. (Example wage. The 12% rate and the qualifying-earnings base are the ATO figures checked on 22 December 2026; confirm them on the ATO site.)",
    "steps": [
     "Super for one week = $540 × 0.12 = $64.80.",
     "Super for 48 weeks = $64.80 × 48 = $3,110.40.",
     "The employer pays this on top of the wage, into Jordan's super fund. It is not paid as cash in the pay packet.",
     "A super fund is not an ADI. It cannot offer an everyday transaction account like a bank. The money is invested for retirement."
    ],
    "answer": "The employer should pay $64.80 a week, or $3,110.40 over 48 weeks.",
    "means": "Super is compulsory long-term saving run by a fund, not a bank deposit you can spend this week."
   }
  ],
  "mcq": [
   [
    "Which body may legally take deposits from the public in Australia?",
    [
     "A super fund that invests for retirement",
     "An authorised deposit-taking institution",
     "A managed fund that pools investor money",
     "A payday lender that offers small loans"
    ],
    1,
    "Only ADIs may take deposits. The likeliest wrong answer is “A super fund that invests for retirement”, because super funds hold a lot of money. Holding savings for retirement is not the same as taking bank deposits."
   ],
   [
    "Who owns a customer-owned bank or credit union?",
    [
     "The Reserve Bank of Australia",
     "The corporate regulator, called ASIC",
     "Its members, who are also its customers",
     "Foreign governments, rather than customers"
    ],
    2,
    "Mutual ADIs are owned by members. The likeliest wrong answer is “The Reserve Bank of Australia”. The RBA is the central bank. It does not own credit unions."
   ],
   [
    "Why must a bank keep more liquid assets than a super fund usually needs?",
    [
     "Super funds are banned from investing member money",
     "Banks, not the RBA, set the cash-rate target",
     "Super funds take overnight deposits from the public",
     "Bank customers can withdraw deposits at short notice"
    ],
    3,
    "Depositors can ask for their money back quickly. The likeliest wrong answer is “Super funds take overnight deposits from the public”. Super funds do not take public deposits. Their members usually cannot withdraw until retirement, so the fund can hold longer-term assets."
   ],
   [
    "General insurance mainly works by:",
    [
     "Pooling premiums so the many pay the claims of the few",
     "Promising every policyholder a yearly investment profit",
     "Taking household deposits and making home loans",
     "Setting the legal super guarantee contribution rate"
    ],
    0,
    "Risk pooling shares the cost of losses. The likeliest wrong answer is “Taking deposits and making home loans”, which is what an ADI does. An insurer collects premiums and pays claims. It is not a bank."
   ],
   [
    "A non-bank lender is different from a bank mainly because it:",
    [
     "It is not allowed to lend any money",
     "It does not take deposits from the public",
     "It is owned and supervised by APRA",
     "It sets the official cash-rate target"
    ],
    1,
    "Non-bank lenders raise funds in markets instead of taking deposits. The likeliest wrong answer is “It is not allowed to lend any money”. They do lend. What they do not do is take deposits."
   ],
   [
    "Life insurers are contractual savings institutions because they:",
    [
     "Must keep every dollar in cash overnight",
     "Must offer everyday transaction accounts",
     "Receive regular premiums and can invest long term",
     "Cannot invest, because claims arrive every day"
    ],
    2,
    "Regular premiums let life insurers invest for years. The likeliest wrong answer is “Must keep every dollar in cash overnight”. Banks, not life insurers, face daily withdrawal risk on transaction deposits."
   ],
   [
    "What is the big four in Australian banking?",
    [
     "APRA, ASIC, the RBA and the ACCC",
     "Four types of super fund",
     "Four cash-rate meetings",
     "CBA, Westpac, NAB and ANZ"
    ],
    3,
    "The big four are the four largest shareholder-owned banks. The likeliest wrong answer is “APRA, ASIC, the RBA and the ACCC”, which is a list of regulators (the Council of Financial Regulators is RBA, APRA, ASIC and Treasury, not the ACCC). Banks and regulators are different groups."
   ],
   [
    "A managed fund helps a small investor mainly by:",
    [
     "Pooling money so the investor can hold a mix of assets",
     "Guaranteeing the same yearly return as a term deposit",
     "Offering an FCS guarantee on the managed-fund unit price",
     "Paying the employer super guarantee on your behalf"
    ],
    0,
    "Pooling gives access to a wider mix of assets. The likeliest wrong answer is “Guaranteeing the same return as a term deposit”. A managed fund does not guarantee a bank-style return. The unit price can fall. The FCS covers eligible ADI deposits, not managed-fund units."
   ],
   [
    "Buy now pay later providers are best described, in this topic, as:",
    [
     "ADIs that are allowed to take deposits",
     "Credit providers at the edge of banking",
     "Another name for the central bank",
     "Life insurers that pay death claims"
    ],
    1,
    "BNPL is a form of credit offered through apps, often by non-banks. The likeliest wrong answer is “ADIs that are allowed to take deposits”. BNPL providers do not become banks just because they let you pay later."
   ],
   [
    "APRA's job with banks, insurers and super funds is mainly to:",
    [
     "Set each bank's advertised savings rate",
     "Run the ASX",
     "Supervise safety and soundness",
     "Collect income tax"
    ],
    2,
    "APRA is the prudential supervisor. The likeliest wrong answer is “Set each bank's advertised savings rate”. Banks set their own advertised rates. APRA cares whether the institution can keep its promises."
   ]
  ],
  "short": [
   [
    "What is an ADI, and name the three kinds taught in this topic.",
    "An authorised deposit-taking institution is a body allowed to take deposits from the public. The three kinds are banks, credit unions and building societies. APRA supervises them. Super funds, insurers and managed funds are not ADIs, even though they hold people's money."
   ],
   [
    "Explain risk pooling with a car-insurance example.",
    "Many drivers each pay a premium. Only a few have a crash in a given year. The premiums of the many pay the claims of the few. No single driver has to meet the full cost of a crash alone. That is the core job of a general insurer."
   ],
   [
    "Why can a 0.8 percentage point fee gap matter more after many years than after one year?",
    "The fee comes off every year. The money you lose in fees also loses the return it would have earned. Because of compounding, the dollar gap grows faster than \"fee times years\". Over a long holding period, a higher fee can cost far more than the first-year difference."
   ]
  ]
 },
 "f3": {
  "checked": "22 December 2026",
  "notes": [
   "Sample practice for WUCB105. Interest rates and inflation rates in the examples are illustrative. They are not today's cash rate or CPI."
  ],
  "rules": [
   "The RBA aims to keep inflation between 2% and 3% on average. Source: RBA, https://www.rba.gov.au/monetary-policy/inflation-target.html",
   "The cash rate is the interest rate on unsecured overnight loans between banks. The Monetary Policy Board sets a target for it. Source: RBA, https://www.rba.gov.au/statistics/cash-rate/",
   "The cash rate changes. Look up the current target on the RBA cash-rate page. This file does not treat any cash-rate number as today's rate."
  ],
  "examples": [
   {
    "level": "Easy",
    "situation": "A term deposit pays 4.8% a year. Inflation is 2.6% a year. (Example rates.)",
    "steps": [
     "Approximate real rate ≈ nominal rate − inflation.",
     "Real ≈ 4.8% − 2.6% = 2.2%."
    ],
    "answer": "The approximate real return is 2.2% a year.",
    "means": "Your buying power grows by about 2.2%, not by the full 4.8% on the ad."
   },
   {
    "level": "Medium",
    "situation": "Same example: nominal rate 4.8%, inflation 2.6%. Use the exact Fisher formula.",
    "steps": [
     "Exact: (1 + nominal) = (1 + real) × (1 + inflation).",
     "So 1 + real = (1 + nominal) ÷ (1 + inflation) = 1.048 ÷ 1.026 = 1.021442495.",
     "Real = 1.021442495 − 1 = 0.021442495 = 2.14%.",
     "The approximation gave 2.2%. The exact figure is a little lower."
    ],
    "answer": "The exact real rate is 2.14% a year.",
    "means": "Use the approximation for a quick check. Use the exact formula when the question asks for it."
   },
   {
    "level": "Exam",
    "situation": "A lender wants a real return of 1.8%. Expected inflation is 2.9%. (Example rates.) Find the nominal rate two ways.",
    "steps": [
     "Approximate nominal ≈ real + inflation = 1.8% + 2.9% = 4.7%.",
     "Exact: 1 + nominal = (1.018) × (1.029) = 1.047522.",
     "Nominal = 1.047522 − 1 = 0.047522 = 4.75%.",
     "The approximation is close, but the exact nominal rate is 4.75%."
    ],
    "answer": "About 4.7% with the shortcut, and 4.75% with the exact formula.",
    "means": "When inflation is higher, lenders ask for a higher nominal rate so the real return does not shrink."
   }
  ],
  "mcq": [
   [
    "The cash rate is the interest rate on:",
    [
     "A typical household credit-card balance",
     "A ten-year Commonwealth government bond",
     "Overnight loans between Australian banks",
     "A standard student savings account"
    ],
    2,
    "The cash rate is the overnight interbank rate. The likeliest wrong answer is “A typical household credit-card balance”. Card rates are set by card issuers and are usually much higher than the cash rate."
   ],
   [
    "Who sets the target for the cash rate?",
    [
     "The big four banks together",
     "The ASX",
     "Each commercial bank on its own",
     "The RBA Monetary Policy Board"
    ],
    3,
    "The RBA Board sets the target. The likeliest wrong answer is “The big four banks together”. Banks set their own customer rates. They do not set the cash-rate target."
   ],
   [
    "A savings account pays 5%. Inflation is 3%. The approximate real rate is:",
    [
     "2%",
     "8%",
     "3%",
     "5%"
    ],
    0,
    "Real ≈ 5% − 3% = 2%. The exact real rate is 1.94%, which is close. The likeliest wrong answer is “8%”, which adds the two rates. Adding would be a nominal-style mix-up, not a real return."
   ],
   [
    "If the RBA raises the cash-rate target, what usually happens next?",
    [
     "Every shop price falls the following morning",
     "Bank funding costs rise, so many rates rise too",
     "The inflation target is cancelled the same day",
     "Existing bank loans all become interest-free"
    ],
    1,
    "A higher cash rate lifts the cost of short-term bank funding. The likeliest wrong answer is “Every shop price falls the following morning”. Prices do not reset overnight. Spending may slow over time, which can ease inflation later."
   ],
   [
    "A risk premium is:",
    [
     "Another name for the cash-rate target",
     "A bank fee charged for using an ATM",
     "Extra interest paid by a riskier borrower",
     "The Reserve Bank inflation target"
    ],
    2,
    "Riskier borrowers pay more because default is more likely. The likeliest wrong answer is “Another name for the cash-rate target”. The cash rate is a benchmark. The risk premium is the extra above a safer rate."
   ],
   [
    "An inverted yield curve means:",
    [
     "Long-term rates are above short-term rates",
     "All rates are equal to inflation",
     "The cash rate is zero",
     "Short-term rates are above long-term rates"
    ],
    3,
    "The curve slopes down. The likeliest wrong answer is “Long-term rates are above short-term rates”, which is the usual upward slope. Students often reverse the two."
   ],
   [
    "A rise of 0.25 percentage points is the same as:",
    [
     "25 basis points",
     "A 0.25% rise on the old rate",
     "A doubling of the rate",
     "25% inflation"
    ],
    0,
    "One basis point is 0.01 percentage point, so 0.25 percentage points = 25 basis points. The likeliest wrong answer is “A 0.25% rise on the old rate”. From 4.00% to 4.25% is a rise of 0.25 percentage points, which would be about a 6.25% rise relative to 4.00%, not a 0.25% rise."
   ],
   [
    "Why can two loans with the same term have different interest rates?",
    [
     "The RBA sets a separate cash rate for each person",
     "The riskier borrower usually pays a higher rate",
     "Inflation is different in each suburb by law",
     "Deposit rates must equal loan rates"
    ],
    1,
    "Risk premiums differ. The likeliest wrong answer is “The RBA sets a separate cash rate for each person”. There is one cash-rate target. Customer rates still differ with risk, costs and competition."
   ],
   [
    "The RBA's inflation aim, checked on the RBA site on 22 December 2026, is:",
    [
     "Exactly zero inflation in every month",
     "The same number as the cash-rate target",
     "Between 2% and 3% a year, on average",
     "As high as the Board chooses to set it"
    ],
    2,
    "The RBA aims to keep inflation between 2% and 3% on average. The likeliest wrong answer is “Exactly zero inflation in every month”. Low and stable inflation is not the same as zero inflation every month. Check the RBA site if the wording of the target changes."
   ],
   [
    "A student says, \"My home-loan rate is the cash rate.\" What is the best correction?",
    [
     "Home-loan rates are published and set by the ABS",
     "The cash rate is always equal to the inflation rate",
     "Home loans in Australia carry no interest rate",
     "The bank sets the home-loan rate above the cash rate"
    ],
    3,
    "The cash rate influences mortgage rates. It is not the rate on the loan contract. The likeliest wrong answer is “The cash rate is always equal to the inflation rate”. The cash rate and inflation are different numbers."
   ]
  ],
  "short": [
   [
    "What is the difference between a nominal interest rate and a real interest rate?",
    "The nominal rate is the stated rate, such as the rate on a term-deposit ad. The real rate is the nominal rate after inflation. It shows how much buying power grows. If the deposit pays 4.8% and prices rise 2.6%, the approximate real return is 2.2%."
   ],
   [
    "How can a cash-rate rise reach a household with a variable home loan?",
    "The cash rate is the overnight rate between banks. If the RBA lifts the target, banks' short-term funding usually costs more. Many banks then raise variable mortgage rates. Monthly repayments rise, so the household has less left to spend. Banks may not pass on the full change."
   ],
   [
    "Why do longer loans usually pay a higher interest rate than very short loans?",
    "A longer loan locks the lender in for more time. More can go wrong, including unexpected inflation. Lenders usually want a term premium, which is extra interest for waiting longer. That is one reason a yield curve often slopes up. A downward slope is called an inverted yield curve."
   ]
  ]
 },
 "f4": {
  "checked": "",
  "notes": [
   "Sample practice for WUCB105. All dollar amounts and interest rates here are examples, not current bank rates. Look up deposit rates in RBA statistical table F4 if you need a live figure.",
   "Use only the methods for this topic: simple interest, compound future value, present value, and the Rule of 72."
  ],
  "rules": [],
  "examples": [
   {
    "level": "Easy",
    "situation": "Mei puts $2,200 in an account that pays 3% simple interest for 4 years. (Example figures.)",
    "steps": [
     "Simple interest I = P × r × t.",
     "I = $2,200 × 0.03 × 4 = $264.00.",
     "Future value FV = P + I = $2,200 + $264.00 = $2,464.00.",
     "Check with FV = P(1 + rt) = $2,200 × (1 + 0.03 × 4) = $2,200 × 1.12 = $2,464.00."
    ],
    "answer": "Interest is $264.00. The account grows to $2,464.00.",
    "means": "Simple interest is paid only on the original $2,200. Interest is not added to the balance along the way."
   },
   {
    "level": "Medium",
    "situation": "The same kind of saving: $1,800 for 6 years at 3.5% a year. Compare simple interest with yearly compounding. (Example figures.)",
    "steps": [
     "Simple interest = $1,800 × 0.035 × 6 = $378.00. Simple FV = $1,800 + $378.00 = $2,178.00.",
     "Compound FV = PV × (1 + r)ⁿ = $1,800 × 1.035⁶.",
     "1.035⁶ = 1.229255. So FV = $1,800 × 1.229255 = $2,212.66.",
     "Gap = $2,212.66 − $2,178.00 = $34.66.",
     "The extra $34.66 is interest on earlier interest."
    ],
    "answer": "Compound FV is $2,212.66, which is $34.66 more than simple FV of $2,178.00.",
    "means": "Compounding pulls ahead of simple interest. The gap grows if you leave the money longer."
   },
   {
    "level": "Exam",
    "situation": "You need $6,000 in 3 years for a laptop and course costs. The account pays 4% a year, compounded yearly. Also use the Rule of 72 at 8%. (Example figures.)",
    "steps": [
     "Present value PV = FV ÷ (1 + r)ⁿ.",
     "1.04³ = 1.124864.",
     "PV = $6,000 ÷ 1.124864 = $5,333.98.",
     "You must deposit $5,333.98 today. Do not multiply: $6,000 × 1.04³ would make the present value larger than $6,000, which is wrong.",
     "Rule of 72: years to double ≈ 72 ÷ 8 = 9 years. Check: 1.08⁹ = 1.9990, which is almost 2."
    ],
    "answer": "Deposit $5,333.98 today. At 8%, money roughly doubles in 9 years.",
    "means": "Present value is compound growth run backwards. A dollar later is worth less than a dollar today."
   }
  ],
  "mcq": [
   [
    "$900 at 5% simple interest for 2 years earns interest of:",
    [
     "$92.25",
     "$45.00",
     "$990.00",
     "$90.00"
    ],
    3,
    "I = 900 × 0.05 × 2 = $90.00. The likeliest wrong answer is “$92.25”, which is compound interest for 2 years (900 × 1.05² − 900). Use simple interest when the question says simple."
   ],
   [
    "The same $900 grows, with simple interest, to:",
    [
     "$990.00",
     "$90.00",
     "$992.25",
     "$1,800.00"
    ],
    0,
    "FV = 900 + 90 = $990.00. The likeliest wrong answer is “$992.25”, the compound future value. Simple future value adds interest only on the principal."
   ],
   [
    "$1,400 invested at 4% compounded yearly for 5 years grows to:",
    [
     "$1,680.00",
     "$1,703.31",
     "$1,400.00",
     "$280.00"
    ],
    1,
    "FV = 1,400 × 1.04⁵ = 1,400 × 1.216653 = $1,703.31. The likeliest wrong answer is “$1,680.00”, which is simple interest: 1,400 × (1 + 0.04 × 5). The question says compounded, so use (1 + r)ⁿ."
   ],
   [
    "You will receive $4,500 in 2 years. The rate is 6% compounded yearly. The present value is closest to:",
    [
     "$5,056.20",
     "$4,500.00",
     "$4,004.98",
     "$3,960.00"
    ],
    2,
    "PV = 4,500 ÷ 1.06² = 4,500 ÷ 1.1236 = $4,004.98. The likeliest wrong answer is “$5,056.20”, which multiplies by 1.06² instead of dividing. Present value must be smaller than the future amount when the rate is positive."
   ],
   [
    "Using the Rule of 72, money at 9% a year roughly doubles in:",
    [
     "9 years",
     "72 years",
     "2 years",
     "8 years"
    ],
    3,
    "72 ÷ 9 = 8 years. Check: 1.09⁸ = 1.9926, close to 2. The likeliest wrong answer is “9 years”, which just copies the interest rate."
   ],
   [
    "Compound interest differs from simple interest because compound interest:",
    [
     "Is paid on the principal and on earlier interest",
     "Is paid only on the original principal amount",
     "Ignores the interest rate charged on the balance",
     "Always equals the Reserve Bank cash-rate target"
    ],
    0,
    "Compounding earns interest on interest. The likeliest wrong answer is “Is paid only on the original principal”, which describes simple interest."
   ],
   [
    "If the interest rate rises and the future amount stays the same, present value:",
    [
     "Rises",
     "Falls",
     "Stays the same",
     "Becomes equal to the cash rate"
    ],
    1,
    "A higher rate means money grows faster, so you need less today to hit the same future target. The likeliest wrong answer is “Rises”. Students mix up future value, which rises with the rate, and present value, which falls."
   ],
   [
    "$2,500 borrowed for 1 year at 4.5% is repaid as a single amount of:",
    [
     "$2,500.00",
     "$112.50",
     "$2,612.50",
     "$2,545.00"
    ],
    2,
    "For one year, repayment = 2,500 × 1.045 = $2,612.50. Interest is $112.50. The likeliest wrong answer is “$112.50”, which is only the interest, not the full repayment."
   ],
   [
    "Turn 3.5% into a decimal before you use it. 3.5% is:",
    [
     "3.500",
     "0.350",
     "35.00",
     "0.035"
    ],
    3,
    "Divide by 100: 3.5 ÷ 100 = 0.035. The likeliest wrong answer is “0.350”, which is 35%. Using 3.5 in (1 + r) makes the growth factor far too big."
   ],
   [
    "Discounting means:",
    [
     "Finding what a future amount is worth today",
     "Adding interest forward to a present amount",
     "Ignoring the effect of time on money",
     "Using only simple interest, never compounding"
    ],
    0,
    "Discounting is present-value work. The likeliest wrong answer is “Adding interest forward to a present amount”, which is compounding forward to a future value."
   ],
   [
    "Over a long period, with a positive rate, compound future value is usually:",
    [
     "Smaller than simple future value",
     "Larger than simple future value",
     "Equal to the principal",
     "Unrelated to time"
    ],
    1,
    "Interest on interest makes compounding pull ahead. The likeliest wrong answer is “Smaller than simple future value”. After one year the two can match; after several years compound is larger."
   ],
   [
    "You need $4,800 in 4 years and the rate is 5%. The present value is closest to:",
    [
     "$5,834.43",
     "$4,800.00",
     "$3,840.00",
     "$3,948.97"
    ],
    3,
    "PV = 4,800 ÷ 1.05⁴ = 4,800 ÷ 1.215506 = $3,948.97. The likeliest wrong answer is $5,834.43, which multiplies by 1.05⁴ instead of dividing. Present value must be smaller than the future amount when the rate is positive."
   ],
   [
    "The principal is:",
    [
     "The amount of money you start with",
     "The interest that starting amount earns",
     "The number of years the money is held",
     "The inflation rate over the same years"
    ],
    0,
    "Principal is the starting amount. The likeliest wrong answer is “The interest that starting amount earns”. Interest is what the principal earns, not the principal itself."
   ],
   [
    "$3,000 at 4% simple interest for 3 years earns:",
    [
     "$120.00",
     "$3,360.00",
     "$360.00",
     "$3,000.00"
    ],
    2,
    "I = 3,000 × 0.04 × 3 = $360.00. The likeliest wrong answer is $120.00, which uses 1 year only. Remember to multiply by t. $3,360.00 is the future value, not the interest."
   ],
   [
    "Which statement is right?",
    [
     "A dollar today is worth less than a dollar in five years if interest rates are positive",
     "A dollar today is worth more than a dollar in five years if it can earn interest",
     "Time never changes the value of money",
     "Present value is always larger than future value"
    ],
    1,
    "That is the time value of money. The likeliest wrong answer is “A dollar today is worth less than a dollar in five years if interest rates are positive”, which reverses the idea. With a positive rate, today's dollar can grow, so waiting has an opportunity cost."
   ]
  ],
  "short": [
   [
    "Why is a dollar today worth more than a dollar in three years?",
    "A dollar today can be saved or invested and earn interest. In three years it can grow to more than a dollar. A dollar paid in three years cannot earn that interest in the meantime. That is the time value of money."
   ],
   [
    "When should you use simple interest, and when compound interest?",
    "Use simple interest only when the question says interest is paid on the original principal alone. Otherwise use compound interest: FV = PV × (1 + r)ⁿ. Compounding is the usual case for savings accounts that add interest to the balance."
   ],
   [
    "A student multiplies $6,000 by 1.04³ to find a present value. What went wrong?",
    "Multiplying by 1.04³ finds a future value. Present value runs the formula backwards, so you divide: PV = 6,000 ÷ 1.04³. With a positive rate, present value must be smaller than $6,000. The multiply step gives a number larger than $6,000, which cannot be right."
   ]
  ]
 },
 "f5": {
  "checked": "",
  "notes": [
   "Sample practice for WUCB105. All rates and dollar amounts here are examples. For live card or deposit rates, look up RBA statistical tables (F4 for deposits, F5 for credit cards). Do not treat the example rates as today's rates.",
   "Methods used: FV = PV(1 + r/m)^(m × n), EAR = (1 + APR/m)^m − 1, i = (FV ÷ PV)^(1/n) − 1, and n = ln(FV ÷ PV) ÷ ln(1 + i)."
  ],
  "rules": [],
  "examples": [
   {
    "level": "Easy",
    "situation": "A savings account quotes 4.8% APR, compounded monthly. (Example rate.) What is the EAR?",
    "steps": [
     "m = 12. Periodic rate = 0.048 ÷ 12 = 0.004.",
     "EAR = (1 + 0.048 ÷ 12)¹² − 1 = 1.004¹² − 1.",
     "1.004¹² = 1.049070.",
     "EAR = 1.049070 − 1 = 0.049070 = 4.91%."
    ],
    "answer": "The EAR is 4.91%.",
    "means": "You earn a little more than 4.8% over a year, because monthly interest itself earns interest. Compare accounts with EAR, not APR."
   },
   {
    "level": "Medium",
    "situation": "$2,500 is saved for 3 years at 6% a year, compounded monthly. (Example figures.)",
    "steps": [
     "FV = PV × (1 + r/m)^(m × n).",
     "r/m = 0.06 ÷ 12 = 0.005. Number of months = 12 × 3 = 36.",
     "1.005³⁶ = 1.196681.",
     "FV = $2,500 × 1.196681 = $2,991.70.",
     "If the same 6% compounded only yearly: $2,500 × 1.06³ = $2,977.54.",
     "Monthly compounding adds $2,991.70 − $2,977.54 = $14.16."
    ],
    "answer": "$2,991.70 with monthly compounding.",
    "means": "When you divide the yearly rate by m, you must also multiply the years by m. More frequent compounding raises the future value."
   },
   {
    "level": "Exam",
    "situation": "Part A: $6,000 grows to $9,000 in 6 years, compounded yearly. Find the rate. Part B: How long for $4,000 to reach $7,500 at 5% compounded yearly? (Example figures.)",
    "steps": [
     "i = (FV ÷ PV)^(1/n) − 1.",
     "FV ÷ PV = 9,000 ÷ 6,000 = 1.5.",
     "1.5^(1/6) = 1.069913.",
     "i = 1.069913 − 1 = 0.069913 = 6.99% a year.",
     "n = ln(FV ÷ PV) ÷ ln(1 + i).",
     "FV ÷ PV = 7,500 ÷ 4,000 = 1.875.",
     "ln(1.875) = 0.628609. ln(1.05) = 0.048790.",
     "n = 0.628609 ÷ 0.048790 = 12.88 years.",
     "A common mistake is (7,500 − 4,000) ÷ 4,000 ÷ 0.05 = 17.5 years. That uses simple interest and is wrong here."
    ],
    "answer": "The rate is 6.99% a year. The wait is 12.88 years.",
    "means": "You can rearrange the compound formula to find an unknown rate or an unknown time. Use the ln button for time."
   }
  ],
  "mcq": [
   [
    "For the same APR, which compounding gives the highest EAR?",
    [
     "Daily",
     "Yearly",
     "Half-yearly",
     "Monthly"
    ],
    0,
    "More compounding periods mean more interest on interest. The likeliest wrong answer is “Monthly”. Monthly is higher than yearly, but daily is higher still."
   ],
   [
    "EAR is the better rate for comparing two accounts because it:",
    [
     "Leaves out how often interest is compounded",
     "Puts different compounding on one yearly basis",
     "Is always a smaller number than the APR",
     "Is set by the Reserve Bank of Australia"
    ],
    1,
    "EAR shows the true yearly rate after compounding. The likeliest wrong answer is “Is always a smaller number than the APR”. When compounding is more than once a year, EAR is higher than APR, not lower."
   ],
   [
    "7.2% APR compounded quarterly has an EAR of:",
    [
     "7.20%",
     "1.80%",
     "7.40%",
     "28.80%"
    ],
    2,
    "EAR = (1 + 0.072/4)⁴ − 1 = (1.018)⁴ − 1 = 7.40%. The likeliest wrong answer is “7.20%”, which just repeats the APR. Quarterly compounding makes EAR a bit higher than 7.2%."
   ],
   [
    "$4,000 at 5% compounded half-yearly for 2 years grows to:",
    [
     "$4,410.00",
     "$4,000.00",
     "$400.00",
     "$4,415.25"
    ],
    3,
    "m = 2, periods = 4, periodic rate = 0.025. FV = 4,000 × 1.025⁴ = 4,000 × 1.103813 = $4,415.25. The likeliest wrong answer is “$4,410.00”, $4,410.00, which is yearly compounding: 4,000 × 1.05²."
   ],
   [
    "Bank A offers 5.2% compounded yearly. Bank B offers 5.1% compounded monthly. For a saver:",
    [
     "B is better, because B's EAR is 5.22%",
     "A is better, because 5.2% is larger than 5.1%",
     "They are identical",
     "The RBA picks the winner"
    ],
    0,
    "A's EAR is 5.20%. B's EAR = (1 + 0.051/12)¹² − 1 = 5.22%. The likeliest wrong answer is “A is better, because 5.2% is larger than 5.1%”. Comparing APRs without checking compounding can pick the worse account."
   ],
   [
    "A card quotes 19.5% APR compounded daily. The EAR is closest to:",
    [
     "19.50%",
     "21.52%",
     "0.05%",
     "19.5 × 365"
    ],
    1,
    "EAR = (1 + 0.195/365)³⁶⁵ − 1 = 21.52%. The likeliest wrong answer is “19.50%”. Daily compounding on a high APR opens a clear gap between APR and EAR."
   ],
   [
    "To solve for the number of years in FV = PV(1 + i)ⁿ you need:",
    [
     "The cash rate",
     "Simple interest only",
     "The ln function",
     "The CPI"
    ],
    2,
    "n = ln(FV ÷ PV) ÷ ln(1 + i). The likeliest wrong answer is “Simple interest only”. Simple interest cannot undo compounding."
   ],
   [
    "$1,800 at 5.4% compounded half-yearly for 3 years grows to:",
    [
     "$2,107.63",
     "$1,800.00",
     "$291.60",
     "$2,112.01"
    ],
    3,
    "Periods = 6, periodic rate = 0.027. FV = 1,800 × 1.027⁶ = 1,800 × 1.173337 = $2,112.01. The likeliest wrong answer is “$2,107.63”, $2,107.63, which wrongly compounds yearly for 3 years: 1,800 × 1.054³."
   ],
   [
    "$5,000 grows to $6,500 in 4 years. The yearly compound rate is closest to:",
    [
     "6.78%",
     "7.50%",
     "30.00%",
     "4.00%"
    ],
    0,
    "i = (6,500 ÷ 5,000)^(1/4) − 1 = 1.3^0.25 − 1 = 6.78%. The likeliest wrong answer is “7.50%”, (6,500 − 5,000) ÷ 5,000 ÷ 4 = 7.50%, which is “7.50%” simple-interest average and ignores compounding."
   ],
   [
    "$3,000 grows to $4,500 at 3.6% compounded yearly. The time needed is closest to:",
    [
     "13.89 years",
     "11.46 years",
     "3.60 years",
     "50 years"
    ],
    1,
    "n = ln(4,500 ÷ 3,000) ÷ ln(1.036) = ln(1.5) ÷ ln(1.036) = 11.46 years. The likeliest wrong answer is “13.89 years”, (4,500 − 3,000) ÷ 3,000 ÷ 0.036 = 13.89 years, the simple-interest shortcut."
   ],
   [
    "APR is:",
    [
     "Always the same yearly figure as the EAR",
     "Another name for the inflation rate",
     "The quoted yearly rate, before compounding",
     "A dividend paid on ordinary shares"
    ],
    2,
    "APR is the headline yearly rate. The likeliest wrong answer is “Always the same yearly figure as the EAR”. APR equals EAR only when interest compounds once a year."
   ],
   [
    "If you use r/m in the future-value formula, the exponent must be:",
    [
     "m × n",
     "n only",
     "m only",
     "r × n"
    ],
    0,
    "Monthly compounding for 3 years is 36 periods, not 3. The likeliest wrong answer is “n only”. Leaving the exponent as n is a common error."
   ],
   [
    "9% APR compounded quarterly has EAR closest to:",
    [
     "9.00%",
     "9.31%",
     "2.25%",
     "36.00%"
    ],
    1,
    "EAR = (1.0225)⁴ − 1 = 9.31%. The likeliest wrong answer is “9.00%”, the APR itself."
   ],
   [
    "6% APR compounded quarterly has an EAR closest to:",
    [
     "6.00%",
     "1.50%",
     "24.00%",
     "6.14%"
    ],
    3,
    "EAR = (1 + 0.06 ÷ 4)⁴ − 1 = 1.015⁴ − 1 = 6.14%. The likeliest wrong answer is 6.00%, which is the APR itself. Quarterly compounding lifts the EAR above the APR."
   ],
   [
    "$2,000 grows to $2,800 in 5 years. A student computes (2,800 − 2,000) ÷ 2,000 ÷ 5 = 8.00%. What is wrong?",
    [
     "Nothing is wrong; 8.00% is the compound rate",
     "The compound rate must instead be 40 percent",
     "That is simple interest. The compound rate is 6.96%.",
     "The five years should be left out of the rate"
    ],
    2,
    "Compound growth is not a straight-line average. i = (2,800 ÷ 2,000)^(1/5) − 1 = 1.4^0.2 − 1 = 6.96%. The likeliest wrong answer is “Nothing is wrong; 8.00% is the compound rate”. The 8.00% figure treats the gain as simple interest."
   ]
  ],
  "short": [
   [
    "Why can two accounts with the same APR pay different amounts of interest?",
    "APR is the quoted yearly rate. If one account compounds monthly and the other yearly, the monthly account adds interest more often, so interest starts earning sooner. EAR captures that difference. Compare the EARs, not the APRs alone."
   ],
   [
    "Explain how to find the yearly rate when you know PV, FV and n.",
    "Start from FV = PV(1 + i)ⁿ. Divide to get FV ÷ PV = (1 + i)ⁿ. Raise both sides to the power 1/n, then subtract 1: i = (FV ÷ PV)^(1/n) − 1. Turn 6% into 0.06 before you start, and turn the answer back into a percentage."
   ],
   [
    "Why must you use ln to find n, and what mistake uses simple interest instead?",
    "In FV = PV(1 + i)ⁿ the unknown n is an exponent, so ordinary division cannot isolate it. Take natural logs: n = ln(FV ÷ PV) ÷ ln(1 + i). A common mistake is (FV − PV) ÷ PV ÷ i, which assumes simple interest and gives too many years."
   ]
  ]
 },
 "f6": {
  "checked": "",
  "notes": [
   "Sample practice for WUCB105. Bond coupons, yields and prices here are examples, not live AOFM or market quotes. Look up current government bond yields when you need a real figure.",
   "Methods used: coupon = coupon rate × face value; zero-coupon price = face ÷ (1 + y)ⁿ; coupon-bond price = present value of each coupon + present value of the face value; current yield = annual coupon ÷ current price. Discount at the market yield, not the coupon rate."
  ],
  "rules": [],
  "examples": [
   {
    "level": "Easy",
    "situation": "A $1,000 zero-coupon bond matures in 4 years. Investors require 4% a year. (Example figures.)",
    "steps": [
     "A zero-coupon bond pays no coupon. It pays only the face value at maturity.",
     "Price = face ÷ (1 + y)ⁿ = $1,000 ÷ 1.04⁴.",
     "1.04⁴ = 1.169859.",
     "Price = $1,000 ÷ 1.169859 = $854.80.",
     "Do not multiply: $1,000 × 1.04⁴ = $1,169.86, which is a future value, not a price today."
    ],
    "answer": "The bond is worth $854.80 today.",
    "means": "You pay less than $1,000 now so that growing $854.80 at 4% for 4 years gets you back to $1,000."
   },
   {
    "level": "Medium",
    "situation": "A bond has face value $1,000, a 4.5% annual coupon and 3 years to maturity. The market yield is 6%. (Example figures.)",
    "steps": [
     "Coupon = 0.045 × $1,000 = $45.00 a year.",
     "Discount each payment at 6%, the market yield.",
     "Year 1 coupon: $45.00 ÷ 1.06 = $42.45.",
     "Year 2 coupon: $45.00 ÷ 1.06² = $40.05.",
     "Year 3 coupon: $45.00 ÷ 1.06³ = $37.78.",
     "Face value: $1,000 ÷ 1.06³ = $839.62.",
     "Price = $42.45 + $40.05 + $37.78 + $839.62 = $959.90."
    ],
    "answer": "The bond's price is $959.90.",
    "means": "The yield is above the coupon rate, so the bond sells below face value. That is a discount."
   },
   {
    "level": "Exam",
    "situation": "Part A: face value $2,000, 5% annual coupon, 4 years to maturity, market yield 4%. Part B: another bond pays a $55 coupon and sells for $1,050. Find its current yield. (Example figures.)",
    "steps": [
     "Coupon = 0.05 × $2,000 = $100.00 a year.",
     "$100.00 ÷ 1.04 = $96.15.",
     "$100.00 ÷ 1.04² = $92.46.",
     "$100.00 ÷ 1.04³ = $88.90.",
     "$100.00 ÷ 1.04⁴ = $85.48.",
     "Face value: $2,000 ÷ 1.04⁴ = $1,709.61.",
     "Price = $96.15 + $92.46 + $88.90 + $85.48 + $1,709.61 = $2,072.60.",
     "The price is above $2,000, so the bond is at a premium. The yield is below the coupon rate.",
     "Current yield = $55 ÷ $1,050 × 100 = 5.24%.",
     "Do not divide by the face value. $55 ÷ $1,000 = 5.5% would be the coupon rate on a $1,000 face, not the current yield."
    ],
    "answer": "The bond price is $2,072.60. The current yield on the second bond is 5.24%.",
    "means": "When market yields fall below the coupon rate, existing bonds become more valuable. Current yield uses today's price."
   }
  ],
  "mcq": [
   [
    "When market interest rates rise, prices of existing bonds usually:",
    [
     "Rise",
     "Fall",
     "Stay fixed at face value",
     "Become zero"
    ],
    1,
    "Price and yield move in opposite directions. The likeliest wrong answer is “Rise”. Students treat bonds like shares that \"go up with the economy\". A higher yield makes the old fixed coupons less attractive, so the price falls."
   ],
   [
    "The fixed interest payment on a bond is called the:",
    [
     "Dividend",
     "Franking credit",
     "Coupon",
     "Premium"
    ],
    2,
    "Bonds pay coupons. The likeliest wrong answer is “Dividend”. Dividends are paid on shares, and they are not a fixed promise in the same way."
   ],
   [
    "A $1,000 zero-coupon bond due in 2 years, with a 5% yield, is worth:",
    [
     "$1,102.50",
     "$1,000.00",
     "$950.00",
     "$907.03"
    ],
    3,
    "Price = 1,000 ÷ 1.05² = 1,000 ÷ 1.1025 = $907.03. The likeliest wrong answer is “$1,102.50”, which multiplies instead of dividing."
   ],
   [
    "A $2,000 face-value bond has a 3.5% coupon rate. The annual coupon is:",
    [
     "$70.00",
     "$35.00",
     "$700.00",
     "$3.50"
    ],
    0,
    "Coupon = 0.035 × 2,000 = $70.00. The likeliest wrong answer is “$35.00”, which uses 3.5% of $1,000 and forgets the $2,000 face value."
   ],
   [
    "Current yield equals:",
    [
     "The yearly coupon divided by face value",
     "The yearly coupon divided by current price",
     "The face value divided by the yearly coupon",
     "The cash-rate target set by the Reserve Bank"
    ],
    1,
    "Current yield uses today's market price. The likeliest wrong answer is “The yearly coupon divided by face value”, which is the coupon rate. If the price is not equal to face value, the two rates differ."
   ],
   [
    "A bond pays a $40 coupon and sells for $960. Current yield is:",
    [
     "4.00%",
     "4.00 percentage points above the cash rate",
     "4.17%",
     "24.00%"
    ],
    2,
    "40 ÷ 960 × 100 = 4.17%. The likeliest wrong answer is “4.00%”, which is 40 ÷ 1,000, which uses face value instead of the $960 price."
   ],
   [
    "You buy a bond for $980, receive a $40 coupon and sell it for $1,025. Holding period return is:",
    [
     "4.08%",
     "4.59%",
     "2.00%",
     "8.67%"
    ],
    3,
    "HPR = (1,025 − 980 + 40) ÷ 980 × 100 = 85 ÷ 980 × 100 = 8.67%. The likeliest wrong answer is “4.08%”, which is 40 ÷ 980, which counts only the coupon and ignores the $45 capital gain."
   ],
   [
    "Who issues Commonwealth government bonds in Australia?",
    [
     "The Australian Office of Financial Management",
     "The Australian Securities Exchange, the ASX",
     "The Reserve Bank of Australia, the RBA",
     "Each state treasury corporation in Australia"
    ],
    0,
    "The AOFM issues Commonwealth bonds. The likeliest wrong answer is the ASX. The ASX is a market where securities can trade. It is not the Commonwealth's debt office. State treasuries issue their own bonds, called semis, not Commonwealth bonds."
   ],
   [
    "A lower credit rating usually means investors demand:",
    [
     "A lower yield",
     "A higher yield",
     "No coupon",
     "A government guarantee"
    ],
    1,
    "More default risk means a higher required yield, so a lower price for a given coupon. The likeliest wrong answer is “A lower yield”. Safer borrowers, such as the Commonwealth, usually borrow at lower yields."
   ],
   [
    "If a bond's coupon rate equals the market yield, the bond sells:",
    [
     "Far above face value",
     "At zero",
     "At face value",
     "Only on the money market, whatever the maturity"
    ],
    2,
    "When coupon rate equals yield, present value equals face value. The likeliest wrong answer is “Far above face value”. A premium appears when the coupon rate is above the yield, not when they are equal."
   ]
  ],
  "short": [
   [
    "Why does a bond's price fall when market interest rates rise?",
    "The bond's coupons are fixed. If new bonds pay a higher yield, buyers will not pay face value for the old lower coupons. The old bond's price falls until its yield matches the market. Price and yield move in opposite directions."
   ],
   [
    "What is the difference between a bond's coupon rate and its current yield?",
    "The coupon rate is the annual coupon divided by face value. It does not change after the bond is issued. Current yield is the annual coupon divided by today's market price. If the bond trades away from face value, current yield differs from the coupon rate."
   ],
   [
    "A company bond has a lower credit rating than a Commonwealth bond. Why does the company usually pay a higher yield?",
    "A lower rating means a higher chance the borrower cannot pay. Investors want a risk premium, which is extra yield, to hold the riskier bond. The Commonwealth is treated as a much safer borrower, so it can usually borrow at a lower yield."
   ]
  ]
 },
 "f7": {
  "checked": "",
  "notes": [
   "Sample practice for WUCB105. Share prices, dividends and earnings here are examples, not live ASX quotes. Look up a real price, dividend and P/E on the ASX site if you need current figures.",
   "Methods used: dividend yield = D ÷ P; holding period return HPR = (P₁ − P₀ + D) ÷ P₀; P/E = price ÷ earnings per share; dividend income = number of shares × dividend per share.",
   "Franking credits: since 1987, dividend imputation has given shareholders a credit for company tax already paid, so the same profit is not taxed twice. This file does not invent a company tax rate. Check the ATO if you need the current company tax rate."
  ],
  "rules": [],
  "examples": [
   {
    "level": "Easy",
    "situation": "A share pays a $1.80 dividend and trades at $36. (Example figures.)",
    "steps": [
     "Dividend yield = dividend ÷ current price × 100.",
     "Yield = $1.80 ÷ $36 × 100 = 5.00%.",
     "Use today's price, not an old purchase price."
    ],
    "answer": "The dividend yield is 5.00%.",
    "means": "For each $100 of share price, the company is paying $5.00 of dividend income this year. Yield can change if the price or the dividend changes."
   },
   {
    "level": "Medium",
    "situation": "You buy a share for $32, receive a $1.20 dividend and sell it later for $38. (Example figures.)",
    "steps": [
     "Capital gain = $38 − $32 = $6.00.",
     "Total gain = $6.00 + $1.20 = $7.20.",
     "HPR = ($38 − $32 + $1.20) ÷ $32 × 100 = $7.20 ÷ $32 × 100 = 22.50%.",
     "If you forget the dividend: ($38 − $32) ÷ $32 × 100 = 18.75%. That understates the return."
    ],
    "answer": "The holding period return is 22.50%.",
    "means": "Share returns come from two places: dividends and the change in price. Include both, and divide by the start price."
   },
   {
    "level": "Exam",
    "situation": "A company's share price is $42 and its earnings per share (EPS) are $2.10. You also hold 250 shares that pay $1.40 each. (Example figures.)",
    "steps": [
     "P/E = price ÷ EPS = $42 ÷ $2.10 = 20.00.",
     "A P/E of 20 means investors pay $20 for each $1 of yearly earnings.",
     "Dividend income = 250 × $1.40 = $350.00.",
     "P/E is a price-to-earnings ratio. It is not a dividend yield. A high P/E often means investors expect faster growth, or that the share is expensive relative to current earnings."
    ],
    "answer": "P/E = 20.00. Dividend income = $350.00.",
    "means": "P/E compares price with profit. Dividend income is cash paid to you as a shareholder. They answer different questions."
   }
  ],
  "mcq": [
   [
    "An IPO is:",
    [
     "Daily resale of existing shares on the ASX",
     "The coupon paid on a company bond",
     "A company's first sale of shares to the public",
     "The cash-rate target set by the RBA"
    ],
    2,
    "An initial public offering is a primary-market sale. The likeliest wrong answer is “Daily resale of existing shares on the ASX”. Later ASX trades are the secondary market. The company does not receive that resale money."
   ],
   [
    "You own 180 shares that pay $1.25 each. Dividend income is:",
    [
     "$180.00",
     "$1.25",
     "$181.25",
     "$225.00"
    ],
    3,
    "180 × 1.25 = $225.00. The likeliest wrong answer is “$180.00”, which copies the number of shares and ignores the dividend per share."
   ],
   [
    "A share falls from $64 to $56. The percentage price change is:",
    [
     "-12.50%",
     "-8.00%",
     "12.50%",
     "-14.29%"
    ],
    0,
    "(56 - 64) ÷ 64 × 100 = -8 ÷ 64 × 100 = -12.50%. The likeliest wrong answer is “-14.29%”, -8 ÷ 56, which uses the end price as the base. Keep the minus sign, and use the start price."
   ],
   [
    "Dividend yield uses:",
    [
     "The price you paid years ago",
     "Today's share price",
     "Face value, as on a bond",
     "The cash rate"
    ],
    1,
    "Current dividend yield = dividend ÷ today's price. The likeliest wrong answer is “The price you paid years ago”. Dividend ÷ purchase price is yield on cost, a different figure."
   ],
   [
    "Buy at $28, receive $0.90, sell at $31. HPR is:",
    [
     "10.71%",
     "3.21%",
     "13.93%",
     "0.90%"
    ],
    2,
    "(31 − 28 + 0.90) ÷ 28 × 100 = 3.90 ÷ 28 × 100 = 13.93%. The likeliest wrong answer is “10.71%”, (31 − 28) ÷ 28, which leaves out the dividend."
   ],
   [
    "Share price $48, EPS $3.00. P/E is:",
    [
     "0.06",
     "51.00",
     "3.00",
     "16.00"
    ],
    3,
    "48 ÷ 3.00 = 16.00. The likeliest wrong answer is “0.06”, 3 ÷ 48, which turns the ratio upside down."
   ],
   [
    "If a company fails, shareholders are paid:",
    [
     "Last, after lenders",
     "First, before lenders",
     "By the FCS, like a bank deposit",
     "Only if they hold bonds"
    ],
    0,
    "Lenders have the first legal claim. Shareholders own what is left. The likeliest wrong answer is “First, before lenders”. That leftover claim is one reason shares are riskier and investors expect higher returns."
   ],
   [
    "The S&P/ASX 200 tracks:",
    [
     "Every small retail business in Australia",
     "200 of the largest listed Australian companies",
     "Commonwealth and state government bonds only",
     "The Reserve Bank cash-rate target"
    ],
    1,
    "It is a share-market index of 200 large listed companies. The likeliest wrong answer is “Commonwealth and state government bonds only”. Bond yields are a different market."
   ],
   [
    "A franking credit:",
    [
     "Is the brokerage fee charged on an ASX trade",
     "Is another name for the cash-rate target",
     "Is credit for company tax already paid",
     "Is a short-term payday loan from a lender"
    ],
    2,
    "Imputation gives shareholders credit for tax the company has already paid. The likeliest wrong answer is “Is the brokerage fee charged on an ASX trade”. A franking credit is a tax idea, not a brokerage fee."
   ],
   [
    "Capital gain on a share is:",
    [
     "Only the dividend the share has paid you",
     "Always the same figure as earnings per share",
     "The price-to-earnings ratio of the share",
     "The selling price minus the purchase price"
    ],
    3,
    "Capital gain is the price rise. The likeliest wrong answer is “Only the dividend the share has paid you”. Total return can include both a capital gain and a dividend. A capital gain is only the price part."
   ]
  ],
  "short": [
   [
    "What two main ways can a shareholder earn a return?",
    "The shareholder can receive dividends, which are a share of profits paid by the company. The shareholder can also make a capital gain if the share is sold for more than the purchase price. The price can also fall, so the capital gain can be negative."
   ],
   [
    "Why can a share price change every day even if the company issues no new shares?",
    "After an IPO, shares trade between investors on the ASX. Buyers and sellers react to news about profits, interest rates and the economy. The company does not need to issue new shares for the market price to move."
   ],
   [
    "Why might investors accept a lower expected return on a government bond than on a share?",
    "A government bond has a clearer promise of coupons and face value. A share's dividend and price can fall a lot, and shareholders are paid last if the company fails. Because the share is riskier, investors usually want a higher expected return on it."
   ]
  ]
 },
 "f8": {
  "checked": "",
  "notes": [
   "Sample practice for WUCB105. Probabilities, returns and rates here are examples, not forecasts of any real share or of the cash rate.",
   "Methods used: expected return E(R) = Σ probability × return; portfolio expected return = weighted average of the assets' expected returns; standard deviation as a measure of how widely returns swing; CAPM E(R) = rf + β(Rm − rf). Do not just average the possible returns unless the probabilities are equal."
  ],
  "rules": [],
  "examples": [
   {
    "level": "Easy",
    "situation": "A share might return 12%, 6% or -4%, with probabilities 0.25, 0.45 and 0.30. (Example figures.)",
    "steps": [
     "Weight each return by its probability.",
     "0.25 × 12% = 3.00%.",
     "0.45 × 6% = 2.70%.",
     "0.30 × (-4%) = -1.20%.",
     "E(R) = 3.00% + 2.70% − 1.20% = 4.50%.",
     "A simple average, (12 + 6 − 4) ÷ 3 = 4.67%, is wrong because the chances are not equal."
    ],
    "answer": "The expected return is 4.50%.",
    "means": "Expected return is a probability-weighted average. It is not a promise of what you will get next year."
   },
   {
    "level": "Medium",
    "situation": "You put 55% of your money in shares expected to return 11% and 45% in bonds expected to return 4%. (Example figures.)",
    "steps": [
     "Portfolio expected return = weight × expected return, added up.",
     "Shares: 0.55 × 11% = 6.05%.",
     "Bonds: 0.45 × 4% = 1.80%.",
     "Portfolio E(R) = 6.05% + 1.80% = 7.85%.",
     "A simple average of 11% and 4% is 7.50%. That is wrong, because more money is in shares than in bonds."
    ],
    "answer": "The portfolio expected return is 7.85%.",
    "means": "Weights must add to 1. The asset with the larger weight pulls the portfolio return toward its own return."
   },
   {
    "level": "Exam",
    "situation": "Part A: the risk-free rate is 3.5%, the market return is 9.5%, and a share's beta is 1.4. Find the CAPM required return. Part B: a share can return 9%, 5% or 1% with probabilities 0.2, 0.6 and 0.2. Find expected return and standard deviation. (Example figures.)",
    "steps": [
     "Market risk premium = Rm − rf = 9.5% − 3.5% = 6.00%.",
     "CAPM: E(R) = 3.5% + 1.4 × 6.00% = 3.5% + 8.40% = 11.90%.",
     "A common mistake is 3.5% + 1.4 × 9.5% = 16.80%. That forgets to subtract rf inside the premium.",
     "Expected return: 0.2 × 9% + 0.6 × 5% + 0.2 × 1% = 1.80% + 3.00% + 0.20% = 5.00%.",
     "Deviations: 9 − 5 = 4; 5 − 5 = 0; 1 − 5 = -4.",
     "Variance = 0.2 × 4² + 0.6 × 0² + 0.2 × (−4)² = 0.2 × 16 + 0 + 0.2 × 16 = 3.20 + 3.20 = 6.40.",
     "Standard deviation = √6.40 = 2.53%."
    ],
    "answer": "CAPM required return is 11.90%. Expected return is 5.00% and standard deviation is 2.53%.",
    "means": "CAPM rewards only beta, the market risk that diversification cannot remove. Standard deviation measures how widely the possible returns swing around the average."
   }
  ],
  "mcq": [
   [
    "Diversification can remove:",
    [
     "Every kind of risk in a portfolio",
     "Systematic risk that hits the whole market",
     "The inflation rate in the economy",
     "Unsystematic risk that is specific to a firm"
    ],
    3,
    "Firm-specific risk can cancel out across many holdings. The likeliest wrong answer is “Systematic risk that hits the whole market”. Systematic risk hits the whole market, so diversification cannot remove it."
   ],
   [
    "A share with beta 1.6 tends to:",
    [
     "Move about 1.6 times as much as the market",
     "Stay still whenever the share market moves",
     "Usually move in the opposite way to the market",
     "Earn a fixed return of exactly 1.6% a year"
    ],
    0,
    "Beta measures sensitivity to the market. The likeliest wrong answer is “Earn a fixed return of exactly 1.6% a year”. Beta is not itself a percentage return."
   ],
   [
    "Returns 14%, 5% and -6% have probabilities 0.35, 0.40 and 0.25. Expected return is:",
    [
     "4.33%",
     "5.40%",
     "14.00%",
     "6.00%"
    ],
    1,
    "0.35 × 14 + 0.40 × 5 + 0.25 × (-6) = 4.90 + 2.00 + (-1.50) = 5.40%. The likeliest wrong answer is “4.33%”, (14 + 5 - 6) ÷ 3 = 4.33%, the unweighted average."
   ],
   [
    "70% in an asset with E(R) 8% and 30% in an asset with E(R) 3%. Portfolio E(R) is:",
    [
     "5.50%",
     "8.00%",
     "6.50%",
     "11.00%"
    ],
    2,
    "0.70 × 8 + 0.30 × 3 = 5.60 + 0.90 = 6.50%. The likeliest wrong answer is “5.50%”, (8 + 3) ÷ 2 = 5.50%, which ignores the weights."
   ],
   [
    "rf = 4%, Rm = 10%, beta = 0.8. CAPM required return is:",
    [
     "12.00%",
     "4.80%",
     "10.00%",
     "8.80%"
    ],
    3,
    "4 + 0.8 × (10 − 4) = 4 + 0.8 × 6 = 8.80%. The likeliest wrong answer is “12.00%”, 4 + 0.8 × 10, which uses the market return instead of the market risk premium."
   ],
   [
    "Standard deviation is used here as a measure of:",
    [
     "How widely returns swing around the average",
     "The overnight cash rate set by the RBA",
     "The dividend yield on an ordinary share",
     "The face value printed on a company bond"
    ],
    0,
    "A higher standard deviation means more volatility. The likeliest wrong answer is “The overnight cash rate set by the RBA”. Standard deviation is a risk measure, not an interest rate."
   ],
   [
    "Why does the market not reward unsystematic risk?",
    [
     "Because firm-specific risk does not really exist",
     "Because investors can remove it by diversifying",
     "Because the Reserve Bank bans that kind of risk",
     "Because every bond is assumed to have a beta of zero"
    ],
    1,
    "Only risk that cannot be diversified away earns a premium. The likeliest wrong answer is “Because firm-specific risk does not really exist”. Firm-specific risk is real for someone who holds only one share."
   ],
   [
    "You invest $8,000 at an expected return of 6.5%. Expected dollar return is:",
    [
     "$6.50",
     "$8,000.00",
     "$520.00",
     "$52.00"
    ],
    2,
    "0.065 × 8,000 = $520.00. The likeliest wrong answer is “$52.00”, which drops a zero. Turn 6.5% into 0.065 first."
   ],
   [
    "Cash, bonds and shares, ranked from lower to higher typical risk and expected return, are usually:",
    [
     "Shares, bonds, cash",
     "Bonds, cash, shares",
     "All the same",
     "Cash, bonds, shares"
    ],
    3,
    "The usual ladder is cash, then bonds, then shares. The likeliest wrong answer is “Shares, bonds, cash”, which reverses the ladder."
   ],
   [
    "Two assets that always move together have correlation +1. Diversification then:",
    [
     "Gives no risk reduction",
     "Removes all risk",
     "Doubles expected return",
     "Sets beta to zero"
    ],
    0,
    "If they move exactly together, mixing them does not cancel swings. The likeliest wrong answer is “Removes all risk”. Diversification helps when returns do not move in lockstep."
   ]
  ],
  "short": [
   [
    "What is the difference between systematic risk and unsystematic risk?",
    "Systematic risk is market-wide risk, such as a recession or a jump in interest rates. It hits almost all shares, so diversification cannot remove it. Unsystematic risk is specific to one firm, such as a failed product. Holding many different shares can reduce unsystematic risk."
   ],
   [
    "Why do shares usually have a higher expected return than cash or government bonds?",
    "Share prices and dividends can fall a lot, and shareholders are paid last if a firm fails. Investors dislike that risk. They usually demand a risk premium, which is extra expected return, before they will hold shares instead of safer assets."
   ],
   [
    "In CAPM, why does beta matter more than the share's total volatility?",
    "Total volatility includes firm-specific risk. A diversified investor can remove much of that firm-specific risk. Beta measures how the share moves with the market, which diversification cannot remove. CAPM therefore links required return to beta, not to stand-alone volatility."
   ]
  ]
 },
 "f9": {
  "checked": "",
  "notes": [
   "Sample practice for WUCB105. Every exchange rate in this file is an example, not a live quote. The RBA publishes Australian dollar exchange rates, including a 4 pm rate, each business day. Look up the rate you need on the RBA site: https://www.rba.gov.au/statistics/frequency/exchange-rates.html",
   "Methods used: foreign amount = AUD × rate, when the quote is foreign currency per A$1; AUD amount = foreign amount ÷ rate; flip a quote with 1 ÷ rate; cross rate AUD/JPY = AUD/USD × USD/JPY. AUD/USD = 0.70 means A$1 buys US$0.70.",
   "The Australian dollar has floated since December 1983. Supply and demand in the foreign exchange market set the rate. The RBA does not fix the daily rate."
  ],
  "rules": [],
  "examples": [
   {
    "level": "Easy",
    "situation": "AUD/USD is 0.7000. You want to buy US$420. You also change A$350 into US dollars. (Example rate.)",
    "steps": [
     "AUD/USD is US dollars per A$1, so AUD needed = US price ÷ rate.",
     "AUD needed = 420 ÷ 0.7000 = A$600.00.",
     "US dollars from A$350 = 350 × 0.7000 = US$245.00.",
     "Do not multiply when you need Australian dollars for a US price. 420 × 0.7000 = 294, which is the wrong direction."
    ],
    "answer": "You need A$600.00 to buy US$420. A$350 buys US$245.00.",
    "means": "Check which currency comes first in the quote. Divide to turn foreign currency into Australian dollars."
   },
   {
    "level": "Medium",
    "situation": "Headphones cost US$420. Last month AUD/USD was 0.7500. Today it is 0.7000. (Example rates.)",
    "steps": [
     "Last month: AUD cost = 420 ÷ 0.7500 = A$560.00.",
     "Today: AUD cost = 420 ÷ 0.7000 = A$600.00.",
     "Extra cost = A$600.00 − A$560.00 = A$40.00.",
     "AUD/USD fell from 0.7500 to 0.7000, so A$1 buys fewer US dollars. The AUD has depreciated.",
     "The same US goods now cost more Australian dollars."
    ],
    "answer": "The headphones cost A$40.00 more after the depreciation.",
    "means": "A weaker AUD hurts buyers of imports and people paying overseas prices. It can help exporters."
   },
   {
    "level": "Exam",
    "situation": "AUD/USD is 0.7000 and USD/JPY is 155.00. A hotel bill is ¥62,000. A dealer quotes AUD/USD bid 0.6960 and ask 0.7040. (Example rates.)",
    "steps": [
     "Cross rate: AUD/JPY = AUD/USD × USD/JPY = 0.7000 × 155.00 = 108.50. So A$1 buys ¥108.50.",
     "AUD needed for ¥62,000 = 62,000 ÷ 108.50 = A$571.43.",
     "Flip the USD quote: 1 ÷ 0.7000 = A$1.4286 per US$1.",
     "Spread = ask − bid = 0.7040 − 0.6960 = 0.0080.",
     "The dealer buys AUD at the bid and sells AUD at the ask. The spread is the dealer's margin."
    ],
    "answer": "AUD/JPY = 108.50. The hotel bill costs A$571.43. The spread is 0.0080.",
    "means": "Cross rates let you price a currency pair that is not quoted directly. A wide spread makes the exchange more expensive for the customer."
   }
  ],
  "mcq": [
   [
    "AUD/USD moves from 0.7200 to 0.6800. The AUD has:",
    [
     "Depreciated",
     "Appreciated",
     "Been fixed by the RBA",
     "Become equal to the US dollar"
    ],
    0,
    "A$1 now buys fewer US dollars. The likeliest wrong answer is “Appreciated”. Students often think a smaller number means the dollar got stronger. For AUD/USD, a smaller number is a weaker AUD."
   ],
   [
    "AUD/USD is 0.6000. US$900 costs:",
    [
     "A$540.00",
     "A$1,500.00",
     "A$900.00",
     "A$0.60"
    ],
    1,
    "AUD = 900 ÷ 0.6000 = A$1,500.00. The likeliest wrong answer is “A$540.00”, 900 × 0.6000 = 540, which multiplies when you should divide."
   ],
   [
    "A$480 at AUD/USD 0.6250 buys:",
    [
     "US$768.00",
     "US$480.00",
     "US$300.00",
     "US$0.6250"
    ],
    2,
    "Foreign amount = 480 × 0.6250 = US$300.00. The likeliest wrong answer is “US$768.00”, 480 ÷ 0.6250 = 768, which divides when you should multiply."
   ],
   [
    "AUD/USD is 0.6800 and USD/JPY is 142.00. AUD/JPY is:",
    [
     "142.00",
     "0.6800",
     "208.82",
     "96.56"
    ],
    3,
    "0.6800 × 142.00 = 96.56. The likeliest wrong answer is “208.82”, 142 ÷ 0.68 = 208.82, which flips the wrong way."
   ],
   [
    "If the AUD depreciates, imported goods priced in foreign currency usually:",
    [
     "Cost more Australian dollars",
     "Cost fewer Australian dollars",
     "Keep the same AUD price by law",
     "Become free"
    ],
    0,
    "You need more AUD to buy the same foreign currency. The likeliest wrong answer is “Cost fewer Australian dollars”, which describes an appreciation."
   ],
   [
    "The bid-ask spread is:",
    [
     "The overnight cash rate set by the RBA",
     "The gap between the dealer's buy and sell prices",
     "A franking credit attached to a share dividend",
     "The inflation target used by the Reserve Bank"
    ],
    1,
    "Dealers buy at the bid and sell at the ask. The likeliest wrong answer is “The overnight cash rate set by the RBA”. The spread is a currency-dealing margin, not the cash rate."
   ],
   [
    "Higher Australian interest rates, compared with other countries, are most likely to:",
    [
     "Reduce foreign investors' demand for the AUD",
     "Fix the AUD exchange rate by law",
     "Raise demand for AUD and may support the AUD",
     "Close the foreign exchange market for a day"
    ],
    2,
    "Investors may buy Australian assets and need AUD to do it. The likeliest wrong answer is “Reduce foreign investors' demand for the AUD”. Higher rates more often support demand for the currency, though other forces can still move the rate."
   ],
   [
    "The AUD has floated since:",
    [
     "1901",
     "February 1966",
     "December 1993",
     "December 1983"
    ],
    3,
    "The dollar was floated in December 1983. The likeliest wrong answer is February 1966, when decimal currency began. That is not the float date. Federation in 1901 is not the float date either."
   ],
   [
    "A$1 buys fewer euros than last month. Against the euro, the AUD has:",
    [
     "Depreciated",
     "Appreciated",
     "Been revalued by ASIC",
     "Left the float"
    ],
    0,
    "Depreciation means the currency buys less foreign money. The likeliest wrong answer is “Appreciated”. Appreciation would mean A$1 buys more euros."
   ],
   [
    "Why might a student care about AUD/USD?",
    [
     "It changes costs only for mining companies",
     "It can change the AUD cost of travel and imports",
     "The RBA fixes it at 1.0000 on each trading day",
     "It stays the same from one month to the next"
    ],
    1,
    "Many online prices and trips are billed in foreign currency. The likeliest wrong answer is “It changes costs only for mining companies”. Households feel exchange-rate moves too, not only exporters."
   ]
  ],
  "short": [
   [
    "AUD/USD is 0.7000. Explain what that quote means, and how to find the AUD price of US$1.",
    "AUD/USD = 0.7000 means one Australian dollar buys 70 US cents. To find how many Australian dollars buy one US dollar, flip the quote: 1 ÷ 0.7000 = 1.4286. So US$1 costs about A$1.43 at that example rate."
   ],
   [
    "Why can a weaker Australian dollar help exporters and hurt importers?",
    "If the AUD depreciates, each unit of foreign currency converts into more Australian dollars. Exporters who earn foreign currency can receive more AUD. Importers must spend more AUD to buy the same foreign goods. Travellers paying overseas prices also lose."
   ],
   [
    "What is a cross rate, and why do dealers quote a bid and an ask?",
    "A cross rate is worked out from two other rates, such as AUD/JPY from AUD/USD and USD/JPY. Dealers buy a currency at the bid and sell it at the ask. The gap, the spread, is how the dealer earns a margin. A wider spread costs the customer more."
   ]
  ]
 },
 "fcc": {
  "checked": "22 December 2026",
  "notes": [
   "Sample practice for WUCB105. Card rates, loan amounts and fees in the calculations are examples, except where a legal cap is named and sourced.",
   "Methods used: daily interest = balance × annual rate ÷ 365; loan repayment = P × r ÷ (1 − (1 + r)^(−n)), with r the monthly rate and n the number of months; total cost of credit = total repaid − amount borrowed; payday fees (max) = 20% of the amount + 4% of the amount × months."
  ],
  "rules": [
   "Payday loans (small amount credit contracts): up to $2,000, term 16 days to 1 year. Maximum establishment fee 20% of the amount borrowed. Maximum monthly fee 4% of the amount borrowed. No interest. Repayments must be no more than 10% of after-tax income. Source: Moneysmart (ASIC), https://moneysmart.gov.au/loans/payday-loans (last updated 17 September 2026).",
   "Buy now pay later: from 10 June 2025, BNPL is regulated as credit. Providers must hold an Australian credit licence (or have an accepted application in the transition) and be AFCA members. Source: ASIC, https://www.asic.gov.au/regulatory-resources/credit/buy-now-pay-later-credit-contracts-credit-licensing",
   "Credit reports: free copy every 3 months; repayment history for the last 2 years; a default stays for 5 years. Source: Moneysmart, https://moneysmart.gov.au/managing-debt/credit-scores-and-credit-reports (last updated 30 November 2026).",
   "Live card rates: look up RBA statistical table F5. Do not treat example card rates as today's average."
  ],
  "examples": [
   {
    "level": "Easy",
    "situation": "You owe $1,600 on a credit card at 22% a year. You did not pay the full balance, so interest-free days do not apply. Find interest for 1 day and for 21 days. (Example figures.)",
    "steps": [
     "Daily interest = balance × annual rate ÷ 365.",
     "One day: $1,600 × 0.22 ÷ 365 = $0.96.",
     "21 days: $1,600 × 0.22 ÷ 365 × 21 = $20.25.",
     "Interest-free days apply to purchases only if you pay the full closing balance by the due date."
    ],
    "answer": "About $0.96 for one day, and $20.25 for 21 days.",
    "means": "Card interest is worked out every day on what you still owe. Paying only part of the balance turns the interest-free period off."
   },
   {
    "level": "Medium",
    "situation": "You borrow $7,500 for a used car. The personal loan is 10% a year, repaid monthly for 30 months, with no fees. (Example figures.)",
    "steps": [
     "Monthly rate r = 10% ÷ 12 = 0.10 ÷ 12 = 0.008333.",
     "Number of payments n = 30.",
     "Repayment = P × r ÷ (1 − (1 + r)^(−n)).",
     "Repayment = $7,500 × 0.008333 ÷ (1 − 1.008333^(−30)) = $283.59.",
     "Total repaid = $283.59 × 30 = $8,507.57.",
     "Total cost of credit = $8,507.57 − $7,500.00 = $1,007.57."
    ],
    "answer": "The repayment is $283.59 a month. The cost of credit is $1,007.57.",
    "means": "The advertised rate is not the whole story, but with no fees you can turn the rate into a monthly repayment and a total cost."
   },
   {
    "level": "Exam",
    "situation": "Sam borrows $1,100 as a payday loan over 7 months. The lender charges the maximum fees allowed. (Example loan. Fee caps checked on Moneysmart, 22 December 2026.)",
    "steps": [
     "A payday loan is a small amount credit contract: up to $2,000, for 16 days to 1 year. $1,100 and 7 months fit those limits.",
     "Establishment fee = 20% × $1,100 = $220.00.",
     "Monthly fee = 4% × $1,100 = $44.00.",
     "Monthly fees over 7 months = $44.00 × 7 = $308.00.",
     "Total fees = $220.00 + $308.00 = $528.00.",
     "Total repaid = $1,100.00 + $528.00 = $1,628.00.",
     "There is no interest, but the fees are still a high price for a short loan. Repayments must stay within 10% of after-tax income."
    ],
    "answer": "Sam repays $1,628.00, including $528.00 of fees.",
    "means": "Payday loans look small, but the capped fees add up quickly. Cheaper options can include a no-interest loan or a Centrelink advance, if you qualify."
   }
  ],
  "mcq": [
   [
    "Interest-free days on a credit card usually apply when you:",
    [
     "Pay at least the minimum by the due date",
     "Pay the full closing balance by the due date",
     "Take a cash advance on the same credit card",
     "Use the card for an overseas purchase"
    ],
    1,
    "Pay less than the full closing balance and interest is charged. The likeliest wrong answer is “Pay at least the minimum by the due date”. The minimum stops you being late. It does not keep the interest-free days."
   ],
   [
    "You owe $900 on a card at 21% a year, with no interest-free days. Interest for 15 days is closest to:",
    [
     "$189.00",
     "$15.75",
     "$7.77",
     "$0.21"
    ],
    2,
    "900 × 0.21 ÷ 365 × 15 = $7.77. The likeliest wrong answer is “$189.00”, 900 × 0.21 = $189, which is a full year's interest, not interest for 15 days."
   ],
   [
    "A $3,600 loan at 8% a year, repaid monthly for 24 months, has a repayment closest to:",
    [
     "$150.00",
     "$3,600.00",
     "$288.00",
     "$162.82"
    ],
    3,
    "r = 0.08 ÷ 12 = 0.006667, n = 24. Repayment = 3,600 × 0.006667 ÷ (1 − 1.006667^(−24)) = $162.82. The likeliest wrong answer is “$150.00”, 3,600 ÷ 24 = $150, which ignores interest."
   ],
   [
    "Total cost of credit is:",
    [
     "Total repaid minus the amount borrowed",
     "The original amount of money borrowed",
     "The cash-rate target of the Reserve Bank",
     "The unused part of the card credit limit"
    ],
    0,
    "Cost of credit is what you pay on top of the amount borrowed. The likeliest wrong answer is “The original amount of money borrowed”. The amount borrowed is not itself the cost."
   ],
   [
    "The maximum establishment fee on a payday loan is:",
    [
     "4% of the amount borrowed",
     "20% of the amount borrowed",
     "12% of wages",
     "Zero, because payday loans charge only interest"
    ],
    1,
    "Moneysmart states the establishment fee cap is 20%, and the monthly fee cap is 4%. The likeliest wrong answer is “4% of the amount borrowed”, which is the monthly fee, not the up-front fee. Payday loans charge fees, not interest."
   ],
   [
    "A $700 payday loan over 4 months, at the maximum fees, costs in total:",
    [
     "$700.00",
     "$140.00",
     "$952.00",
     "$112.00"
    ],
    2,
    "Establishment fee = 0.20 × 700 = $140. Monthly fees = 0.04 × 700 × 4 = $112. Total repaid = 700 + 140 + 112 = $952. The likeliest wrong answer is “$700.00”. You repay more than you borrowed."
   ],
   [
    "Since 10 June 2025, buy now pay later providers in Australia must:",
    [
     "Charge interest on every buy now pay later plan",
     "Become banks that are allowed to take deposits",
     "Lend only amounts larger than $2,000",
     "Hold a credit licence and be members of AFCA"
    ],
    3,
    "ASIC states that from 10 June 2025 BNPL is regulated credit, with licensing and AFCA membership rules. The likeliest wrong answer is “Charge interest on every buy now pay later plan”. Many BNPL plans still charge fees rather than interest. Interest-free does not mean cost-free."
   ],
   [
    "A comparison rate is useful because it:",
    [
     "Combines the rate and most fees into one yearly rate",
     "Is always lower than the advertised interest rate",
     "Must appear on every credit-card statement",
     "Is set for each loan by the Reserve Bank"
    ],
    0,
    "The comparison rate helps you compare fixed-term loans. It is for those loans, not for credit cards. The likeliest wrong answer is “Is always lower than the advertised interest rate”. Fees can make the comparison rate higher than the advertised rate, not lower."
   ],
   [
    "You can get a free credit report:",
    [
     "Only once in your life",
     "Every 3 months",
     "Only if a bank asks you to",
     "Never"
    ],
    1,
    "Moneysmart says you have a right to a free credit report every 3 months. The likeliest wrong answer is “Only once in your life”. Checking once is not enough if details can change."
   ],
   [
    "Under responsible lending, a licensed lender must not:",
    [
     "Ask the borrower about income and expenses",
     "Check the information the borrower gives",
     "Give the borrower credit that is unsuitable",
     "Give a written assessment if the borrower asks"
    ],
    2,
    "The lender must ask, check and assess. It must not provide unsuitable credit. The likeliest wrong answer is “Ask the borrower about income and expenses”, which is something the lender must do, not something it must avoid."
   ]
  ],
  "short": [
   [
    "Why can paying only the minimum on a credit card become expensive?",
    "The minimum is a small share of the balance, and a large part of it can go on interest. The remaining balance keeps attracting daily interest. As the balance falls, a percentage minimum can fall too, so the debt shrinks slowly. Paying a fixed amount well above the minimum clears the debt faster."
   ],
   [
    "What must a lender do under responsible lending, in plain words?",
    "The lender must ask about your income, expenses, debts and what you want the credit for. It must take reasonable steps to check what you told it. It must not give you credit that is unsuitable, such as a loan you could not repay without substantial hardship. ASIC enforces these conduct rules."
   ],
   [
    "A friend says buy now pay later is free money because it charges no interest. What should you tell them?",
    "Many BNPL plans charge no interest, but fees can still apply, including late fees. Several plans at once are easy to lose track of. From 10 June 2025 BNPL is regulated as credit, and late payments can affect a credit report. Check the fees and whether the repayments fit the budget."
   ]
  ]
 },
 "f10": {
  "checked": "22 December 2026",
  "notes": [
   "Sample practice for WUCB105. Dollar amounts in the capital examples are illustrative.",
   "Twin peaks: after the Wallis Inquiry, Australia's two main financial regulators from 1998 are APRA and ASIC."
  ],
  "rules": [
   "Financial Claims Scheme: deposits protected up to $250,000 per account holder per ADI incorporated in Australia. The limit applies across brands that share one banking licence. Shares, bonds and super are not FCS deposits. Source: APRA, https://www.apra.gov.au/financial-claims-scheme-banks-building-societies-and-credit-unions and https://www.apra.gov.au/financial-claims-scheme-protecting-depositors-and-policyholders",
   "APRA is the prudential regulator of banks, insurers and most super funds. ASIC is the conduct regulator. The RBA looks after monetary policy, payments and system stability."
  ],
  "examples": [
   {
    "level": "Easy",
    "situation": "Luis has $280,000 in savings accounts at one Australian bank. The bank fails and the Financial Claims Scheme is activated. (Example balance. The $250,000 cap was checked on APRA's site on 22 December 2026.)",
    "steps": [
     "FCS cover = $250,000 per account holder per ADI.",
     "Protected amount = $250,000.",
     "Amount above the cap = $280,000 − $250,000 = $30,000.",
     "The $30,000 is not covered by the FCS. Luis may still have a claim in the wind-up, but that is not the FCS guarantee.",
     "The FCS does not cover shares Luis holds in the same bank's parent company."
    ],
    "answer": "$250,000 is protected. $30,000 is above the cap.",
    "means": "Deposit protection has a clear limit. Check APRA if you need to know whether a particular account is covered."
   },
   {
    "level": "Medium",
    "situation": "Noor has $180,000 with Bank Brand A and $120,000 with Brand B. Both brands operate under the same banking licence. (Example balances.)",
    "steps": [
     "Add deposits under the one licence: $180,000 + $120,000 = $300,000.",
     "FCS cover is still $250,000 for that ADI, not $250,000 for each brand name.",
     "Protected = $250,000.",
     "Above the cap = $300,000 − $250,000 = $50,000.",
     "A second, separately licensed ADI would have its own $250,000 cap. A different brand name alone does not create a second cap."
    ],
    "answer": "Combined deposits are $300,000. Only $250,000 is protected. $50,000 is above the cap.",
    "means": "Look through brand names to the banking licence. APRA's deposit checker is the place to confirm cover."
   },
   {
    "level": "Exam",
    "situation": "A regulator can respond in two different ways. Path A: a court orders the bank to pay a $150,000,000 penalty for mistreating customers. Path B: the prudential regulator requires the bank to hold an extra $150,000,000 of capital. Assume, as an example only, that holding extra capital costs the bank 10% a year. (Example figures.)",
    "steps": [
     "Path A: the $150,000,000 penalty leaves the bank. It is money paid out.",
     "Path B: the extra $150,000,000 stays inside the bank as a safety buffer. Depositors do not receive it as a refund.",
     "Example yearly cost of holding that extra capital = 0.10 × $150,000,000 = $15,000,000 a year.",
     "Path A is a conduct remedy: it punishes how customers were treated. That is ASIC's territory.",
     "Path B is a prudential remedy: it makes the bank safer. That is APRA's territory.",
     "The RBA does not run either of these customer-penalty or capital-add-on jobs. It sets the cash-rate target and watches system stability."
    ],
    "answer": "The penalty is paid out. The capital add-on stays in the bank and, at the example 10% cost, ties up about $15,000,000 a year.",
    "means": "Twin peaks splits safety from conduct. A large dollar figure can be a fine or a buffer. Ask which regulator's job it is."
   }
  ],
  "mcq": [
   [
    "Australia's twin peaks of financial regulation are:",
    [
     "The RBA and the ATO",
     "The ASX and the ACCC",
     "APRA and ASIC",
     "Treasury and the big four banks"
    ],
    2,
    "APRA is the prudential peak and ASIC is the conduct peak. The likeliest wrong answer is “The RBA and the ATO”. The RBA is the central bank. It is not one of the twin peaks."
   ],
   [
    "A bank may not have enough capital to cover likely loan losses. Who should act first on that safety issue?",
    [
     "ASIC",
     "The ASX",
     "The RBA cash-rate desk",
     "APRA"
    ],
    3,
    "Capital and safety are prudential issues. The likeliest wrong answer is “ASIC”. ASIC handles conduct, advice and markets, not the core capital buffer."
   ],
   [
    "An adviser pushes a product because of a hidden commission. Which regulator's job is this?",
    [
     "ASIC",
     "APRA",
     "The RBA cash-rate desk",
     "The AOFM"
    ],
    0,
    "Advice and conduct are ASIC's job. The likeliest wrong answer is “APRA”. APRA asks whether the institution is financially sound, not whether one sales talk was fair."
   ],
   [
    "The Council of Financial Regulators includes:",
    [
     "Only the competition regulator, the ACCC",
     "APRA, ASIC, the RBA and the Treasury",
     "Only the four largest commercial banks",
     "Only the largest superannuation funds"
    ],
    1,
    "Those four bodies meet as the Council of Financial Regulators. The likeliest wrong answer is “Only the competition regulator, the ACCC”. The ACCC looks after competition law. It is not a member of that council."
   ],
   [
    "You have $400,000 in one ADI. How much is covered by the FCS?",
    [
     "$400,000",
     "$150,000",
     "$250,000",
     "Nothing, because the balance is large"
    ],
    2,
    "Cover is up to $250,000 per account holder per ADI. The likeliest wrong answer is “$400,000”. The whole balance is not guaranteed. The amount above the cap is $150,000, which is the option “$150,000”, but the question asks how much is covered."
   ],
   [
    "The FCS covers:",
    [
     "Share portfolios held outside the bank",
     "Units held in a superannuation fund",
     "Corporate bonds issued by companies",
     "Eligible deposits at Australian ADIs"
    ],
    3,
    "The FCS is a deposit and general-insurance safety net, not an investment guarantee. The likeliest wrong answer is “Units held in a superannuation fund”. Super is not an FCS deposit, even though APRA supervises most super funds."
   ],
   [
    "The Hayne Royal Commission is remembered in this topic mainly because it:",
    [
     "Showed misconduct such as fees charged for no service",
     "Took over the Reserve Bank and set the cash rate",
     "Announced the float of the Australian dollar",
     "Created the S&P/ASX 200 share-market index"
    ],
    0,
    "The commission looked at misconduct in banking, super and insurance. The likeliest wrong answer is “Took over the Reserve Bank and set the cash rate”. The cash rate is an RBA decision, not a royal commission finding."
   ],
   [
    "A customer cannot fix a problem with a bank and wants a free external complaint path. The usual next step taught in this course is:",
    [
     "The AOFM",
     "AFCA",
     "A payday lender",
     "The share registry only"
    ],
    1,
    "AFCA is the free external dispute scheme for many finance complaints. The likeliest wrong answer is “The AOFM”. The AOFM issues Commonwealth bonds. It does not hear bank-customer complaints."
   ],
   [
    "Which statement is right?",
    [
     "APRA sets the prices charged in ordinary shops",
     "ASIC is allowed to take deposits from the public",
     "The RBA looks after stability and the payments system",
     "The ACCC is the prudential regulator of banks"
    ],
    2,
    "System stability and payments are RBA roles. The likeliest wrong answer is “The ACCC is the prudential regulator of banks”. The ACCC enforces competition and consumer law. APRA is the prudential regulator."
   ],
   [
    "Why does Australia regulate banks more tightly than many ordinary shops?",
    [
     "Banks do not hold deposits or make loans",
     "Ordinary shops, not the RBA, set the cash rate",
     "Banks never face a sudden loss of depositor trust",
     "Banks borrow short and lend long, so trust matters"
    ],
    3,
    "Depositors can ask for money back quickly, while loans last for years. The likeliest wrong answer is “Banks never face a sudden loss of depositor trust”. The reason is safety and fair treatment, not branding."
   ]
  ],
  "short": [
   [
    "What is the difference between APRA and ASIC?",
    "APRA is the prudential regulator. It checks that banks, insurers and super funds can keep their promises, including by holding enough capital. ASIC is the conduct regulator. It polices companies, markets, financial advice and consumer credit. One asks \"is the institution safe?\" The other asks \"were customers and markets treated fairly?\""
   ],
   [
    "You hold deposits under two brand names that share one banking licence. How does the FCS cap work?",
    "Add the deposits together. The Financial Claims Scheme covers up to $250,000 per account holder per ADI, and brands under the same licence count as one ADI. Amounts above $250,000 are not covered by the FCS. Check APRA if you are unsure whether two brands share a licence."
   ],
   [
    "Why is a capital add-on different from a penalty?",
    "A penalty is money the firm pays out, often after a conduct case. A capital add-on is extra capital the firm must hold as a safety buffer. The add-on stays inside the firm, but it is still costly because capital is expensive to hold. APRA uses prudential tools. ASIC pursues conduct cases."
   ]
  ]
 },
 "f11": {
  "checked": "22 December 2026",
  "notes": [
   "Sample practice for WUCB105. Wages, returns and fees here are examples. Super rules below were checked on official sites. Look them up again before you rely on them in real life.",
   "Methods used: super = rate × qualifying earnings; contributions tax = 15% of the concessional contribution; FV = PV(1 + r)ⁿ; future value of a level yearly contribution C for n years = C × ((1 + r)ⁿ − 1) ÷ r."
  ],
  "rules": [
   "Super guarantee: ATO lists 12% from 1 July 2025, and 12% for 1 July 2026 to 30 June 2027. From 1 July 2026, Payday Super means employers pay super on each payday, and the base is qualifying earnings. The ATO says qualifying earnings are the payments included when calculating super guarantee: ordinary time earnings, all commissions, salary sacrifice amounts that would have been qualifying earnings, and certain payments under the expanded definition of employee. Source: ATO, https://www.ato.gov.au/tax-rates-and-codes/key-superannuation-rates-and-thresholds/super-guarantee (page last updated 17 April 2026) and https://www.ato.gov.au/businesses-and-organisations/super-for-employers/paying-super-on-payday/what-payments-are-qualifying-earnings (page last updated 2 September 2026). The course notes still say ordinary time earnings.",
   "Concessional contributions, including employer super, are usually taxed at 15% in the fund. Source: ATO, https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/growing-and-keeping-track-of-your-super/caps-limits-and-tax-on-super-contributions/understanding-concessional-and-non-concessional-contributions (page last updated 15 January 2026).",
   "Preservation age is 60 if you were born on or after 1 July 1964. You generally need preservation age and a condition of release, such as retirement. Source: ATO, https://www.ato.gov.au/individuals-and-families/super-for-individuals-and-families/super/withdrawing-and-using-your-super/super-withdrawal-options (page last updated 10 July 2026).",
   "Temporary residents who leave Australia may claim a Departing Australia Superannuation Payment (DASP). For a non-working-holiday maker, the taxed element of the taxable component is withheld at 35%. Working holiday makers can face 65%. Source: ATO DASP page, last updated 21 April 2026."
  ],
  "examples": [
   {
    "level": "Easy",
    "situation": "Aisha earns $680 a week in qualifying earnings for 46 weeks. The super guarantee is 12%. (Example wage. The 12% rate is the ATO figure checked on 22 December 2026.)",
    "steps": [
     "Super for one week = $680 × 0.12 = $81.60.",
     "Super for 46 weeks = $81.60 × 46 = $3,753.60.",
     "The employer pays this into Aisha's super fund. It is on top of the wage, not taken out of the $680 as a worker-paid fee.",
     "Confirm the current rate on the ATO site. This example uses 12%."
    ],
    "answer": "Super is $81.60 a week, or $3,753.60 over 46 weeks.",
    "means": "Super is compulsory saving for retirement. The employer pays it into a fund, not into Aisha's spending account."
   },
   {
    "level": "Medium",
    "situation": "The same $3,753.60 of employer contributions arrives in the fund. Contributions tax is 15%. (Example contribution. The 15% rate is the usual ATO concessional rate checked on 22 December 2026.)",
    "steps": [
     "Contributions tax = $3,753.60 × 0.15 = $563.04.",
     "Amount left to invest = $3,753.60 − $563.04 = $3,190.56.",
     "Check: $3,753.60 × 0.85 = $3,190.56.",
     "This tax is paid inside the fund. It is usually lower than the income tax rate on wages, which is one reason super is tax-advantaged."
    ],
    "answer": "Tax is $563.04. $3,190.56 is left to invest.",
    "means": "Not every dollar of employer super stays in the account. The fund withholds contributions tax first."
   },
   {
    "level": "Exam",
    "situation": "Part A: $4,200 already in super grows for 8 years at 6% a year, compounded yearly, with no new contributions. Part B: $10,000 grows for 12 years. Fund A earns 6.8% a year after fees. Fund B earns 5.2% after higher fees. Part C: a temporary resident who is not a working holiday maker claims a DASP. The whole $5,000 balance is taxable component, taxed element. (Example figures. The 35% DASP rate is the ATO ordinary rate checked on 22 December 2026.)",
    "steps": [
     "Part A: FV = $4,200 × 1.06⁸ = $6,694.16.",
     "Part B, Fund A: $10,000 × 1.068¹² = $22,021.91.",
     "Part B, Fund B: $10,000 × 1.052¹² = $18,373.37.",
     "Fee gap = $22,021.91 − $18,373.37 = $3,648.54.",
     "The 1.6 percentage point gap in yearly return, after fees, becomes thousands of dollars because of compounding.",
     "Part C: DASP tax = $5,000 × 0.35 = $1,750.00. Amount paid = $5,000 − $1,750.00 = $3,250.00.",
     "Working holiday makers can face a higher DASP rate. Check the ATO page for the visa type."
    ],
    "answer": "$6,694.16 after 8 years. Fund A ends $3,648.54 ahead of Fund B. The example DASP pays $3,250.00 after $1,750.00 tax.",
    "means": "Super is the time value of money over a working life. Fees, tax and the rules for leaving Australia all change what you finally receive."
   }
  ],
  "mcq": [
   [
    "Super is mainly meant to:",
    [
     "Pay this week's rent",
     "Replace a transaction account",
     "Pay the cash rate",
     "Provide money for retirement"
    ],
    3,
    "Super is long-term retirement saving. The likeliest wrong answer is “Pay this week's rent”. You generally cannot withdraw it for ordinary bills before a condition of release."
   ],
   [
    "A worker earns $500 of qualifying earnings in a week. At a 12% super guarantee, the employer contribution is:",
    [
     "$60.00",
     "$12.00",
     "$500.00",
     "$50.00"
    ],
    0,
    "$500 × 0.12 = $60.00. The likeliest wrong answer is “$50.00”, which uses 10%. The ATO rate checked on 22 December 2026 is 12%. Confirm the current rate on the ATO site."
   ],
   [
    "Qualifying earnings for a year are $36,000. Employer super at 12% is $4,320. Contributions tax at 15% is:",
    [
     "$4,320.00",
     "$648.00",
     "$3,672.00",
     "$36,000.00"
    ],
    1,
    "$4,320 × 0.15 = $648.00. The amount left to invest is $3,672.00, which is the option “$3,672.00”, but the question asks for the tax. The likeliest wrong answer is “$3,672.00”."
   ],
   [
    "Preservation age for someone born on or after 1 July 1964 is:",
    [
     "55",
     "70",
     "60",
     "18"
    ],
    2,
    "The ATO table gives preservation age 60 for birth dates from 1 July 1964. The likeliest wrong answer is “55”. Age 55 applied to people born before 1 July 1960. Check the ATO table for the birth date."
   ],
   [
    "An accumulation account is:",
    [
     "A credit card used for everyday spending",
     "The Age Pension paid by the government",
     "A short-term payday loan from a lender",
     "An account where super builds while you work"
    ],
    3,
    "Most workers have accumulation accounts. The likeliest wrong answer is “The Age Pension paid by the government”. The Age Pension is a government payment. Super is the person's own retirement saving."
   ],
   [
    "Why can a 1.6 percentage point fee-and-return gap matter?",
    [
     "The gap compounds, so the dollar gap grows over time",
     "Super fees are charged only once in a lifetime",
     "Super investment returns are guaranteed by the FCS",
     "The Reserve Bank refunds every super fee in full"
    ],
    0,
    "A lower net return compounds for decades. The likeliest wrong answer is “Super investment returns are guaranteed by the FCS”. The FCS covers eligible bank deposits, not super investment returns."
   ],
   [
    "If you start a new job and do not choose a fund, the employer generally:",
    [
     "Pays no super for that new employee",
     "Pays your stapled fund, or a default fund",
     "Pays the super amount to you as cash wages",
     "Sends the contribution to the share market"
    ],
    1,
    "Stapling means an existing fund can follow you. The likeliest wrong answer is “Pays no super for that new employee”. Super is still payable. Cash in the pay packet is not a substitute."
   ],
   [
    "A temporary resident leaving Australia may be able to claim super as:",
    [
     "Ordinary weekly wages",
     "An immediate Age Pension",
     "A DASP",
     "A home loan"
    ],
    2,
    "DASP is the Departing Australia Superannuation Payment. The likeliest wrong answer is “Ordinary weekly wages”. DASP is a super payment, and tax is withheld. Check eligibility and tax rates on the ATO site."
   ],
   [
    "Growth, balanced and conservative super options differ mainly in:",
    [
     "The investment fee printed on the yearly statement",
     "Whether the employer is required to pay super",
     "The cash-rate target set by the Reserve Bank",
     "The mix of assets, and so the risk and return"
    ],
    3,
    "A growth option usually holds more shares and can rise and fall more. The likeliest wrong answer is “Whether the employer is required to pay super”. The employer contribution rule does not depend on which investment option you pick."
   ],
   [
    "Two super accounts for the same person are costly mainly because:",
    [
     "Each account can charge fees and insurance",
     "The ATO pays a bonus for every extra account",
     "Super cannot be invested",
     "Extra accounts raise the cash rate"
    ],
    0,
    "Duplicate fees and insurance can eat a small balance. The likeliest wrong answer is “The ATO pays a bonus for every extra account”. Extra accounts do not earn a government bonus. Check myGov for the accounts you hold."
   ]
  ],
  "short": [
   [
    "What is the super guarantee, and who pays it?",
    "The super guarantee is the minimum share of qualifying earnings an employer must pay into an employee's super fund. The ATO rate checked on 22 December 2026 is 12%. From 1 July 2026 it is paid on each payday. The worker does not usually pay it out of take-home pay. Confirm the current rate on the ATO site."
   ],
   [
    "Why is super usually locked away until preservation age?",
    "Super is meant to fund retirement, not everyday spending. Preservation stops most people from withdrawing it early. For anyone born on or after 1 July 1964, preservation age is 60. You generally also need a condition of release, such as retirement. Limited early-release rules exist. Check the ATO."
   ],
   [
    "An international student works in Australia and then leaves for good. What should they know about super?",
    "Employers generally pay super for eligible work in Australia. After leaving, and once the temporary visa has ceased, the student may claim a DASP. Tax is withheld, and the rate depends on visa type. If they do not claim it, the fund may later send unclaimed money to the ATO. Check the ATO DASP page before leaving."
   ]
  ]
 }
};
