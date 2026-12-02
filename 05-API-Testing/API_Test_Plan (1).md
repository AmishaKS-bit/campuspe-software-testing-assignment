# CampusPe – API Test Plan

## 1. Objective
To verify that CampusPe APIs return correct HTTP status codes, valid response data, proper error messages, and maintain data consistency.

## 2. Scope
The following API areas will be considered, subject to API availability and authorization:

- User registration and login
- Authentication and session management
- User profile details
- Job listings and job filters
- Job details
- Chatbot search, if an API is exposed
- Subscription and plan details
- Integrations, if APIs are exposed

## 3. Testing Types
- Functional API testing
- Positive and negative testing
- Input validation
- Authentication and authorization testing
- Response code validation
- Error handling
- Data consistency testing

## 4. Tools
- Postman
- Browser Developer Tools
- CampusPe pre-production environment

## 5. Test Approach
1. Identify API endpoints through authorized application usage and browser Network tools.
2. Record HTTP methods, request parameters, headers, and response formats.
3. Execute valid and invalid requests using authorized test accounts.
4. Verify response codes and response body.
5. Check required-field validation and error handling.
6. Compare API responses with the information displayed in the UI.
7. Record results and attach screenshots where appropriate.

## 6. Safety Restrictions
- Use only authorized pre-production APIs.
- Do not access production or private APIs without permission.
- Do not perform destructive requests.
- Do not expose passwords, tokens, cookies, or personal information.
- Do not perform high-volume or load testing.
- Do not make actual payments or submit job applications.

## 7. Exit Criteria
API testing is complete when all accessible and authorized test cases have been executed or clearly marked as Blocked, and observations have been documented.

## 8. Identified Endpoints (pre-production)
API base URL: `https://api-preprod.campuspe.com`. The endpoints below were identified through authorized use of the application and the browser Network tool.

| Area | Method | Endpoint |
|---|---|---|
| Login | POST | `/api/auth/login` |
| User profile | GET | `/api/profile` |
| Job listing and filters | GET | `/api/jobs/recommended?offset=0&limit=24&board=all&country=india&remote=false` |

No job details endpoint has been identified yet, so the job details test cases remain Blocked until one is found.
