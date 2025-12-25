# Product Management Backend API

RESTful API for product management with Excel import capabilities and advanced filtering/search functionality.

---

## Development Timeline

**Duration:** ~3 days (part-time)

**Notes:**
This project was developed part-time over 3 days. AI assistance was utilized in certain areas:
- Winston logging infrastructure implementation
- Documentation and guides
- Code optimization and Repository Pattern implementation
- Architecture structuring

**Rationale for AI usage:**
- Limited familiarity with certain concepts
- Accelerated development process
- Ensuring best practices compliance
- Exploring optimal solutions

---

## Objectives & Priorities

### Priority 1 (Critical) ✅
- Excel import with validation
- Duplicate prevention mechanism
- Product listing with pagination
- Advanced filtering and search
- Category/subcategory population

### Priority 2 (Important) ✅
- Comprehensive validation
- Error handling middleware
- Structured logging
- Rate limiting
- Security measures (CORS, input validation)

### Priority 3 (Nice to have) ⚠️
- Unit/Integration testing suite
- API Documentation (Swagger/OpenAPI)
- Health check endpoint for monitoring
- Caching layer (Redis) for scalability
- Database indexing optimization
- Cursor-based pagination
- Excel export functionality
- Image upload for products
- Authentication & Authorization
- Elasticsearch integration for advanced search

---

## Technology Stack

- **Runtime:** Node.js v20+, Express.js
- **Database:** MongoDB, Mongoose ODM
- **Utilities:** Winston (logging), Multer (file upload), XLSX (Excel processing)
- **Middleware:** express-validator, express-rate-limit
- **Additional:** jalaali-js (Persian calendar support)

---

## Installation & Setup

### Method 1: Docker Compose (Recommended) ⭐

**Advantages:**
- Rapid deployment
- Integrated MongoDB and API services
- No separate MongoDB installation required
- Consistent development and production environments

```bash
# Clone repository and install dependencies
git clone <repository-url>
cd behteck-test
npm install

# Build and start services
docker-compose up -d --build
```

**Server available at:** `http://localhost:3000`

---

### Method 2: Local Development

```bash
# 1. Clone and install
git clone <repository-url>
cd behteck-test
npm install

# 2. Configure environment variables
# Create .env file:
PORT=3000
MONGODB_ADRESS=mongodb://localhost:27017/behteck_DB
LOG_LEVEL=info

# 3. Start MongoDB instance
mongod

# 4. Start application server
npm run dev  # Development mode
npm start    # Production mode
```

---

## API Endpoints

- **POST** `/api/import` - Bulk import products from Excel file
- **GET** `/api/products` - Retrieve products with filtering, search, and pagination

**Documentation:**
- `IMPORT_API_GUIDE.md` - Import API reference
- `API_USAGE_GUIDE.md` - Products API reference

---

## Architecture

**Layered Architecture Pattern:**
```
Routes → Controllers → Services → Repositories → Models → Database
```

**Additional Implementation Features:**
- **Repository Pattern** - Data access layer abstraction
- **Structured Logging** - Winston-based logging infrastructure
- **Error Handling** - Comprehensive error handling across all layers
- **Jalali Date Support** - Persian calendar integration
- **Data Normalization** - Category/subcategory name normalization for consistency
- **In-Memory Deduplication** - Pre-database duplicate removal for performance optimization

---

**Status:** ✅ Production Ready
