# Backend API Documentation: Resource Management System

## Overview

The Resource Management System is an AI-powered multi-department resource allocation platform that uses **autonomous chatbot negotiation** to distribute resources fairly and efficiently. Each department is represented by a chatbot that negotiates with other departments to secure resources based on needs, priorities, and strategic objectives.

## Core Concept: Chatbot Negotiation System

### How It Works

1. **Department Chatbots**: Each department has an AI chatbot that represents its interests
2. **Autonomous Negotiation**: Chatbots negotiate with each other to reach consensus on resource allocation
3. **Multi-Round Process**: Negotiations happen in rounds with proposals, counter-proposals, and evaluations
4. **Fair Allocation**: The system aims for consensus-based fair distribution of limited resources

---

## Key Features for Frontend Integration

### 1. Multi-Department Negotiation Engine

**Feature**: Automated negotiation sessions where department chatbots negotiate resource allocation

**API Endpoints**:
- `POST /api/v1/negotiations` - Start a new negotiation session
- `GET /api/v1/negotiations` - List all negotiation sessions
- `GET /api/v1/negotiations/{session_id}` - Get specific negotiation details
- `GET /api/v1/negotiations/{session_id}/messages` - View negotiation conversation history
- `POST /api/v1/negotiations/{session_id}/cancel` - Cancel a negotiation

**Frontend Use Cases**:
- Display active negotiations in a dashboard
- Show real-time negotiation progress
- Visualize negotiation rounds and status
- Display chat-like conversation between departments

**Negotiation Statuses**:
- `initializing` - Setting up the negotiation
- `active` - Negotiation in progress
- `consensus` - Agreement reached
- `deadlock` - No agreement possible
- `completed` - Finalized and resources allocated
- `cancelled` - Manually cancelled

---

### 2. Department Chatbot Management

**Feature**: Create and manage department chatbots with unique profiles and priorities

**API Endpoints**:
- `POST /api/v1/departments` - Create a new department with chatbot
- `GET /api/v1/departments` - List all departments
- `GET /api/v1/departments/{department_id}` - Get department details

**Department Profile Includes**:
- Resource priorities (which resources matter most)
- Current projects requiring resources
- Historical usage data
- Strategic objectives
- Negotiation style (collaborative, competitive, etc.)
- Minimum acceptable allocations
- Dependencies on other departments

**Frontend Use Cases**:
- Department management dashboard
- Configure chatbot behavior and priorities
- View department profiles and negotiation history
- Set strategic objectives that guide negotiations

---

### 3. Intelligent Resource Request Generation

**Feature**: Chatbots automatically assess needs and generate justified resource requests

**How It Works**:
1. Chatbot analyzes current projects
2. Reviews historical usage patterns
3. Calculates resource gaps
4. Prioritizes needs based on department profile
5. Generates justified request with reasoning

**Data Included in Requests**:
- Resource type (budget, personnel, equipment, time)
- Quantity requested
- Priority level (1-10)
- Minimum acceptable amount
- Detailed justification
- Business impact assessment

**Frontend Use Cases**:
- Display chatbot reasoning for transparency
- Show how needs were calculated
- Allow manual override or adjustment
- Visualize priority scoring

---

### 4. Proposal Evaluation System

**Feature**: Chatbots autonomously evaluate proposals and respond with accept/reject/counter-proposal

**Evaluation Criteria**:
- **Impact Assessment**: Does it meet minimum needs?
- **Fairness Score**: Is the distribution equitable?
- **Strategic Alignment**: Does it support objectives?
- **Trade-off Analysis**: What are we giving up?

**Possible Responses**:
- `ACCEPTANCE` - Proposal meets requirements
- `REJECTION` - Proposal insufficient, provide reasoning
- `COUNTER_PROPOSAL` - Modified allocation suggested

**Frontend Use Cases**:
- Show proposal evaluation results
- Display reasoning for decisions
- Visualize fairness metrics
- Show comparison between proposals

---

### 5. Resource Pool Management

**Feature**: Central resource pools that departments negotiate over

