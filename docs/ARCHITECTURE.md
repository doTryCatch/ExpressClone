# 🏗️ NodeRoute Architecture Documentation

## Overview

NodeRoute is a minimal, educational implementation of Express.js built with pure Node.js and the `http` module. This document explains the architecture, design decisions, and how each component works together.

## 🎯 Design Principles

- **Simplicity**: Easy to understand and modify
- **Educational**: Learn framework internals
- **Modular**: Clear separation of concerns
- **Extensible**: Easy to add new features

## 🏗️ Core Architecture

### 1. Foundation Layer
```
┌─────────────────────────────────────┐
│        Node.js HTTP Module          │
│  ┌─────────────────────────────────┐ │
│  │     http.createServer()         │ │
│  │     ServerResponse              │ │
│  │     IncomingMessage             │ │
│  └─────────────────────────────────┘ │
└─────────────────────────────────────┘
```

**Purpose**: Provides the low-level HTTP server functionality.

**Key Components**:
- `http.createServer()` - Creates the HTTP server
- `ServerResponse` - Handles outgoing responses
- `IncomingMessage` - Handles incoming requests

### 2. Framework Layer
```
┌─────────────────────────────────────┐
│      Custom Express Framework       │
│  ┌─────────────┬─────────────────┐  │
│  │ Server Class│   Router Class   │  │
│  │ Status Class│                 │  │
│  └─────────────┴─────────────────┘  │
└─────────────────────────────────────┘
```

#### **Server Class**
```javascript
class Server extends router {
    constructor() {
        super();
        // Extend ServerResponse prototype
        http.ServerResponse.prototype.send = function (obj) {
            this.setHeader("Content-Type", "application/json");
            this.end(JSON.stringify(obj));
        };
        http.ServerResponse.prototype.status = function (code, res = this) {
            return new status(code, res);
        };
        this.server = http.createServer(this.handleRequest.bind(this));
    }
}
```

**Responsibilities**:
- Extends Node.js `ServerResponse` with custom methods
- Creates HTTP server instance
- Handles incoming requests
- Manages server lifecycle

#### **Router Class**
```javascript
class router {
    constructor() {
        this.route = [];
    }
    get(path, handler) {
        this.route.push({ method: "GET", handler, path });
    }
    use(path, handler) {
        if (handler) {
            this.route = [...this.route, ...handler.route.map(route => ({
                ...route,
                path: path + route.path
            }))]
        }
        return this;
    }
}
```

**Responsibilities**:
- Store route definitions
- Handle route registration
- Support middleware mounting
- Provide route matching

#### **Status Class**
```javascript
class status {
    constructor(status_code, res) {
        this.status_code = status_code;
        this.res = res;
    }
    send(obj) {
        console.log("status code ", this.status_code)
        this.res.setHeader("Content-Type", "application/json");
        this.res.writeHead(this.status_code).end(JSON.stringify(obj));
    }
}
```

**Responsibilities**:
- Handle HTTP status codes
- Format JSON responses
- Provide fluent API for responses

### 3. Application Layer
```
┌─────────────────────────────────────┐
│         Application Layer            │
│           (server.js)                │
│  ┌─────────────────────────────────┐ │
│  │     App Initialization          │ │
│  │     Route Mounting              │ │
│  │     Server Startup              │ │
│  └─────────────────────────────────┘ │
└─────────────────────────────────────┘
```

**Responsibilities**:
- Initialize the application
- Mount routes and middleware
- Start the server
- Handle application-level configuration

### 4. Routing Layer
```
┌─────────────────────────────────────┐
│           Routing Layer              │
│  ┌─────────────┬─────────────────┐  │
│  │ Main Router   │   Sub Routers   │  │
│  │ /api          │   /blog, /user  │  │
│  └─────────────┴─────────────────┘  │
└─────────────────────────────────────┘
```

**Responsibilities**:
- Organize routes by feature
- Handle route mounting
- Provide modular route structure
- Support nested routing

## 🔄 Request Lifecycle

### 1. Request Arrival
```
HTTP Request → Node.js HTTP Module → Custom Express Framework
```

### 2. Route Matching
```javascript
handleRequest(req, res) {
    const [currentRoute] = this.route.filter(route => 
        route.method == req.method && route.path == req.url
    );
    if (currentRoute) {
        currentRoute.handler(req, res);
    } else {
        res.writeHead(400).end("Bad Route!")
    }
}
```

