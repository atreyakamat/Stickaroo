# Stickaroo REST API

Base URL: `/api`

## Auth
| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/auth/register` | Create account. Body: `{ username, email, password, confirmPassword }` |
| POST | `/auth/login` | Returns `{ user, token }` |
| POST | `/auth/logout` | Invalidates session |
| GET | `/auth/me` | Get current user |

## Notes
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/notes` | Accepts `folder`, `search`, `includeArchived`, `includeDeleted` query params |
| POST | `/notes` | Body supports content, color, pinned, folder, position, transparency, rotation |
| PUT | `/notes/:id` | Update note |
| DELETE | `/notes/:id` | Soft delete (moves to recycle) |

## Folders
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/folders` | List folders |
| POST | `/folders` | Body `{ name }` |
| DELETE | `/folders/:id` | Remove folder |

## Errors
Errors follow `{ success: false, message }`. Validation errors return HTTP 400; auth errors 401; rate limit 429.