**API Endpoints**:
- `POST /api/v1/resource-pools` - Create a resource pool
- `GET /api/v1/resource-pools` - List all pools

**Resource Pool Properties**:
- Total available resources
- Currently allocated amounts
- Available remaining
- Constraints and rules
- Resource type (budget, personnel, equipment, time)

**Frontend Use Cases**:
- Resource availability dashboard
- Allocation visualization (pie charts, bar graphs)
- Track pool utilization over time
- Alert when resources are low

---

### 6. Negotiation Orchestration

**Feature**: Manages the entire negotiation lifecycle from start to finish

**Negotiation Phases**:
1. **Initialization** - Register participants, set rules
2. **Request Submission** - Departments submit initial needs
3. **Proposal Generation** - System generates initial allocation proposal
4. **Evaluation** - Chatbots evaluate and respond
5. **Counter-Proposals** - Negotiation rounds with modified proposals
6. **Consensus** - Agreement reached, resources allocated
7. **Finalization** - Resources officially distributed

**Negotiation Rules** (configurable):
- `max_rounds` - Maximum negotiation rounds (default: 10)
- `time_per_turn` - Time limit per response (seconds)
- `consensus_type` - "unanimous" or "majority" (2/3)

**Frontend Use Cases**:
- Visual negotiation flow diagram
- Progress bar showing rounds
- Real-time phase updates
- Countdown timers for turns

---

### 7. Strategic Reasoning Engine

**Feature**: Chatbots use advanced reasoning to make strategic decisions

**Capabilities**:
- **Model Other Departments**: Understand other departments' priorities
- **Predict Responses**: Anticipate how others will react
- **Identify Win-Win**: Find mutually beneficial solutions
- **Concession Strategy**: Know when to compromise
- **Next Move Planning**: Determine optimal action

**Frontend Use Cases**:
- "Thinking" indicator while chatbot reasons
- Display strategic insights
- Show predicted outcomes
- Explain decision-making process

---

### 8. Message Broker System

**Feature**: Real-time message passing between chatbots during negotiations

**Message Types**:
- `ResourceRequest` - Initial resource needs
- `Proposal` - Allocation suggestion
- `CounterProposal` - Modified allocation
- `Argument` - Supporting reasoning
- `Acceptance` - Agreement to proposal
- `Rejection` - Decline with reasons
- `Question` - Request clarification
- `Concession` - Willingness to compromise

**Frontend Use Cases**:
- Chat-style negotiation viewer
- Real-time message feed
- Filter by message type
- Search negotiation history

---

### 9. Consensus Validation

**Feature**: Validates when agreement is reached and finalizes allocation

**Validation Types**:
- **Unanimous**: All departments must accept
- **Majority**: 2/3 or more must accept

**What Happens on Consensus**:
1. Session status → `consensus`
2. Final allocations calculated
3. Resource pool updated
4. All departments notified
5. Audit trail created

**Frontend Use Cases**:
- Success notification
- Final allocation summary
- Comparison: requested vs. allocated
- Export finalized agreements

---

### 10. API Authentication System

**Feature**: Secure API access with role-based permissions

**API Endpoints**:
- `POST /api/v1/auth/register` - Register for API key
- `POST /api/v1/auth/validate` - Validate API key

**Roles**:
- `user` - View negotiations, create departments
- `admin` - All user permissions + create resource pools, intervene in negotiations

**Headers Required**:
```
X-API-Key: your-api-key-here
```

**Frontend Use Cases**:
- API key management interface
- Role-based UI permissions
- Secure resource operations

---

### 11. Human Intervention Capabilities

**Feature**: Admins can intervene in stuck negotiations

**API Endpoint**:
- `POST /api/v1/negotiations/{session_id}/intervene`

**Intervention Actions**:
- `force_consensus` - Manually declare consensus
- `propose` - Admin submits a binding proposal

**Frontend Use Cases**:
- Admin override panel
- Deadlock resolution tools
- Manual allocation editor

---

### 12. Frontend Resource Management APIs

