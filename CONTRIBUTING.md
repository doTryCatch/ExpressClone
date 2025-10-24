# 🤝 Contributing to NodeRoute

Thank you for your interest in contributing to NodeRoute! This project is designed to be a learning playground where developers of all skill levels can contribute, learn, and grow together.

## 🎯 How to Contribute

### **1. Fork and Clone**
```bash
# Fork the repository on GitHub
# Then clone your fork
git clone https://github.com/yourusername/noderoute.git
cd noderoute
```

### **2. Create a Feature Branch**
```bash
git checkout -b feature/your-feature-name
# Examples:
# git checkout -b feature/add-post-support
# git checkout -b feature/middleware-system
# git checkout -b feature/error-handling
```

### **3. Make Your Changes**
- Follow the existing code style
- Add comments for complex logic
- Test your changes thoroughly
- Update documentation if needed

### **4. Test Your Implementation**
```bash
# Start the server
node server.js

# Test your endpoints
curl http://localhost:4000/your-endpoint
```

### **5. Submit a Pull Request**
- Create a detailed PR description
- Explain what you learned
- Include test results
- Ask for feedback

## 🎓 Learning Opportunities

### **Beginner Level (Perfect for First-Time Contributors)**

#### **Add HTTP Methods**
Currently, we only support GET requests. Your task is to add POST, PUT, and DELETE methods.

**Files to modify:**
- `express.js` - Add new methods to Router class
- `router/blogRoute.js` - Add example endpoints
- `router/userRoute.js` - Add example endpoints

**Example implementation:**
```javascript
// In express.js, add these methods to the Router class
post(path, handler) {
    this.route.push({ method: "POST", handler, path });
}

put(path, handler) {
    this.route.push({ method: "PUT", handler, path });
}

delete(path, handler) {
    this.route.push({ method: "DELETE", handler, path });
}
```

**Test your implementation:**
```bash
# Add a POST endpoint in blogRoute.js
BlogRoute.post('/create', (req, res) => {
    res.send({ msg: 'Blog created successfully!' });
});

# Test it
curl -X POST http://localhost:4000/api/blog/create
```

#### **Add Request Body Parsing**
Currently, we can't access request body data. Add support for JSON body parsing.

**What to implement:**
- Parse JSON request bodies
- Add `req.body` property
- Handle different content types

**Example implementation:**
```javascript
// In express.js, add body parsing middleware
addBodyParser() {
    // Your implementation here
    // Hint: Use req.on('data') and req.on('end')
}
```

#### **Add Basic Error Handling**
Create a global error handler and improve error responses.

**What to implement:**
- Global error handler
- Better error messages
- HTTP status codes

### **Intermediate Level**

#### **Implement Middleware System**
Create a middleware system that allows functions to run before route handlers.

**What to implement:**
- Middleware registration
- `next()` function
- Middleware execution order

**Example usage:**
```javascript
// Logging middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Authentication middleware
app.use('/api', (req, res, next) => {
    // Check authentication
    next();
});
```

#### **Add Route Parameters**
Support for dynamic routes like `/users/:id`.

**What to implement:**
- Parameter extraction
- `req.params` object
- Route matching with parameters

**Example usage:**
```javascript
BlogRoute.get('/blog/:id', (req, res) => {
    const blogId = req.params.id;
    res.send({ blogId, message: "Blog fetched!" });
});
```

#### **Add Query String Support**
Parse URL query parameters.

**What to implement:**
- Query string parsing
- `req.query` object
- URL parameter handling

**Example usage:**
```javascript
BlogRoute.get('/blogs', (req, res) => {
    const { page, limit } = req.query;
    res.send({ page, limit, blogs: [] });
});
```

### **Advanced Level**

#### **Add Authentication Middleware**
Implement basic authentication for protected routes.

**What to implement:**
- JWT token validation
- Protected route middleware
- User session management

#### **Add Rate Limiting**
Implement rate limiting to prevent abuse.

**What to implement:**
- Request counting
- Time-based limits
- Rate limit headers

#### **Create Testing Framework**
Add a testing framework for the project.

**What to implement:**
- Test runner
- Assertion library
- Mock requests/responses

## 📝 Code Style Guidelines

