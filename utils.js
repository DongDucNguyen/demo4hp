// Tính năng: Closures (Data Privacy)
// Hàm này ghi nhớ biến 'count' ngay cả khi đã chạy xong, giúp tạo ID duy nhất.
export function createIdGenerator() {
    let count = 0; // Biến private, không thể truy cập từ bên ngoài
    return () => ++count; // Hàm mũi tên (Arrow function)
}

// Khai báo Named Export
export const generateBookId = createIdGenerator();