# Import API Documentation

## Endpoint

```
POST /api/import
```

**Base URL:** `http://localhost:3000/api/import`

**Content-Type:** `multipart/form-data`

---

## Specifications

| Feature | Value | Reason |
|---------|-------|--------|
| **Method** | POST | Used for file upload operations |
| **Content-Type** | multipart/form-data | Required for binary file uploads via HTTP |
| **File Field Name** | `file` | Standard convention for file upload endpoints |
| **Max File Size** | 10 MB | Prevents server overload; balances usability and performance |
| **Allowed Formats** | .xlsx, .xls | Excel formats only to ensure data structure consistency |
| **Rate Limit** | 10 req/min | Prevents abuse and protects server resources |

---

## Request

### Field
- **Name:** `file`
- **Type:** File
- **Required:** Yes

### Example (cURL)
```bash
curl -X POST http://localhost:3000/api/import \
  -F "file=@/path/to/products.xlsx"
```

---

## Response

### Success Response (200)
```json
{
  "status": 200,
  "success": true,
  "message": "Excel file imported successfully",
  "data": {
    "categoryResults": {
      "upsertResponse": {
        "result": {
          "matchedCount": 5,
          "upsertedCount": 2,
          "modifiedCount": 0
        }
      }
    },
    "subcategoryResults": {
      "upsertResponse": {
        "result": {
          "matchedCount": 10,
          "upsertedCount": 3,
          "modifiedCount": 2
        }
      }
    },
    "productResults": {
      "upsertResponse": {
        "result": {
          "matchedCount": 50,
          "upsertedCount": 20,
          "modifiedCount": 5
        }
      }
    }
  }
}
```

**Response Fields:**
- `matchedCount`: Existing records found in database
- `upsertedCount`: New records inserted
- `modifiedCount`: Existing records updated

---

## Error Responses

### 400 - Bad Request
```json
{
  "success": false,
  "error": "Only Excel files (.xlsx, .xls) are allowed"
}
```

### 413 - Payload Too Large
```json
{
  "success": false,
  "error": "File too large. Maximum size is 10MB"
}
```

### 429 - Too Many Requests
```json
{
  "success": false,
  "error": "Too many requests. Please try again later."
}
```

### 500 - Internal Server Error
```json
{
  "status": 500,
  "success": false,
  "error": "Internal server error"
}
```

---

## Internal Process Flow

### Step 1: File Validation
**File:** `utils/multer-xlsx-setup.js`
- Validates file existence
- Checks file type (only .xlsx, .xls)
- Validates file size (max 10MB)
- Stores file in memory for processing

**Why:** Prevents invalid files from entering the system, saves processing resources

---

### Step 2: Read Excel File
**File:** `services/readFromExcel.service.js`
- Reads Excel file structure
- Validates Excel format
- Extracts all rows
- Validates header row

**Why:** Ensures data can be parsed correctly before processing

---

### Step 3: Map Excel Rows to Products
**File:** `utils/excelMapper.js`
- Converts each row to a product object
- Maps Persian headers to internal field names
- Converts Jalali dates to Gregorian dates
- Calculates warranty end date from start date + duration
- Normalizes string values (trims whitespace)
- Filters invalid rows

**Date Processing:**
- Reads `شروع گارانتی` (warranty start date) in Jalali format (YYYY/MM/DD)
- Reads `مدت گارانتی (ماه)` (warranty duration in months)
- Converts Jalali date to Gregorian Date object
- Calculates `warrantyEndDate` by adding months to start date

**Why:** Transforms Excel format to application data model, handles Persian date format conversion

---

### Step 4: Validate Products
**File:** `validators/product.validator.js`
- Validates required fields (productCode, name, category, price, etc.)
- Validates data types and formats
- Checks date ranges (warrantyEndDate > warrantyStartDate)
- Separates valid/invalid products

**Why:** Ensures data integrity before database insertion

---