### **JavaScript Style**
- Use meaningful variable names
- Add comments for complex logic
- Follow existing code patterns
- Use consistent indentation (2 spaces)

### **File Organization**
- Keep related code together
- Use descriptive file names
- Maintain clear separation of concerns

### **Documentation**
- Update README.md for new features
- Add inline comments for complex code
- Include usage examples

## 🧪 Testing Your Changes

### **Manual Testing**
```bash
# Start the server
node server.js

# Test GET requests
curl http://localhost:4000/get
curl http://localhost:4000/api/blog/getBlog

# Test POST requests (after implementing)
curl -X POST http://localhost:4000/api/blog/create \
     -H "Content-Type: application/json" \
     -d '{"title": "My Blog", "content": "Hello World"}'

# Test PUT requests (after implementing)
curl -X PUT http://localhost:4000/api/blog/1 \
     -H "Content-Type: application/json" \
     -d '{"title": "Updated Blog"}'

# Test DELETE requests (after implementing)
curl -X DELETE http://localhost:4000/api/blog/1
```

### **Testing Checklist**
- [ ] Server starts without errors
- [ ] All existing endpoints work
- [ ] New endpoints work as expected
- [ ] Error handling works properly
- [ ] Code follows existing patterns

## 📋 Pull Request Template

When creating a pull request, please include:

### **Title**
```
feat: Add POST request support
fix: Fix route matching issue
docs: Update README with new endpoints
```

### **Description**
```markdown
## What does this PR do?
- Adds POST, PUT, DELETE methods to Router class
- Implements example endpoints in blogRoute.js
- Updates documentation

## What did you learn?
- How HTTP methods work in Node.js
- Request/response lifecycle
- Route matching algorithms

## How to test?
1. Start server: `node server.js`
2. Test endpoints with curl commands
3. Verify JSON responses

## Screenshots/Examples
[Include any relevant screenshots or code examples]
```

## 🏆 Recognition

### **Contributor Levels**
- **🌟 First Contribution**: Welcome to the community!
- **🚀 Regular Contributor**: 3+ merged PRs
- **💎 Core Contributor**: 10+ merged PRs
- **👑 Maintainer**: Consistent contributions and leadership

### **Special Recognition**
- **📚 Documentation Hero**: Outstanding documentation contributions
- **🐛 Bug Hunter**: Finding and fixing critical bugs
- **🎓 Teaching Champion**: Helping others learn and grow
- **⚡ Performance Guru**: Optimizing code and performance

## 🤔 Getting Help

### **Questions?**
- Create a GitHub issue with the "question" label
- Join our Discord server for real-time help
- Check existing issues and discussions

### **Need Guidance?**
- Look for issues labeled "good first issue"
- Ask for help in GitHub discussions
- Request a mentor for complex features

## 📚 Learning Resources

### **For Beginners**
- [Node.js HTTP Module](https://nodejs.org/api/http.html)
- [JavaScript Classes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes)
- [HTTP Methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods)

### **For Intermediate Developers**
- [Express.js Source Code](https://github.com/expressjs/express)
- [Middleware Patterns](https://expressjs.com/en/guide/using-middleware.html)
- [Request/Response Lifecycle](https://expressjs.com/en/4x/api.html#req)

### **For Advanced Developers**
- [Node.js Performance](https://nodejs.org/en/docs/guides/simple-profiling/)
- [Security Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)
- [Testing Node.js Apps](https://nodejs.org/en/docs/guides/testing/)

## 🎯 Contribution Ideas

### **Immediate Opportunities**
- [ ] Add POST/PUT/DELETE methods
- [ ] Implement request body parsing
- [ ] Create middleware system
- [ ] Add route parameters
- [ ] Implement error handling

### **Future Enhancements**
- [ ] Authentication system
- [ ] Rate limiting
- [ ] Static file serving
- [ ] WebSocket support
- [ ] Testing framework
- [ ] Performance monitoring

## 📞 Contact

- **GitHub Issues**: [Create an issue](https://github.com/yourusername/noderoute/issues)
- **Discord**: [Join our server](https://discord.gg/your-invite)
- **Email**: your.email@example.com

---

**Thank you for contributing to NodeRoute! Every contribution helps others learn and grow. 🚀**
