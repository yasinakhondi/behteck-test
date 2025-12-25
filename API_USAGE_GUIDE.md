# 📚 راهنمای استفاده از API Products

## 🎯 Endpoint اصلی

```
GET /api/products
```

**Base URL:** `http://localhost:3000/api/products`

---

## 📋 تمام Query Parameters

### 1. Pagination (صفحه‌بندی)

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `page` | Number | ❌ | `1` | شماره صفحه (شروع از 1) |
| `limit` | Number | ❌ | `10` | تعداد محصولات در هر صفحه (حداکثر 100) |

**مثال:**
```
GET /api/products?page=2&limit=20
```

---

### 2. Search (جستجو)

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `search` | String | ❌ | جستجو در 4 فیلد: name, productCode, category name, subcategory name |

**مثال:**
```
GET /api/products?search=laptop
GET /api/products?search=120
```

---

### 3. Filters (فیلترها)

#### Category Filter
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `categoryIds` | String or Array | ❌ | ID دسته‌بندی (می‌توانید چند تا بفرستید) |

**مثال:**
```
GET /api/products?categoryIds=507f1f77bcf86cd799439011
GET /api/products?categoryIds=507f1f77bcf86cd799439011&categoryIds=507f1f77bcf86cd799439012
```

#### Subcategory Filter
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `subcategoryIds` | String or Array | ❌ | ID زیردسته‌بندی (می‌توانید چند تا بفرستید) |

**مثال:**
```
GET /api/products?subcategoryIds=507f191e810c19729de860ea
```

#### Status Filter
| Parameter | Type | Required | Values | Description |
|-----------|------|----------|--------|-------------|
| `status` | String | ❌ | `"true"` یا `"false"` | وضعیت محصول (فعال/غیرفعال) |

**مثال:**
```
GET /api/products?status=true
GET /api/products?status=false
```

#### Price Range Filter
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `minPrice` | Number | ❌ | حداقل قیمت |
| `maxPrice` | Number | ❌ | حداکثر قیمت |

**مثال:**
```
GET /api/products?minPrice=1000000
GET /api/products?maxPrice=5000000
GET /api/products?minPrice=1000000&maxPrice=5000000
```

#### Amperage Range Filter
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `minAmper` | Number | ❌ | حداقل آمپر |
| `maxAmper` | Number | ❌ | حداکثر آمپر |

**مثال:**
```
GET /api/products?minAmper=50
GET /api/products?maxAmper=200
GET /api/products?minAmper=50&maxAmper=200
```

#### Warranty Active Filter
| Parameter | Type | Required | Values | Description |
|-----------|------|----------|--------|-------------|
| `warrantyActive` | String | ❌ | `"true"` | فقط محصولاتی که warranty فعال دارند |

**مثال:**
```
GET /api/products?warrantyActive=true
```

#### Warranty Start Date Range
| Parameter | Type | Required | Format | Description |
|-----------|------|----------|--------|-------------|
| `warrantyStartDate.from` | Date | ❌ | ISO8601 | تاریخ شروع از |
| `warrantyStartDate.to` | Date | ❌ | ISO8601 | تاریخ شروع تا |

**مثال:**
```
GET /api/products?warrantyStartDate.from=2024-01-01T00:00:00.000Z
GET /api/products?warrantyStartDate.to=2024-12-31T23:59:59.999Z
GET /api/products?warrantyStartDate.from=2024-01-01&warrantyStartDate.to=2024-12-31
```

#### Warranty End Date Range
| Parameter | Type | Required | Format | Description |
|-----------|------|----------|--------|-------------|
| `warrantyEndDate.from` | Date | ❌ | ISO8601 | تاریخ پایان از |
| `warrantyEndDate.to` | Date | ❌ | ISO8601 | تاریخ پایان تا |

**مثال:**
```
GET /api/products?warrantyEndDate.from=2024-01-01T00:00:00.000Z
GET /api/products?warrantyEndDate.to=2024-12-31T23:59:59.999Z
```

---

### 4. Sorting (مرتب‌سازی)