### Step 5: Save Categories
**File:** `services/saveCategories.service.js`
- Extracts unique category names from products
- **Normalizes category names** (lowercase, trim, remove extra spaces)
- Upserts categories (insert if new, skip if exists)
- Uses unique name constraint (normalized name)

**Name Normalization:**
- Converts to lowercase
- Trims whitespace
- Removes extra spaces (normalizes multiple spaces to single space)
- **Purpose:** Ensures "برق" and "برق " and "  برق  " are treated as the same category

**Why:** Prevents duplicate categories due to whitespace/formatting differences, maintains referential integrity

---

### Step 6: Save Subcategories
**File:** `services/saveSubcategories.service.js`
- Extracts subcategories with their parent category references
- **Normalizes subcategory names** (same normalization as categories)
- Upserts subcategories (unique by normalized name + category ID)
- Links subcategories to their parent categories

**Why:** Maintains hierarchical category structure, prevents duplicates through normalization

---

### Step 7: Save Products
**File:** `services/saveProducts.service.js`
- Removes duplicates by productCode (in-memory)
- Maps category/subcategory names to IDs
- Upserts products (update if exists, insert if new)
- Uses bulk operations for performance

**Why:**
- Prevents duplicate products (productCode unique constraint)
- Updates existing products instead of creating duplicates
- Bulk operations improve performance

---

### Step 8: Return Results
**File:** `controllers/importExcelData.controller.js`
- Aggregates all operation results
- Returns comprehensive response
- Logs completion status

**Why:** Provides feedback on import operation success

---

## Architecture Decisions

### 1. Memory Storage (multer.memoryStorage)
**Reason:** Faster processing for files < 10MB, eliminates temporary file cleanup

### 2. Upsert Strategy
**Reason:** Handles both new and existing data gracefully, prevents duplicates

### 3. Bulk Operations (bulkWrite)
**Reason:** Significantly faster than individual inserts/updates

### 4. In-Memory Deduplication
**Reason:** Reduces database operations, improves performance

### 5. Separate Category/Subcategory Saving
**Reason:** Ensures proper referential integrity before product insertion

### 6. Comprehensive Logging
**Reason:** Enables debugging, auditing, and monitoring of import operations

---

## Excel File Structure

**Important:** This system is designed to work with a **fixed Excel structure**. The source data always arrives in this format with these specific headers. The system validates that all required headers are present before processing.

### Required Headers (Persian/Farsi)

The Excel file **must** contain these exact column headers in the first row:

| Header (Persian) | Mapped To | Type | Required | Description |
|------------------|-----------|------|----------|-------------|
| شناسه کالا | productCode | String | Yes | Unique product identifier |
| نام | name | String | Yes | Product name |
| وضعیت | status | Boolean | Yes | Product status (فعال = true, other = false) |
| دسته اصلی | category | String | Yes | Category name |
| زیردسته | subcategory | String | Yes | Subcategory name |
| قیمت or قیمت  | price | Number | Yes | Product price |
| شروع گارانتی | warrantyStartDate | String | Yes | Warranty start date (Jalali format) |
| مدت گارانتی (ماه) | warrantyMonths | Number | Yes | Warranty duration in months |
| آمپر | amp | Number | Yes | Amperage value |

**Note:** The system handles both "قیمت" and "قیمت " (with trailing space) headers.

### Data Validation Process

1. **Header Validation:** The system checks that **all required headers exist** in the first row
   - Missing headers result in immediate rejection
   - Validation happens before any data processing

2. **Data Presence:** Each row must have valid values for all required fields
   - Empty or null values for required fields are rejected
   - Invalid rows are skipped and logged

3. **Data Type Validation:**
   - Numbers must be valid numeric values
   - Dates must be valid Jalali or Gregorian dates
   - Status must be convertible to boolean

**Date Format:** Supports Jalali (Persian) dates in YYYY-MM-DD format. The system automatically calculates `warrantyEndDate` from `warrantyStartDate` + `warrantyMonths`.

---

## Security & Limitations

### File Validation
- Only Excel files allowed (.xlsx, .xls)
- Maximum file size: 10 MB
- MIME type validation