**Feature**: Separate CRUD APIs for managing employees, equipment, inventory, rooms, and bookings

**API Endpoints** (all under `/api`):

**Dashboard**:
- `GET /api/dashboard/stats` - Get statistics

**Employees**:
- `GET /api/employees` - List all employees
- `POST /api/employees` - Create employee
- `PUT /api/employees/{id}` - Update employee
- `DELETE /api/employees/{id}` - Delete employee

**Equipment**:
- `GET /api/equipment` - List all equipment
- `POST /api/equipment` - Create equipment
- `PUT /api/equipment/{id}` - Update equipment
- `DELETE /api/equipment/{id}` - Delete equipment

**Inventory**:
- `GET /api/inventory` - List inventory items
- `POST /api/inventory` - Create inventory item
- `PUT /api/inventory/{id}` - Update inventory item
- `DELETE /api/inventory/{id}` - Delete inventory item

**Rooms**:
- `GET /api/rooms` - List all rooms
- `POST /api/rooms` - Create room
- `PUT /api/rooms/{id}` - Update room
- `DELETE /api/rooms/{id}` - Delete room

**Bookings**:
- `GET /api/bookings` - List all bookings
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/{id}` - Update booking
- `DELETE /api/bookings/{id}` - Delete booking

**Frontend Use Cases**:
- Employee directory with status tracking
- Equipment assignment and tracking
- Inventory management with reorder alerts
- Room booking calendar
- Resource utilization reports

---

## Technical Architecture

### Backend Stack
- **FastAPI** - High-performance Python web framework
- **Pydantic** - Data validation and settings management
- **Uvicorn** - ASGI server
- **Python 3.13** - Latest Python runtime

### Entry Points

**Main API Server**:
- File: `backend/app/main.py`
- URL: `http://localhost:8000`
- Docs: `http://localhost:8000/docs` (Swagger UI)

**Startup Script**:
- File: `start_resource_management.sh`
- Starts both backend and frontend
- Handles port cleanup and process management

---

## Data Models

### Department
```python
{
    "department_id": "uuid",
    "name": "Engineering",
    "status": "active",
    "profile": {
        "resource_priorities": {"budget": 0.8, "personnel": 0.9},
        "current_projects": [...],
        "strategic_objectives": ["Launch new product"],
        "negotiation_style": "collaborative"
    },
    "chatbot_state": "IDLE"
}
```

### Negotiation Session
```python
{
    "session_id": "uuid",
    "participants": ["dept-1", "dept-2"],
    "resource_pool_id": "pool-1",
    "status": "active",
    "current_phase": "evaluation",
    "round": 2,
    "messages": [...],
    "proposals": [...],
    "rules": {"max_rounds": 10, "consensus_type": "unanimous"}
}
```

### Proposal
```python
{
    "proposal_id": "uuid",
    "session_id": "session-1",
    "proposer": "system",
    "allocations": {
        "dept-1": {"budget": 50000},
        "dept-2": {"budget": 30000}
    },
    "reasoning": "Proportional distribution based on requests",
    "responses": {
        "dept-1": "accept",
        "dept-2": "counter"
    }
}
```

---

## Frontend Integration Guide

### 1. Real-Time Negotiation Viewer

**Components to Build**:
- Negotiation list with status badges
- Live negotiation viewer (chat-style)
- Proposal comparison table
- Allocation visualization (charts)

**API Polling**:
```javascript
// Poll negotiation status every 2 seconds
const { data } = useQuery({
  queryKey: ['negotiation', sessionId],
  queryFn: () => fetch(`/api/v1/negotiations/${sessionId}`),
  refetchInterval: 2000
});
```

### 2. Department Dashboard

**Components to Build**:
- Department profile editor
- Priority sliders for resources
- Project list with resource requirements
- Negotiation history timeline

### 3. Resource Pool Visualization

**Components to Build**:
- Donut chart showing allocation
- Available vs. allocated bars
- Historical usage trends
- Forecast predictions

### 4. Admin Intervention Panel