| Parameter | Type | Required | Values | Default | Description |
|-----------|------|----------|--------|---------|-------------|
| `sortBy` | String | ❌ | `amp`, `price`, `createdAt`, `warrantyStartDate`, `warrantyEndDate` | `createdAt` | فیلد مرتب‌سازی |
| `sortOrder` | String | ❌ | `asc`, `desc` | `desc` | ترتیب (صعودی/نزولی) |

**مثال:**
```
GET /api/products?sortBy=price&sortOrder=asc
GET /api/products?sortBy=createdAt&sortOrder=desc
```


---

## 💡 مثال‌های کاربردی

### مثال 1: گرفتن لیست ساده (صفحه اول)
```
GET /api/products
```
یا
```
GET /api/products?page=1&limit=10
```

---

### مثال 2: فیلتر بر اساس Category
```
GET /api/products?categoryIds=507f1f77bcf86cd799439011
```

---

### مثال 3: فیلتر بر اساس قیمت
```
GET /api/products?minPrice=1000000&maxPrice=5000000
```

---

### مثال 4: جستجو
```
GET /api/products?search=laptop
```

---

### مثال 5: چند فیلتر با هم
```
GET /api/products?categoryIds=507f1f77bcf86cd799439011&status=true&minPrice=1000000&maxPrice=5000000
```

---

### مثال 6: مرتب‌سازی بر اساس قیمت
```
GET /api/products?sortBy=price&sortOrder=asc
```

---

### مثال 7: Query کامل (همه چیز)
```
GET /api/products?page=2&limit=20&categoryIds=507f1f77bcf86cd799439011&status=true&minPrice=1000000&maxPrice=5000000&minAmper=50&maxAmper=200&warrantyActive=true&sortBy=price&sortOrder=desc
```

---

### مثال 8: فقط محصولات با warranty فعال
```
GET /api/products?warrantyActive=true
```

---

### مثال 9: فیلتر بر اساس تاریخ warranty
```
GET /api/products?warrantyStartDate.from=2024-01-01&warrantyStartDate.to=2024-12-31
```

---

### مثال 10: چند Category
```
GET /api/products?categoryIds=507f1f77bcf86cd799439011&categoryIds=507f1f77bcf86cd799439012
```

---


---

### cURL

```bash
# ساده
curl http://localhost:3000/api/products

# با فیلتر
curl "http://localhost:3000/api/products?categoryIds=507f1f77bcf86cd799439011&minPrice=1000000&maxPrice=5000000"

# با جستجو
curl "http://localhost:3000/api/products?search=laptop"

# با مرتب‌سازی
curl "http://localhost:3000/api/products?sortBy=price&sortOrder=asc"
```

---

### Postman

1. Method: `GET`
2. URL: `http://localhost:3000/api/products`
3. در تب **Params**، query parameters را اضافه کنید:
   - Key: `page`, Value: `1`
   - Key: `limit`, Value: `10`
   - Key: `categoryIds`, Value: `507f1f77bcf86cd799439011`
   - ...

---

## ⚠️ نکات مهم

1. **Rate Limiting**: حداکثر 10 request در دقیقه برای هر IP

2. **Validation**:
   - `page` باید ≥ 1 باشد
   - `limit` باید بین 1 تا 100 باشد
   - `categoryIds` و `subcategoryIds` باید MongoDB ObjectId معتبر باشند
   - تاریخ‌ها باید فرمت ISO8601 باشند