### Rate Limiting
- Maximum 10 requests per minute per IP
- Prevents abuse and ensures fair resource usage

### Duplicate Prevention

The system implements a **three-layer duplicate prevention mechanism**:

1. **In-Memory Deduplication:**
   - Before database operations, products are deduplicated by `productCode`
   - Only the first occurrence of each `productCode` is kept
   - Reduces unnecessary database operations

2. **Database Unique Index:**
   - MongoDB enforces a unique index on the `productCode` field
   - Prevents duplicates at the database level

3. **Upsert Strategy:**
   - Uses MongoDB `bulkWrite` with `updateOne` and `upsert: true`
   - If a product with the same `productCode` exists, it's **updated** (not duplicated)
   - If it doesn't exist, it's **inserted** as new
   - **Result:** Duplicate products are never stored in the database

**Important:** Products with the same `productCode` will always update existing records rather than create duplicates.

### Error Handling
- Comprehensive error catching at each stage
- Detailed logging for debugging
- User-friendly error messages

---

## Logging

All import operations are logged with unique `importId`:

```
[info]: Import started {importId, fileName, fileSize}
[info]: Reading Excel file {importId}
[info]: Excel file read successfully {importId, totalRows}
[info]: Mapping Excel rows to products {importId}
[info]: Mapping completed {importId, mappedProductsCount, skippedRows}
[info]: Validating products {importId}
[info]: Validation completed {importId, validProductsCount, invalidProductsCount}
[info]: Saving categories to database {importId}
[info]: Categories saved successfully {importId}
[info]: Saving subcategories to database {importId}
[info]: Subcategories saved successfully {importId}
[info]: Saving products to database {importId}
[info]: Products saved successfully {importId}
[info]: Import completed successfully {importId}
```

**Log Locations:**
- Console (colored output)
- `logs/combined.log` (all logs)
- `logs/error.log` (errors only)

---

## Performance Considerations

### Bulk Operations
- Uses MongoDB `bulkWrite` for efficient database operations
- Reduces round trips to database

### In-Memory Processing
- File processed in memory (faster for files < 10MB)
- Deduplication happens before database operations

### Ordered vs Unordered
- Uses `ordered: false` in bulkWrite
- Continues processing even if individual operation fails

---

## Data Flow & Business Logic

### Standardized Input Format

This API is designed for a specific use case where:
- **Source data** always arrives in a consistent Excel format
- **Headers** are fixed and known (Persian column names)
- **Data structure** is standardized across all imports

The system validates that incoming Excel files match this expected structure before processing, ensuring data consistency and reliability.

### Processing Workflow

1. **File Receipt:** Excel file uploaded via multipart/form-data
2. **Structure Validation:** System verifies all required headers are present
3. **Data Extraction:** Excel rows are read and mapped to product objects
4. **Data Validation:** Each product is validated for required fields and data types
5. **Deduplication:** Products are deduplicated by `productCode` in memory
6. **Category/Subcategory Processing:** Categories and subcategories are created if they don't exist
7. **Product Upsert:** Products are inserted (new) or updated (existing) based on `productCode`
8. **Response:** Detailed statistics about the import operation

### Data Persistence Rules

- **Categories:** Normalized and stored with unique names
- **Subcategories:** Stored with category references, unique per category
- **Products:**
  - **New products:** Inserted into database
  - **Existing products (same productCode):** Updated with new data
  - **Duplicate products in same file:** Only first occurrence is saved

---

## Summary

This endpoint imports product data from Excel files with:
- ✅ **Fixed structure validation** - Ensures required headers are always present
- ✅ **Automatic duplicate prevention** - Three-layer mechanism prevents duplicates
- ✅ **Comprehensive data validation** - Validates headers, fields, and data types
- ✅ **Upsert strategy** - Updates existing products instead of duplicating
- ✅ **Support for Jalali dates** - Native Persian calendar support
- ✅ **Efficient bulk operations** - Optimized database operations
- ✅ **Comprehensive logging** - Full audit trail of import operations
- ✅ **Rate limiting protection** - Prevents abuse and ensures stability