**Process**:
1. Extract HTTP method and URL from request
2. Filter routes array for matching method and path
3. Execute handler function if match found
4. Return 400 error if no match

### 3. Response Generation
```
Handler Function → Status Class → JSON Response → HTTP Response
```

**Process**:
1. Handler function processes request
2. Status class formats response
3. JSON stringification
4. HTTP response sent to client

## 🧩 Component Interactions

### Server ↔ Router
- Server extends Router class
- Server handles HTTP requests
- Router manages route definitions
- Server uses Router's route array for matching

### Router ↔ Routes
- Router stores route definitions
- Routes register with Router
- Router provides route matching
- Routes handle specific endpoints

### Status ↔ Response
- Status class wraps ServerResponse
- Provides fluent API for responses
- Handles JSON formatting
- Manages HTTP status codes

## 🚀 Extension Points

### 1. HTTP Methods
**Current**: GET only
**Extension**: Add POST, PUT, DELETE methods

```javascript
// Add to Router class
post(path, handler) {
    this.route.push({ method: "POST", handler, path });
}
```

### 2. Middleware System
**Current**: Basic middleware support
**Extension**: Full middleware stack

```javascript
// Add to Server class
use(middleware) {
    this.middlewares.push(middleware);
}
```

### 3. Request Body Parsing
**Current**: No body parsing
**Extension**: JSON body parsing

```javascript
// Add to Server class
parseBody(req, res, next) {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
        req.body = JSON.parse(body);
        next();
    });
}
```

### 4. Route Parameters
**Current**: Static routes only
**Extension**: Dynamic route parameters

```javascript
// Add to Router class
matchRoute(route, url) {
    // Implement parameter extraction
    const params = {};
    // ... parameter matching logic
    return { match: true, params };
}
```

## 🔧 Configuration

### Server Configuration
```javascript
const PORT = 4000;
app.listen(PORT, () => {
    console.log("Server is started and listening at ", PORT);
});
```

### Route Configuration
```javascript
// Main router
app.use('/api', router);

// Sub routers
router.use('/blog', BlogRoute);
router.use('/user', UserRoute);
```

## 📊 Performance Considerations

### Current Limitations
- No connection pooling
- No request queuing
- No response caching
- No compression

### Optimization Opportunities
- Implement connection pooling
- Add request queuing
- Implement response caching
- Add compression middleware

## 🛡️ Security Considerations

### Current Security
- Basic error handling
- No input validation
- No authentication
- No rate limiting

### Security Enhancements
- Input validation
- Authentication middleware
- Rate limiting
- CORS support
- HTTPS support

## 🧪 Testing Strategy

### Unit Testing
- Test individual components
- Mock dependencies
- Test edge cases

### Integration Testing
- Test request/response cycle
- Test route matching
- Test error handling

### Performance Testing
- Load testing
- Memory usage
- Response times

## 📈 Monitoring and Debugging

### Current Logging
- Basic console logging
- Request method logging
- Status code logging

### Enhanced Monitoring
- Request/response logging
- Performance metrics
- Error tracking
- Health checks

## 🔮 Future Enhancements

### Short Term
- Add missing HTTP methods
- Implement middleware system
- Add request body parsing
- Create error handling

### Medium Term
- Add route parameters
- Implement authentication
- Add static file serving
- Create testing framework

### Long Term
- Add WebSocket support
- Implement clustering
- Add performance monitoring
- Create plugin system

## 📚 Learning Resources

### Framework Internals
- [Express.js Source Code](https://github.com/expressjs/express)
- [Node.js HTTP Module](https://nodejs.org/api/http.html)
- [HTTP Protocol](https://developer.mozilla.org/en-US/docs/Web/HTTP)

### Design Patterns
- [Middleware Pattern](https://expressjs.com/en/guide/using-middleware.html)
- [Router Pattern](https://expressjs.com/en/4x/api.html#router)
- [Request/Response Lifecycle](https://expressjs.com/en/4x/api.html#req)

### Best Practices
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [Security Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)
- [Performance Best Practices](https://expressjs.com/en/advanced/best-practice-performance.html)

---

This architecture documentation provides a comprehensive understanding of how NodeRoute works internally. Use it as a reference when contributing to the project or learning about framework internals.
