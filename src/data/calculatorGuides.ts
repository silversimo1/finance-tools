import type { CalculatorGuide, CalculatorId } from '../types/finance';

export const CALCULATOR_GUIDES: Record<CalculatorId, CalculatorGuide> = {
  'compound-interest': {
    h1: 'Compound Interest Calculator',
    intro:
      'Use our interactive compound interest calculator to forecast investment growth, compare daily versus monthly compounding schedules, and separate nominal future dollars from real inflation-adjusted purchasing power.',
    sections: [
      {
        heading: 'How the Compound Interest Formula Builds Exponential Wealth',
        paragraphs: [
          'Unlike simple interest, which calculates returns solely on your starting principal, compound interest pays returns on both your original deposit and every dollar of previously reinvested interest, dividends, and capital gains. Early in a savings plan, your monthly deposits drive most of the balance increase. Once your portfolio crosses the ten-to-fifteen-year mark, reinvested earnings routinely exceed your annual out-of-pocket contributions.',
          'Our engine combines the standard lump-sum growth equation A = P(1 + r/n)^(nt) with an annuity series for ongoing monthly deposits PMT × [((1 + r/n)^(nt) − 1) / (r/n)]. Here P represents starting principal, r is the nominal annual return, n is compounding periods per year (365 for daily, 12 for monthly, 4 for quarterly, or 1 for annual), and t is total years invested.',
        ],
        table: {
          headers: ['Time Horizon', 'Total Contributed ($10k + $500/mo)', 'Balance at 8% APY', 'Share From Compounding'],
          rows: [
            ['5 Years', '$40,000', '$51,488', '22.3%'],
            ['10 Years', '$70,000', '$113,189', '38.2%'],
            ['20 Years', '$130,000', '$340,770', '61.9%'],
            ['30 Years', '$190,000', '$844,539', '77.5%'],
          ],
        },
      },
      {
        heading: 'Compounding Frequency and Effective Annual Yield (APY)',
        paragraphs: [
          'Banks and brokerage cash sweep accounts quote an annual interest rate (APR) alongside an Effective Annual Yield (APY) that reflects compounding cadence. An 8.00% nominal rate compounded once per year yields exactly 8.00%. Compounded monthly, the same 8.00% nominal rate produces an 8.30% effective annual yield, while daily compounding reaches 8.33% APY.',
          'For stock index funds and ETFs, returns do not accrue on a daily fixed schedule. Instead, portfolio value compounds continuously through corporate earnings growth and quarterly dividend reinvestment (DRIP). Holding low-cost index funds inside tax-advantaged accounts such as a 401(k) or Roth IRA eliminates annual dividend tax drag and keeps 100% of every payout compounding.',
        ],
      },
      {
        heading: 'Adjusting Projections for Inflation and Fee Drag',
        paragraphs: [
          'A million-dollar headline balance thirty years from now will not buy what one million dollars buys today. Modeling a realistic 2.5% to 3.0% annual inflation rate inside the calculator translates future nominal wealth into today’s purchasing power so you can verify whether your savings trajectory genuinely supports your future lifestyle.',
          'Just as important as inflation is expense-ratio discipline. Paying a 1.0% advisory or fund fee on an 8.0% portfolio drops your net compounding rate to 7.0%. Over a 30-year horizon with $500 monthly deposits, that single 1% fee difference quietly transfers over $135,000 out of your ending balance. Automating deposits on payday, reinvesting dividends, and keeping fund fees below 0.15% are the highest-leverage levers in long-term compounding.',
        ],
      },
    ],
  },
  fire: {
    h1: 'FIRE Calculator',
    intro:
      'Determine your exact Financial Independence number, discover when you reach Coast FIRE, and test how your monthly savings rate and safe withdrawal rate accelerate your early retirement age.',
    sections: [
      {
        heading: 'Calculating Your FIRE Number With the 25× Rule',
        paragraphs: [
          'Financial Independence, Retire Early (FIRE) hinges on a single equation: Annual Living Expenses divided by your Safe Withdrawal Rate. Under the widely cited 4% Rule derived from the Trinity Study, a diversified portfolio equal to 25 times your annual spending historically sustained inflation-adjusted withdrawals for at least 30 years across varying stock and bond market cycles.',
          'For example, a household spending $55,000 per year targets a baseline FIRE portfolio of $1,375,000 ($55,000 ÷ 0.04). If you plan to retire in your late 30s or 40s and need your assets to last 45 to 55 years, modeling a more conservative 3.5% withdrawal rate raises your target multiple to 28.6× annual expenses ($1,571,429) for added sequence-of-returns resilience.',
        ],
        table: {
          headers: ['FIRE Strategy', 'Annual Spending Example', 'Target at 4.0% SWR', 'Target at 3.5% SWR'],
          rows: [
            ['Lean FIRE', '$38,000 / yr', '$950,000', '$1,085,714'],
            ['Standard FIRE', '$55,000 / yr', '$1,375,000', '$1,571,429'],
            ['Fat FIRE', '$110,000 / yr', '$2,750,000', '$3,142,857'],
            ['Coast FIRE (Age 30 → 65)', '$55,000 / yr (at 5% real)', '~$249,000 today', '~$285,000 today'],
          ],
        },
      },
      {
        heading: 'Why Savings Rate Controls Your Timeline More Than Income',
        paragraphs: [
          'Most households focus exclusively on investment returns, yet your savings rate is the dominant variable within your control. Every percentage point increase in your savings rate strikes twice: it adds fresh capital to your monthly investment contributions while permanently lowering the annual lifestyle cost your future portfolio must cover.',
          'Starting from zero at a 5% real return after inflation, saving 15% of take-home pay typically takes over 40 years to reach financial independence. Increasing that savings rate to 40% compresses the journey to roughly 22 years, and saving 60% reaches full work-optional status in roughly 12.5 years.',
        ],
      },
      {
        heading: 'Coast FIRE, Bridge Accounts, and Early Retirement Risks',
        paragraphs: [
          'Reaching Full FIRE is not the only milestone worth tracking. Coast FIRE occurs the moment your existing portfolio is large enough that compound growth alone—even if you never invest another dollar—will grow to your full FIRE target by traditional retirement age 65. Once you pass Coast FIRE, you only need to earn enough to cover current expenses, opening the door to part-time consulting, sabbaticals, or lower-stress work.',
          'Before leaving full-time employment early, plan around three practical constraints: health insurance prior to Medicare eligibility at age 65, tax-efficient bridge liquidity (such as taxable brokerage assets, Roth IRA contribution basis, or a 5-year Roth conversion ladder), and a 12-to-24 month high-yield cash buffer to avoid selling equities during market downturns.',
        ],
      },
    ],
  },
  retirement: {
    h1: 'Retirement Calculator',
    intro:
      'Forecast your long-term 401(k) and IRA nest egg, quantify the true value of employer matching contributions, and verify whether your portfolio sustains inflation-adjusted retirement income through age 90.',
    sections: [
      {
        heading: 'Two Phases of Retirement Math: Accumulation vs. Drawdown',
        paragraphs: [
          'Accurate retirement planning requires modeling two separate financial regimes. During your accumulation years, regular monthly contributions and employer 401(k) matches benefit from higher equity exposure and dollar-cost averaging across market cycles. Even modest employer matches generate an immediate 100% return on matched dollars before market compounding even begins.',
          'Once paychecks stop at retirement age, your portfolio transitions into distribution mode. Because withdrawing cash during an early bear market permanently shrinks the base left to recover—known as sequence-of-returns risk—retirees typically shift toward a balanced stock-and-bond allocation with a lower assumed post-retirement return and lower volatility.',
        ],
        table: {
          headers: ['Starting Age', 'Monthly Total ($1,100 + $300 Match)', 'Nominal Balance at Age 65 (7.5%)', 'Real Purchasing Power (2.5% Inflation)'],
          rows: [
            ['Age 25 (40 yrs)', '$1,400 / mo', '$4,233,000', '$1,576,000'],
            ['Age 35 (30 yrs)', '$1,400 / mo (+$95k start)', '$2,718,000', '$1,296,000'],
            ['Age 45 (20 yrs)', '$1,400 / mo (+$95k start)', '$1,182,000', '$721,000'],
            ['Age 55 (10 yrs)', '$1,400 / mo (+$95k start)', '$445,000', '$347,000'],
          ],
        },
      },
      {
        heading: 'Sizing Your Target Retirement Income After Inflation',
        paragraphs: [
          'A frequent mistake in retirement modeling is projecting future expenses in today’s dollars without indexing them to inflation. At 2.5% annual inflation, $75,000 of annual lifestyle spending today requires approximately $123,000 per year two decades later and nearly $157,000 per year thirty years from now.',
          'Rather than aiming for 100% of your working gross salary, most planners target a 70% to 85% income replacement ratio. Payroll taxes, ongoing 401(k) savings, and often mortgage principal-and-interest payments disappear upon retirement. Subtract expected Social Security or pension benefits from your annual spending budget to isolate the exact net portfolio gap your savings must produce.',
        ],
      },
      {
        heading: 'Closing a Retirement Shortfall Before Leaving Work',
        paragraphs: [
          'If our retirement calculator shows your portfolio depleting before your target life expectancy, four practical adjustments restore sustainability rapidly: capture 100% of any employer match first, automate 1% annual contribution escalations alongside raises, use IRS age-50+ catch-up limits in your 401(k) and IRA, and test delaying retirement by just two to three years.',
          'Working two extra years is unusually powerful because it delivers a triple benefit: two more years of contributions, two more years of compounding on your largest balance, and two fewer years of retirement withdrawals—while potentially boosting monthly Social Security payouts.',
        ],
      },
    ],
  },
  mortgage: {
    h1: 'Mortgage Calculator',
    intro:
      'Break down your complete monthly housing cost including principal, interest, property taxes, homeowners insurance, and PMI—and see how extra monthly principal payments eliminate years of mortgage debt.',
    sections: [
      {
        heading: 'Understanding Full Monthly PITI Payments and Escrow',
        paragraphs: [
          'Advertised mortgage rates only reflect Principal and Interest (P&I). When lenders underwrite your debt-to-income ratio—and when you budget for homeownership—they evaluate full PITI: Principal, Interest, Property Taxes, and Homeowners Insurance, plus any monthly Homeowners Association (HOA) dues.',
          'Using the standard fixed-rate amortization equation M = P × [r(1 + r)^n] ÷ [(1 + r)^n − 1], monthly principal and interest stay constant across the entire loan term. However, property taxes and hazard insurance escrows generally adjust upward over time alongside local home assessments and rebuilding costs, making it essential to model realistic tax and insurance inputs from day one.',
        ],
        table: {
          headers: ['Scenario ($360k Loan, 6.5%)', 'Monthly P&I Payment', 'Payoff Timeline', 'Total Lifetime Interest'],
          rows: [
            ['30-Year Standard', '$2,275 / mo', '30.0 Years', '$459,160'],
            ['30-Year + $200/mo Extra', '$2,475 / mo', '24.3 Years', '$355,890'],
            ['30-Year + $500/mo Extra', '$2,775 / mo', '19.1 Years', '$268,410'],
            ['15-Year Fixed (6.0% example)', '$3,038 / mo', '15.0 Years', '$186,820'],
          ],
        },
      },
      {
        heading: 'Down Payments and Private Mortgage Insurance (PMI)',
        paragraphs: [
          'Putting at least 20% down immediately eliminates Private Mortgage Insurance (PMI) on conventional mortgages and lowers your borrowed principal. When buyers put 5% to 15% down to preserve emergency liquidity, lenders typically add annual PMI equal to 0.4% to 1.1% of the loan amount until your loan-to-value (LTV) ratio drops to 78%–80%.',
          'Because early 30-year amortization applies roughly 75% to 85% of each payment toward interest rather than principal, reaching 20% equity through scheduled payments alone can take seven to nine years unless home values rise or you apply extra principal prepayments.',
        ],
      },
      {
        heading: 'How Extra Principal Payments Transform Amortization',
        paragraphs: [
          'Every extra dollar sent directly to principal permanently erases that principal from all future monthly interest calculations. Even adding $200 per month on a $360,000 30-year mortgage at 6.5% shaves more than five and a half years off the schedule and saves over $103,000 in lifetime interest—without locking you into the mandatory higher payment of a 15-year note.',
          'Before sending prepayments, confirm with your loan servicer that extra funds are coded strictly as "principal curtailment" rather than advancing future payment due dates, and maintain a liquid 3-to-6 month household reserve before aggressively paying down mortgage debt.',
        ],
      },
    ],
  },
  loan: {
    h1: 'Loan Calculator',
    intro:
      'Calculate fixed monthly payments, total borrowing costs, upfront origination fee drag, and exact months saved from extra principal payments across personal loans, auto financing, and debt consolidation.',
    sections: [
      {
        heading: 'How Fixed-Rate Loan Amortization Works',
        paragraphs: [
          'Installment loans—including personal loans, auto loans, and student loan refinances—use fixed monthly amortization: Monthly Payment = L × [i(1 + i)^m] ÷ [(1 + i)^m − 1], where L is the borrowed principal, i is the monthly interest rate (annual rate divided by 12), and m is the total number of monthly payments.',
          'Although your required monthly bill stays identical from month one through payoff, the internal split changes every month. Early payments carry the highest interest charge because your remaining principal is at its peak; each subsequent payment trims principal slightly more until the final installments go almost entirely toward principal.',
        ],
        table: {
          headers: ['Loan Term ($25,000 at 7.9%)', 'Monthly Payment', 'Total Interest Paid', 'Payoff w/ $100 Extra/mo'],
          rows: [
            ['36 Months (3 Yrs)', '$782 / mo', '$3,160', '31 mos ($2,705 int.)'],
            ['48 Months (4 Yrs)', '$609 / mo', '$4,239', '40 mos ($3,490 int.)'],
            ['60 Months (5 Yrs)', '$506 / mo', '$5,342', '49 mos ($4,240 int.)'],
            ['72 Months (6 Yrs)', '$437 / mo', '$6,469', '56 mos ($4,940 int.)'],
          ],
        },
      },
      {
        heading: 'Interest Rate vs. APR and Origination Fees',
        paragraphs: [
          'Lenders often advertise an attractive base interest rate while charging a 1% to 6% upfront origination fee. While your monthly payment is calculated from the base note rate, the Annual Percentage Rate (APR) folds that origination fee into the true annualized cost of borrowing.',
          'On a $25,000 personal loan with a 4% origination fee ($1,000), you may receive only $24,000 in usable cash while repaying principal and interest on the full $25,000. Use the origination fee slider in our loan calculator to compare a zero-fee lender at a slightly higher rate against a fee-heavy lender with a lower headline rate.',
        ],
      },
      {
        heading: 'Smart Strategies to Pay Off Loans Faster',
        paragraphs: [
          'Choosing a shorter term—such as 36 or 48 months instead of 72 months—cuts lifetime interest charges dramatically and frequently qualifies for lower lender rate tiers. If you prefer the safety net of a lower mandatory monthly payment, take a 60-month simple-interest loan with zero prepayment penalties and automate an extra $50 to $150 monthly principal transfer.',
          'Always verify in your promissory note that the loan uses simple daily or monthly interest with no prepayment penalty, and prioritize paying off high-APR unsecured debt above 7%–8% before allocating surplus cash to lower-yielding cash accounts.',
        ],
      },
    ],
  },
  roi: {
    h1: 'Investment Growth & ROI Calculator',
    intro:
      'Measure total investment growth, annualized Compound Annual Growth Rate (CAGR), cash-on-cash yield, and after-tax net profit to compare stocks, real estate, and business capital projects on equal terms.',
    sections: [
      {
        heading: 'Total ROI vs. Annualized Investment Growth (CAGR)',
        paragraphs: [
          'Simple Return on Investment—calculated as (Net Profit ÷ Total Cost Basis) × 100—tells you the cumulative percentage gain on capital deployed, but it hides the most important factor in finance: time. A 60% total return achieved over two years represents extraordinary capital efficiency, whereas a 60% total return stretched across ten years barely beats treasury yields.',
          'Annualizing performance via Compound Annual Growth Rate (CAGR = (Ending Value ÷ Beginning Cost Basis)^(1/t) − 1) places every asset class on an apples-to-apples annual yardstick. Adding annual cash flow such as rental income or dividends captures total return accurately across both income-producing and appreciation-driven investments.',
        ],
        table: {
          headers: ['Investment Type ($55k Basis)', '5-Yr Ending Value + Cash', 'Total Net ROI', 'Annualized CAGR'],
          rows: [
            ['High-Yield Cash (4.2%)', '$67,560', '+22.8%', '4.2%'],
            ['Diversified Equity ETF (8.5%)', '$82,700', '+50.4%', '8.5%'],
            ['Rental Property (Cash Flow + Equity)', '$101,000', '+83.6%', '12.9%'],
            ['Small Business / Capex Expansion', '$125,000', '+127.3%', '17.8%'],
          ],
        },
      },
      {
        heading: 'Accounting for Full Cost Basis and Recurring Cash Flow',
        paragraphs: [
          'Headline ROI figures regularly overstate real profits by omitting acquisition and holding expenses. When evaluating real estate, include closing costs, loan points, inspection fees, and initial renovation capital expenditures inside Additional Costs so your denominator reflects every dollar put at risk.',
          'For dividend stocks and rental properties, our calculator tracks Cash-on-Cash Yield separately from appreciation at exit. Cash-on-Cash Yield measures recurring annual cash distributions divided by total out-of-pocket capital, showing how hard your money works year by year before any future sale.',
        ],
      },
      {
        heading: 'Evaluating After-Tax Net Profit and Risk-Adjusted Returns',
        paragraphs: [
          'Pre-tax returns never tell the full story. Short-term trading gains, bond interest, and high-yield savings payouts are typically taxed at ordinary federal and state marginal income brackets, whereas long-term capital gains held over 12 months and depreciated rental income often retain significantly more after-tax value.',
          'Pair the tax-rate input with realistic risk expectations: higher target CAGRs in private business capex or leveraged real estate compensate for lower liquidity and hands-on management hours, while broad market index ETFs prioritize instant liquidity and passive execution.',
        ],
      },
    ],
  },
};