3. **مثال خطا:**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "msg": "Limit must be between 1 and 100",
      "param": "limit"
    }
  ]
}
```

4. **فیلترها با AND کار می‌کنند:**
   - یعنی اگر `categoryIds` و `status` و `minPrice` بفرستید، فقط محصولاتی که **همه** این شرایط را دارند برگردانده می‌شوند

   **مثال عملی:**
   ```
   GET /api/products?categoryIds=694c71f20d5ea9975453c492&status=true&minPrice=80000000&maxPrice=100000000
   ```

   **نتیجه:** فقط محصولاتی که:
   - ✅ در category با ID `694c71f20d5ea9975453c492` هستند
   - ✅ **و** status آن‌ها true است
   - ✅ **و** قیمت آن‌ها بین 80,000,000 تا 100,000,000 است

   **اگر محصولی یکی از این شرایط را نداشته باشد، برگردانده نمی‌شود.**

   **مثال واقعی:**
   - Product A: category=123, status=true, price=90M → ✅ برگردانده می‌شود
   - Product B: category=123, status=false, price=90M → ❌ برگردانده نمی‌شود (status=false)
   - Product C: category=123, status=true, price=50M → ❌ برگردانده نمی‌شود (price کمتر از min)
   - Product D: category=456, status=true, price=90M → ❌ برگردانده نمی‌شود (category متفاوت)

5. **جستجو با OR کار می‌کند:**
   - اگر `search=laptop` بزنید، محصولاتی که **یکی از** این فیلدها شامل "laptop" باشد برگردانده می‌شود

   **مثال عملی:**
   ```
   GET /api/products?search=120
   ```

   **نتیجه:** محصولاتی که **یکی از این موارد** شامل "120" باشد:
   - ✅ Product name شامل "120" باشد (مثلاً: "120 آمپر N new Armo")
   - ✅ **یا** Product code شامل "120" باشد (مثلاً: "ABC120XYZ")
   - ✅ **یا** Category name شامل "120" باشد
   - ✅ **یا** Subcategory name شامل "120" باشد

   **حتی اگر فقط یکی از این فیلدها match کند، محصول برگردانده می‌شود.**

   **مثال واقعی:**
   - Product A: name="120 آمپر", code="ABC123" → ✅ برگردانده می‌شود (name شامل 120)
   - Product B: name="100 آمپر", code="120XYZ" → ✅ برگردانده می‌شود (code شامل 120)
   - Product C: name="100 آمپر", code="ABC123", category="120 Watt" → ✅ برگردانده می‌شود (category شامل 120)

   **ترکیب Search با Filters:**
   ```
   GET /api/products?search=120&status=true&minPrice=80000000
   ```
   این query می‌گوید:
   - جستجو در 4 فیلد برای "120" (OR)
   - **و** status باید true باشد (AND)
   - **و** price باید ≥ 80M باشد (AND)

---

## 🎯 مثال‌های واقعی

### سناریو 1: صفحه محصولات فروشگاه
```
GET /api/products?page=1&limit=12&status=true&sortBy=createdAt&sortOrder=desc
```

### سناریو 2: جستجو در سایت
```
GET /api/products?search=laptop&page=1&limit=10
```

### سناریو 3: فیلتر محصولات
```
GET /api/products?categoryIds=507f1f77bcf86cd799439011&minPrice=1000000&maxPrice=5000000&status=true
```

### سناریو 4: محصولات با warranty فعال
```
GET /api/products?warrantyActive=true&page=1&limit=10
```

### سناریو 5: مرتب‌سازی بر اساس قیمت
```
GET /api/products?sortBy=price&sortOrder=asc&page=1&limit=20
```

---

## ✅ خلاصه

| ویژگی | Parameter | مثال |
|-------|-----------|------|
| Pagination | `page`, `limit` | `?page=2&limit=20` |
| Search | `search` | `?search=laptop` |
| Category | `categoryIds` | `?categoryIds=123` |
| Subcategory | `subcategoryIds` | `?subcategoryIds=456` |
| Status | `status` | `?status=true` |
| Price | `minPrice`, `maxPrice` | `?minPrice=1000&maxPrice=5000` |
| Amperage | `minAmper`, `maxAmper` | `?minAmper=50&maxAmper=200` |
| Warranty Active | `warrantyActive` | `?warrantyActive=true` |
| Warranty Dates | `warrantyStartDate.from/to` | `?warrantyStartDate.from=2024-01-01` |
| Sorting | `sortBy`, `sortOrder` | `?sortBy=price&sortOrder=asc` |

---

**تمام! حالا می‌توانید از API استفاده کنید.** 🚀