**Use Case:** Bulk import of standardized product catalogs from Excel spreadsheets with guaranteed data consistency and duplicate prevention.

---

## Key System Behaviors & Implementation Details

### Data Mapping Process

The system maps Persian Excel headers to internal database fields:

| Excel Header (Persian) | Internal Field | Transformation |
|------------------------|----------------|----------------|
| شناسه کالا | `productCode` | Trimmed string |
| نام | `name` | Trimmed string |
| وضعیت | `status` | Boolean (فعال = true, other = false) |
| دسته اصلی | `category` | Normalized name → Category ObjectId |
| زیردسته | `subcategory` | Normalized name → Subcategory ObjectId |
| قیمت / قیمت  | `price` | Number |
| شروع گارانتی | `warrantyStartDate` | Jalali string → Gregorian Date |
| مدت گارانتی (ماه) | `warrantyMonths` | Number → Used to calculate end date |
| آمپر | `amp` | Number |

**Note:** `warrantyEndDate` is **calculated**, not read directly from Excel. It's computed as `warrantyStartDate + warrantyMonths`.

### Name Normalization Strategy

**Purpose:** Ensure data consistency when category/subcategory names have slight variations (spaces, casing, etc.)

**Process:**
1. Convert to lowercase
2. Trim leading/trailing whitespace
3. Replace multiple spaces with single space
4. Compare normalized names for uniqueness

**Example:**
- "برق" → normalized: "برق"
- "برق " → normalized: "برق"
- "  برق  " → normalized: "برق"
- All three are treated as the same category

### Error Handling Strategy

**Validation Errors:**
- Missing headers → Import fails immediately (400 error)
- Invalid data in rows → Invalid rows are skipped, valid rows continue processing
- Missing required fields → Row is marked invalid and skipped
- Invalid date format → Row is marked invalid and skipped

**Database Errors:**
- Unique constraint violations → Handled by upsert logic (updates instead of errors)
- Connection errors → Returns 500 error with detailed logging

**Logging:**
- All errors are logged with context (importId, row number, error details)
- Invalid rows are logged but don't stop the import process
- Success/failure statistics are returned in the response

### Transaction Behavior

**Note:** This system does **not** use database transactions. Each import operation:
- Processes categories independently
- Processes subcategories independently
- Processes products independently

**Implications:**
- If product save fails, categories/subcategories remain saved
- Partial imports are possible (some products may succeed, others fail)
- The `ordered: false` option in `bulkWrite` ensures one failed product doesn't stop others

### Response Statistics Explained

The response includes detailed statistics:

- **matchedCount:** Number of existing records found in database (same `productCode`)
- **upsertedCount:** Number of new records inserted
- **modifiedCount:** Number of existing records updated

**Interpretation:**
- High `matchedCount` + `modifiedCount` = Update operation (products already existed)
- High `upsertedCount` = Insert operation (new products added)
- `matchedCount` + `upsertedCount` + `modifiedCount` = Total products processed

### Performance Characteristics

**Memory Usage:**
- Excel file is loaded entirely into memory
- All products are processed in memory before database write
- Deduplication happens in memory (Map data structure)

**Database Operations:**
- Uses `bulkWrite` for efficient batch operations
- Single database round trip for all products (not per-product)
- Upsert operations are atomic per document

**Scalability:**
- File size limit: 10 MB
- Rate limit: 10 requests/minute
- For larger datasets, consider splitting into multiple files

### System Assumptions

1. **Fixed Excel Structure:** The system assumes Excel files always have the same headers
2. **Persian Headers:** Headers are expected in Persian/Farsi language
3. **Jalali Dates:** Warranty dates are expected in Jalali (Persian) calendar format
4. **Product Code Uniqueness:** `productCode` is the primary identifier for products
5. **Category Hierarchy:** Categories and subcategories form a two-level hierarchy
