Problem 6: Architecture

----------------------------------------------------------------------
----------------------------------------------------------------------
1. Overview

This module implements a secure, real-time scoreboard service for a website.
It tracks user scores, exposes the top 10 leaderboard, and pushes live updates whenever a user completes a valid action.

The backend is responsible for:

- Securely updating scores

- Preventing unauthorized or malicious score manipulation

- Broadcasting live leaderboard updates to connected clients

----------------------------------------------------------------------
----------------------------------------------------------------------
2. Scope

a)In Scope

	- Score updates triggered by user actions

	- Authentication and authorization

	- Real-time leaderboard updates

	- Top 10 leaderboard retrieval

b)Out of Scope

	- Frontend implementation

	- Definition of the user action itself

	- UI/UX design

	- Payment or reward systems

----------------------------------------------------------------------
----------------------------------------------------------------------
3. Functional Requirements

- The system must maintain a score per user

- The system must expose the top 10 users by score

- Completing a valid action increases a user’s score

- Score updates must be reflected live

- Unauthorized users must not be able to update scores

----------------------------------------------------------------------
----------------------------------------------------------------------
4. Non-Functional Requirements

- Low latency updates (< 1s propagation)

- Horizontal scalability

- High availability

- Secure against tampering and replay attacks

- Auditable score changes

----------------------------------------------------------------------
----------------------------------------------------------------------
5. High-Level Architecture
a)Components

	- Client Application

	- API Server

	- Authentication Layer

	- Score Service

	- Persistent Storage

	- Real-Time Messaging Layer (WebSocket / SSE)

	- Optional Cache / Pub-Sub (e.g., Redis)

----------------------------------------------------------------------
----------------------------------------------------------------------
6. Security Model
a)Authentication

- All protected endpoints require: Authorization: Bearer <JWT_TOKEN>

- JWT must include:
	~user_id
	~iat (issued at)
	~exp (expiry)


b) Authorization Rules

	~Only authenticated users may update scores

	~Score increments are calculated server-side

	~Each action can only be claimed once

----------------------------------------------------------------------
----------------------------------------------------------------------
7. API Endpoints
----------------------------------------------------------------------
7.1 Update Score

a)POST /api/v1/score/update

b)Headers

		Authorization: Bearer <JWT_TOKEN>
		Content-Type: application/json

c)Request Body

		{
		  "action_id": "string"
		}

c)Processing Steps

	~Validate JWT

	~Extract user_id

	~Validate action_id

	~Ensure action has not been processed before (idempotency)

	~Increment user score atomically

	~Update leaderboard cache

	~Emit real-time update event

d)Response
		{
		  "success": true,
		  "new_score": 100
		}

----------------------------------------------------------------------
----------------------------------------------------------------------
7.2 Get Top 10 Leaderboard

a)GET /api/v1/leaderboard/top

b)Response
	{
	  "leaderboard": [
		{ "user_id": "u1", "score": 300 },
		{ "user_id": "u2", "score": 280 }
	  ]
	}


c)Used for:

- Initial page load

- Fallback if real-time connection fails

----------------------------------------------------------------------
----------------------------------------------------------------------
8. Real-Time Updates
a)Transport

- WebSockets (preferred)

- Server-Sent Events (acceptable alternative)

b)Endpoint

	/ws/leaderboard

c)Event Payload
	{
	  "type": "LEADERBOARD_UPDATED",
	  "leaderboard": [
		{ "user_id": "u1", "score": 301 },
		{ "user_id": "u2", "score": 280 }
	  ]
	}


- Only the top 10 leaderboard is broadcast.

----------------------------------------------------------------------
----------------------------------------------------------------------
9. Execution Flow Diagram
		┌─────────────┐
		│ Client(User)│
		└──────┬──────┘
			   │ Action Completed
			   ▼
		┌─────────────────────┐
		│ POST /score/update  │
		└──────┬──────────────┘
			   │
			   ▼
		┌─────────────────────┐
		│ Authentication JWT  │
		└──────┬──────────────┘
			   │
			   ▼
		┌─────────────────────┐
		│ Action Idempotency  │
		│ Validation          │
		└──────┬──────────────┘
			   │
			   ▼
		┌─────────────────────┐
		│ Atomic Score Update │
		└──────┬──────────────┘
			   │
			   ▼
		┌─────────────────────┐
		│ Leaderboard Refresh │
		└──────┬──────────────┘
			   │
			   ▼
		┌─────────────────────┐
		│ Realtime Broadcast  │──► Connected Clients
		└─────────────────────┘

----------------------------------------------------------------------
----------------------------------------------------------------------
10. Data Model (Suggested)

a)Users Table
───────────────────────────
Field		│	Type		│
-----------------------------
id			│	string		│
-----------------------------
score		│	integer		│
-----------------------------
updated_at	│	timestamp	│
-----------------------------

ProcessedActions Table
__________________________
Field	     |	Type	  |
--------------------------
action_id	 | string     |
--------------------------
user_id		 | string     |
--------------------------
processed_at |	timestamp |
---------------------------

----------------------------------------------------------------------
----------------------------------------------------------------------
11. Error Handling
________________________________________
Condition				|	Status Code	|
----------------------------------------
Missing auth token		|	401			|
----------------------------------------
Invalid / expired token	|	401			|
----------------------------------------
Duplicate action		|	409			|
----------------------------------------
Rate limit exceeded		|	429			|
----------------------------------------
Internal error			|	500			|
----------------------------------------

----------------------------------------------------------------------
----------------------------------------------------------------------
12. Scalability Considerations

- Cache leaderboard in Redis

- Use pub/sub for real-time fan-out

- Atomic DB updates (transactions or row locks)

- Stateless API servers

- Shared WebSocket state via message broker

----------------------------------------------------------------------
----------------------------------------------------------------------
13. Observability

-Log every score update

-Maintain audit trail for actions

-Metrics:

1)Updates per second

2)Failed auth attempts

3)Active real-time connections

----------------------------------------------------------------------
----------------------------------------------------------------------
14. Additional Comments & Improvements
a)Security Improvements

- Add rate limiting per user

- Detect abnormal score velocity

- Introduce action signatures or server-issued tokens

b)Product Improvements

- Score seasons / resets

- Tie-breaking rules

- Leaderboard pagination for future expansion

c)Documentation Improvements

- Clearly define what constitutes a “valid action”

- Specify JWT claim schema

- Document real-time reconnect behavior

----------------------------------------------------------------------
----------------------------------------------------------------------
15. Summary

This API module:

-Securely updates user scores

-Prevents unauthorized manipulation

-Supports live leaderboard updates

-Scales for high traffic environments

-This document is ready for backend engineering implementation.