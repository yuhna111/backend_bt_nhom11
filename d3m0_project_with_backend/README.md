
  # D3M0 - 3X4M

  This is a code bundle for D3M0 - 3X4M. The original project is available at https://www.figma.com/design/pitRC4VkdvoTFhWCMXiLEl/D3M0---3X4M.

  ## Running the code

  Run `npm i` to install the dependencies.

  Run `npm run dev` to start the development server.
  
## Backend đã bổ sung

Project đã được thêm thư mục `backend/` dùng **NodeJS + Express + MySQL** theo mô hình gần MVC.

Chạy frontend:

```bash
npm install
npm run dev
```

Chạy backend:

```bash
cd backend
npm install
cp .env.example .env
# sửa thông tin MySQL trong .env
# chạy database/schema.sql và database/seed.sql trong MySQL
npm run dev
```

Tài liệu backend nằm tại:

```txt
backend/README.md
backend/docs/API.md
backend/docs/MVC.md
```
