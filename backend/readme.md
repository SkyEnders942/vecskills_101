<!-- 3 -->
# Auth API 
- **GET /api/auth/me** รับข้อมูลผู้ใช้
- **POST /api/auth/login** เข้าสู่ระบบ
- **POST /api/auth/logout** ออกจากระบบ

<!-- 6 -->
# ระบบเเจ้งซ่อม API
- **GET /api/submissions/me** รับข้อมูลเเจ้งซ่อมของผู้ใช้
- **GET /api/submissions** รับข้อมูลเเจ้งซ่อมของผู้ใช้ทั้งหมด
    - Query
        - search สำหรับค้นหา
        - status กรองสถานะ

- **POST /api/submissions** สร้างข้อมูลเเจ้งซ่อม
    - Body
        - title หัวข้อเเจ้ง
        - description คำอธิบาย/รายละเอียด

- **PUT /api/submissions/:submissionI** เเก้ไขข้อมูลเเจ้งซ่อม
    - Body
        - title หัวข้อเเจ้ง
        - description คำอธิบาย/รายละเอียด

- **DELETE /api/submissions/:submissionId** ลบข้อมูลเเจ้งซ่อม

- **PATCH /api/submissions/review/:submissionId**
    - Body
        - status อัพเดทสถานะการซ่อม
        - message ข้อความเเจ้งตอบกลับ
        - note หมายเหตุ

<!-- 2 -->
# API อัพโหลดไฟล์
- **POST /api/submissions/:submissionId/attachment**
    - Body 
        <!-- - submissionId รหัสการเเจ้งซ่อม -->
        - file ไฟล์เเนบ

- **PUT /api/submissions/:submissionId/attachment**
    - Body 
        <!-- - submissionId รหัสการเเจ้งซ่อม -->
        - file ไฟล์เเนบ

<!-- 4 -->
# Users API
- **GET /api/users/** รับข้อมูลผู้ใช้ทั้งหมด
- **POST /api/users/** สร้างผู้ใช้ใหม่
    - Body
        - fullname ชื่อนาม-สกุล
        - username ชื่อผู้ใช้
        - password รหัสผ่าน
        - role ระดับ

- **PUT /api/users/:userId** เปลี่ยนเเปลงข้อมูลผู้ใช้
    - Body
        - fullname ชื่อนาม-สกุล
        - username ชื่อผู้ใช้
        - role ระดับ

- **DELETE /api/users/:userId** ลบผู้ใช้

<!-- 1 -->
# IOT API
- **GET /api/iot** รับข้อมูล IOT 


<!-- รวมทั้งหมด 16 API -->