**Components to Build**:
- Active negotiations list
- Intervention buttons (force consensus, propose)
- Manual allocation editor
- Override confirmation dialogs

---

## Example Negotiation Flow

```
1. Admin creates resource pool: $100,000 budget
2. Three departments register with chatbots:
   - Engineering (priority: high)
   - Marketing (priority: medium)
   - Operations (priority: medium)

3. Admin starts negotiation session

4. Round 1:
   - Engineering requests $60,000
   - Marketing requests $40,000
   - Operations requests $30,000
   Total: $130,000 (exceeds available)

5. System generates initial proposal:
   - Engineering: $46,000 (60/130 * 100k)
   - Marketing: $31,000 (40/130 * 100k)
   - Operations: $23,000 (30/130 * 100k)

6. Chatbot responses:
   - Engineering: COUNTER (needs $50k minimum)
   - Marketing: ACCEPT
   - Operations: COUNTER (needs $25k minimum)

7. Round 2:
   - Engineering counter: $50,000
   - Marketing: $30,000 (reduce by $1k)
   - Operations: $25,000 (increase by $2k)
   - Total: $105,000 (still over)

8. Round 3:
   - Engineering: $49,000 (small concession)
   - Marketing: $28,000
   - Operations: $23,000
   - Total: $100,000 ✓

9. All chatbots evaluate and ACCEPT

10. Consensus reached! Resources allocated.
```

---

## Error Handling

**Common Errors**:
- `404` - Department/Session/Resource not found
- `403` - Insufficient permissions (admin required)
- `400` - Invalid request data
- `409` - Negotiation already in progress

**Frontend Handling**:
- Display user-friendly error messages
- Show retry options
- Log errors for debugging
- Provide help links

---

## Testing Entry Points

### Backend Health Check
```bash
curl http://localhost:8000/health
# Expected: {"status": "ok"}
```

### API Documentation
```
http://localhost:8000/docs
```

### Create Test Department
```bash
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"organization": "TestOrg", "email": "test@test.com", "role": "admin"}'

# Use returned API key for subsequent requests
```

---

## Performance Considerations

### For Frontend Developers

1. **Polling vs WebSockets**: Current implementation uses REST. Consider WebSocket for real-time updates
2. **Pagination**: Use `limit` and `offset` parameters for large lists
3. **Caching**: Negotiation history can be cached, active negotiations should not be
4. **Optimistic Updates**: Show immediate feedback, confirm with backend

### API Rate Limits

Currently no rate limits, but consider:
- Max 100 requests per minute per API key
- Negotiation updates: poll every 2-5 seconds
- Dashboard stats: refresh every 30 seconds

---

## Future Enhancements

### Planned Features
1. **WebSocket Support** - Real-time bidirectional communication
2. **Machine Learning** - Learn from past negotiations to improve proposals
3. **Multi-Resource Negotiations** - Negotiate multiple resource types simultaneously
4. **Coalition Formation** - Departments can form alliances
5. **Notification System** - Email/SMS alerts for consensus reached
6. **Audit Logs** - Complete history of all negotiations and decisions
7. **Analytics Dashboard** - Insights on negotiation patterns and fairness

---

## Quick Reference

### Base URLs
- Backend API: `http://localhost:8000`
- Frontend: `http://localhost:5173`
- API Docs: `http://localhost:8000/docs`

### Key Files
- Main API: `backend/app/main.py`
- Negotiation Logic: `backend/app/negotiation_orchestrator.py`
- Chatbot Logic: `backend/app/department_chatbot.py`
- Models: `backend/app/models.py`
- Frontend Routes: `backend/app/frontend_routes.py`
- API Routes: `backend/app/api_routes.py`

### Startup
```bash
./start_resource_management.sh
```

### Stop
```bash
# Kill processes by PID shown on startup
kill <backend_pid> <frontend_pid>
```

---

## Support

For issues or questions:
- Check API documentation: `/docs`
- Review backend logs: `tail -f backend.log`
- Inspect negotiation messages for debugging
- Test with Swagger UI interactive docs

