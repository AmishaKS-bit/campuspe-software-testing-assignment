# CampusPe – API Testing Execution Report

## 1. Environment
- Application: CampusPe
- Environment: Pre-production
- Web URL: https://preprod-5927.campuspe.com/
- API base URL: https://api-preprod.campuspe.com
- Tools: Postman (Lightweight API Client) and Browser Developer Tools
- Test date: 2 December 2026
- Account: authorised test account (credentials, tokens and cookies are not recorded in this report)

## 2. Execution Summary

| Metric | Result |
|---|---:|
| Total planned test cases | 15 |
| Executed | 8 |
| Passed | 8 |
| Failed | 0 |
| Blocked | 2 |
| Not executed | 5 |

## 3. Results

| ID | Scenario | Endpoint | Result | Status |
|---|---|---|---|---|
| API_001 | Valid login request | POST /api/auth/login | 200 OK; session token and user details returned | Passed |
| API_002 | Invalid password | POST /api/auth/login | 400; INVALID_CREDENTIALS, "Email or password is incorrect." | Passed |
| API_003 | Empty login fields | POST /api/auth/login | 400; VALIDATION_ERROR naming email and password | Passed |
| API_004 | Missing authorization | GET /api/profile | 401; AUTH_REQUIRED, "Please log in." | Passed |
| API_005 | Invalid token | GET /api/profile | 401 Unauthorized | Passed |
| API_006 | Valid profile request | GET /api/profile | 200 OK; profile data returned (see API_BUG_001) | Passed |
| API_007 | Missing required parameter | POST /api/auth/login | 400; VALIDATION_ERROR identifying the missing password | Passed |
| API_008 | Job listing request | GET /api/jobs/recommended | Not executed | Not Executed |
| API_009 | Job filter request | GET /api/jobs/recommended | Not executed | Not Executed |
| API_010 | Invalid filter value | GET /api/jobs/recommended | Not executed | Not Executed |
| API_011 | Job details request | Not identified | Job details endpoint not identified | Blocked |
| API_012 | Invalid job ID | Not identified | Job details endpoint not identified | Blocked |
| API_013 | Response format | Observed endpoints | Responses seen were JSON with a consistent structure; Content-Type not checked | Not Executed |
| API_014 | UI/API data consistency | GET /api/profile | Not executed | Not Executed |
| API_015 | Server error handling | Error responses observed | 400 and 401 responses showed only a code and message; no stack traces, paths or internal details | Passed |

## 4. Defects and Observations

**API_BUG_001 – Profile response includes a password field (potential security defect, High, pending confirmation)**
- Endpoint: `GET /api/profile`
- Steps: log in with an authorised test account, send the profile request with a valid token, read the response body.
- Expected: no password or secret appears in the response.
- Actual: the response contains a `platformPassword` field with a plain-text value. The value is not recorded in this report.
- Note: the field's purpose should be confirmed with the project team before it is treated as a confirmed defect.

**API_OBS_001 – Invalid credentials return 400 (observation, Low)**
- `POST /api/auth/login` with a wrong password returns 400 Bad Request with a clear message. A 401 status would be more conventional. The behaviour is consistent and the response is safe.

## 5. Observations
- Protected endpoints rejected requests with no token and with an invalid token (401).
- Validation errors were clear, named the affected fields and exposed no internal details.
- The login error message does not reveal whether the email or the password was wrong.

## 6. Limitations
- Job listing, filter and invalid-filter requests (API_008 to API_010) were identified but not yet run.
- No job details endpoint was identified, so API_011 and API_012 are Blocked.
- API_013 and API_014 were not fully executed.
- Only one authorised test account was used. No load, destructive or production testing was performed.

## 7. Conclusion
Seven authentication and profile scenarios were executed and passed, together with error-handling checks on the responses observed. One potential security issue (API_BUG_001) was found in the profile response and needs confirmation. The remaining cases are marked Blocked or Not Executed, with the reason, and are not reported as Passed or Failed.
