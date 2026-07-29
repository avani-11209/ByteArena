# ByteArena — API Reference

Base URL: `http://localhost:8000/api/v1`

All protected endpoints require: `Authorization: Bearer <access_token>`

---

## Auth

### `POST /auth/register`
Register a new user.

**Request:**
```json
{ "username": "archer", "email": "archer@example.com", "password": "secret123" }
```
**Response `201`:**
```json
{ "id": "uuid", "username": "archer", "email": "archer@example.com", "rating": 1200, "solved_count": 0, "submission_count": 0, "created_at": "..." }
```

---

### `POST /auth/login`
Authenticate and receive tokens.

**Request:**
```json
{ "email": "archer@example.com", "password": "secret123" }
```
**Response `200`:**
```json
{ "access_token": "eyJ...", "refresh_token": "eyJ...", "token_type": "bearer" }
```

---

### `POST /auth/refresh`
Refresh the access token.

**Request:**
```json
{ "refresh_token": "eyJ..." }
```
**Response `200`:** Same as login.

---

### `GET /auth/me` 🔒
Get current user profile.

**Response `200`:** User object (same as register).

---

### `POST /auth/logout` 🔒
Logout (client should discard tokens).

**Response `204`:** No content.

---

## Problems

### `GET /problems` 🔒
Get paginated problem list.

**Query Params:**
| Param | Type | Description |
|---|---|---|
| `search` | string | Filter by title |
| `difficulty` | easy/medium/hard | Filter by difficulty |
| `page` | int | Page number (default 1) |
| `page_size` | int | Results per page (default 20, max 100) |

**Response `200`:**
```json
{
  "items": [{ "id": "uuid", "title": "Two Sum", "slug": "two-sum", "difficulty": "easy", "tags": [...], "acceptance_rate": 0.512, "is_solved": true }],
  "total": 150, "page": 1, "page_size": 20, "has_next": true, "has_prev": false
}
```

---

### `GET /problems/{slug}` 🔒
Get full problem detail.

**Response `200`:**
```json
{
  "id": "uuid", "title": "Two Sum", "slug": "two-sum", "difficulty": "easy",
  "description": "<p>Given an array...</p>",
  "constraints": "2 <= nums.length <= 10^4",
  "examples": [{ "input": "nums = [2,7,11,15], target = 9", "output": "[0,1]", "explanation": "..." }],
  "tags": [{ "id": "uuid", "name": "Array", "slug": "array" }],
  "acceptance_rate": 0.512, "total_submissions": 10234, "created_at": "..."
}
```

---

## Submissions

### `POST /submissions` 🔒
Submit a solution.

**Request:**
```json
{ "problem_id": "uuid", "language": "python", "code": "def twoSum(nums, target):\n    ..." }
```
**Response `201`:**
```json
{
  "id": "uuid", "user_id": "uuid", "problem_id": "uuid",
  "problem_title": "Two Sum", "problem_slug": "two-sum",
  "language": "python", "code": "...", "status": "accepted",
  "runtime_ms": 48, "memory_kb": 14200, "created_at": "..."
}
```

Supported languages: `python`, `javascript`, `typescript`, `cpp`, `java`, `go`, `rust`

---

### `GET /submissions` 🔒
Get current user's submission history.

**Query Params:** `page`, `page_size`

**Response `200`:** Paginated list of submission objects.

---

## Leaderboard

### `GET /leaderboard` 🔒
Get ranked user list (cached 60s).

**Query Params:** `page`, `page_size`

**Response `200`:**
```json
{
  "items": [{
    "rank": 1,
    "user": { "id": "uuid", "username": "coder1", "rating": 2850, "avatar_url": null },
    "solved_count": 312, "submission_count": 420, "acceptance_rate": 0.743
  }],
  "total": 1000, "page": 1, "page_size": 25, "has_next": true, "has_prev": false
}
```

---

## Error Format

All errors return:
```json
{ "detail": "Human readable error message" }
```

| Status | Meaning |
|---|---|
| 400 | Bad request / validation error |
| 401 | Unauthenticated |
| 403 | Forbidden |
| 404 | Not found |
| 409 | Conflict (e.g., duplicate email) |
| 422 | Unprocessable entity (Pydantic validation) |
| 500 | Internal server error |
