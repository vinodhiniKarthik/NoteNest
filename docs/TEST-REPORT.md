# NoteNest – Software Test Report

## 1. Testing Information

| Field | Details |
|---|---|
| Project Name | NoteNest – Notes Management Application |
| Application Type | React.js Web Application |
| Tester | [Enter tester name] |
| Testing Date | [Enter date] |
| Browser | [Enter browser and version] |
| Testing Environment | Local Development Server (Vite) |

## 2. Testing Objective

The objective of testing is to verify that the NoteNest application functions correctly, handles user interactions, maintains note data, and provides a responsive interface.

## 3. Functional Test Cases

| ID | Test Scenario | Expected Result | Actual Result | Status |
|---|---|---|---|---|
| TC-01 | Create a note | New note appears in the notes list | Pending | Not Tested |
| TC-02 | Save with an empty title | Validation error is displayed | Pending | Not Tested |
| TC-03 | Edit an existing note | Updated changes are displayed | Pending | Not Tested |
| TC-04 | Cancel note deletion | Note remains unchanged | Pending | Not Tested |
| TC-05 | Confirm note deletion | Selected note is removed | Pending | Not Tested |
| TC-06 | Search by title or content | Only matching notes are displayed | Pending | Not Tested |
| TC-07 | Pin a note | Note appears in the pinned section | Pending | Not Tested |
| TC-08 | Refresh the application | Previously saved notes remain available | Pending | Not Tested |
| TC-09 | Navigate to an invalid route (`/abc`) | Not Found page is displayed | Pending | Not Tested |
| TC-10 | Open application at 360px width | Layout works without horizontal scrolling | Pending | Not Tested |

## 4. Testing Procedure

1. Start the application using `npm run dev`.
2. Open the application in a supported browser.
3. Execute each test case individually.
4. Compare the actual behavior with the expected result.
5. Record the actual result.
6. Update the test status based on the observed behavior.

## 5. Test Status Definitions

- **Pass:** Actual result matches the expected result.
- **Fail:** Actual result does not match the expected result.
- **Not Tested:** Test has not yet been executed.

## 6. Build Verification

| Test | Expected Result | Status |
|---|---|---|
| Run `npm install` | Dependencies install successfully | Pending |
| Run `npm run dev` | Development server starts | Pending |
| Run `npm run build` | Production build completes successfully | Pending |

## 7. Testing Summary

| Metric | Count |
|---|---:|
| Total Functional Test Cases | 10 |
| Passed | 0 |
| Failed | 0 |
| Not Tested | 10 |

**Note:** The summary above is an initial template. Update the counts after executing the test cases.

## 8. Conclusion

This report provides a structured approach to validating the NoteNest application. Final testing conclusions should be recorded only after all relevant test cases have been executed.