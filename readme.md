# auto-cors-lite

[![npm version](https://badge.fury.io/js/auto-cors-lite.svg)](https://badge.fury.io/js/auto-cors-lite)
[![npm downloads](https://img.shields.io/npm/dm/auto-cors-lite.svg)](https://www.npmjs.com/package/auto-cors-lite)
[![Build Status](https://github.com/Akhand0ps/auto-cors-lite/workflows/CI/badge.svg)](https://github.com/Akhand0ps/auto-cors-lite/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A lightweight, zero-dependency Express middleware that automatically handles CORS (Cross-Origin Resource Sharing) and preflight requests with minimal configuration.

## Features

- Zero dependencies
- Automatic preflight request handling
- Configurable origin restrictions
- Credential support control
- Lightweight and fast
- Simple API

## Installation

```bash
npm install auto-cors-lite
```

## Quick Start

```javascript
const express = require("express");
const autoCorsLite = require("auto-cors-lite");

const app = express();

// Enable CORS for all origins (default behavior)
app.use(autoCorsLite());

app.get("/api/data", (req, res) => {
  res.json({ message: "CORS enabled!" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

## Configuration Examples

### Allow Specific Origins

Restrict CORS to specific domains for enhanced security:

```javascript
app.use(autoCorsLite({
  allowOrigins: ["https://myapp.com", "http://localhost:3000"]
}));
```

### Disable Credentials

For APIs that don't require authentication cookies:

```javascript
app.use(autoCorsLite({
  allowCredentials: false
}));
```

### Production Configuration

Recommended setup for production environments:

```javascript
app.use(autoCorsLite({
  allowOrigins: [
    "https://yourdomain.com",
    "https://www.yourdomain.com"
  ],
  allowCredentials: true
}));
```

## API Reference

### Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `allowOrigins` | `string[]` | `["*"]` | Array of allowed origins. Use `["*"]` to allow all origins. |
| `allowCredentials` | `boolean` | `true` | Whether to include credentials (cookies, authorization headers) in CORS requests. |

### Default Headers

The middleware automatically sets the following CORS headers:

- `Access-Control-Allow-Origin`
- `Access-Control-Allow-Methods: GET,POST,PUT,DELETE,OPTIONS`
- `Access-Control-Allow-Headers: Content-Type,Authorization`
- `Access-Control-Allow-Credentials` (when enabled)

## Testing

You can test CORS functionality using curl:

```bash
# Test preflight request
curl -i -X OPTIONS http://localhost:3000 \
  -H "Origin: http://example.com" \
  -H "Access-Control-Request-Method: POST"
```

Expected response:
```
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: http://example.com
Access-Control-Allow-Methods: GET,POST,PUT,DELETE,OPTIONS
Access-Control-Allow-Headers: Content-Type,Authorization
Access-Control-Allow-Credentials: true
```

## Browser Testing

Create a simple HTML file to test CORS from a browser:

```html
<!DOCTYPE html>
<html>
<body>
  <script>
    fetch('http://localhost:3000/api/data')
      .then(response => response.json())
      .then(data => console.log(data))
      .catch(error => console.error('CORS Error:', error));
  </script>
</body>
</html>
```

## Support

If this project helped you, consider buying me a coffee!

[![Buy Me A Coffee](https://www.buymeacoffee.com/assets/img/custom_images/orange_img.png)](https://www.buymeacoffee.com/akhand0ps)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Repository

[GitHub Repository](https://github.com/Akhand0ps/auto-cors-lite)

