# Finance Lab

**Can we afford the hire?** A five-minute case by JR Gonzales, CPA.

March looks good. Spending is $80,000 below budget, Operations wants an analyst and a draft memo says the money is there. Would you put “fully funded” in writing?

## Try the case

**[Play the hiring challenge](https://jrgthecpa-glitch.github.io/finance-lab/)** in your browser. No account or installation needed.

1. Open the five records in any order. On a keyboard, use the left and right arrows. On a phone, tap the file name to open the list.
2. Decide whether you’d sign the memo. Cite the files that shaped your answer. You can open any unread file from the decision screen and return to your choices.
3. Read the update from Operations and choose a staffing plan. Compare your reply to the CFO with the suggested one, then move the slider to see the budget impact by month. Try **Change plan** to compare recommendations.

Prefer to play offline? Download the repository as a ZIP, unzip it and open **[index.html](index.html)** in your browser. Keep the files together.

The company, documents and AI memo are fictional. All amounts are in US dollars. Closing or refreshing the page clears your choices.

## Take this to a budget meeting

Use the blank [Excel worksheet](Hiring-review.xlsx) to check a hiring request. Enter costs as positive amounts in the yellow cells. Enter zero for costs that do not apply. Leave unconfirmed amounts blank.

The case and worksheet are for educational use only and do not provide professional advice.

Read the two results separately. **First-year funding** compares 12 months of confirmed savings with the full cost of the role. **Closing month** tells you whether the monthly variance is explained. You can have a funded hire and still need to investigate a missing expense.

The sheet assumes steady monthly costs, an entire year in the role and no one-time hiring or cancellation charges. If a contract ends partway through the year, model the affected months separately before relying on an annual total.

For a group discussion, ask everyone to decide independently before opening the update. Compare the evidence that changed each person's answer. What else would you want to learn about the role before extending an offer?

<details>
<summary>Check the math after you play</summary>

The case assumptions and calculations are at the top of [case.js](case.js). The closing month and the hiring year are separate periods.

- The memo assumes $2,500 of the other $70,000 will repeat every month. The $47,600 unrecorded study and $22,400 delayed workshop account for all $70,000. After the accrual, March spending is $467,600. Only the $10,000 vendor discount repeats.
- Starting May 1, the lower vendor rate saves $120,000 annually against $150,000 of annual hiring costs. Keeping the contractor leaves a $30,000 gap.
- Ending the contract saves an additional $36,000. The first year then has $6,000 left. The team still needs to confirm it can absorb the work.
- The case documents the vendor price and budget through next April 30. Check the renewal price and the next budget before counting on another year of savings.

To reproduce the comparison in Excel, enter 500000, 420000, 47600 and 22400 in C9 through C12. Put 40000 and 30000 in C19 and C20, then 120000 and 30000 in C27 and C28. Switch C22 from 0 to 3000 to see the impact of replacing the contractor. C17 should reconcile to zero. Set C12 to 0 to see the $22,400 unexplained variance alongside the unchanged $6,000 funding surplus. Restore C12 to 22400 to reconcile the month.

The optional [browser test](tests/hiring.test.cjs) checks the decisions against the expected numbers. With Node.js, Playwright and Chromium installed, run `node --test tests/hiring.test.cjs` from this folder. Set `BROWSER_CHANNEL` to `msedge` to use an installed copy of Edge. The exercise itself needs only a browser.

</details>
