// Tính năng: Nhập Modules (Importing)
import Audiobook from './Audiobook.js';
import { generateBookId } from './utils.js';

// Tính năng: Object Protection (Immutability)
// Ngăn chặn hoàn toàn việc thêm, xóa hoặc sửa đổi cấu hình
const libraryConfig = {
    theme: "dark",
    maxBooks: 1000
};
Object.freeze(libraryConfig); 

console.log("--- BẮT ĐẦU DEMO ---");
// Thử thay đổi config sẽ không có tác dụng (hoặc báo lỗi nếu ở 'strict mode')
//libraryConfig.theme = "light"; 
console.log(`Cấu hình thư viện (Đã đóng băng): Giao diện ${libraryConfig.theme}`);

// Tính năng: Promises & Tự tạo API giả lập (Mocking Async)
// Đại diện cho một tác vụ có độ trễ (như gọi DB hoặc Fetch API)
const fetchLibraryData = () => {
    return new Promise((resolve, reject) => {
        console.log("Đang tải dữ liệu từ máy chủ...");
        setTimeout(() => {
            resolve({ title: "JavaScript Nâng Cao", author: "John Doe", duration: 320 });
            // Có thể dùng reject("Lỗi mạng") để test trạng thái thất bại
        }, 2000); 
    });
};

// Tính năng: Async / Await
// Giúp viết code bất đồng bộ trông gọn gàng như code đồng bộ
const initApp = async () => {
    try {
        // Chương trình sẽ "tạm dừng" tại đây cho đến khi Promise được giải quyết
        const data = await fetchLibraryData(); 
        console.log("Tải dữ liệu thành công!");

        // Khởi tạo đối tượng từ Class
        const myBook = new Audiobook(data.title, data.author, data.duration);
        
        // Sử dụng Closure để cấp ID
        myBook.id = generateBookId();
        console.log(`ID sách mới được cấp: ${myBook.id}`);

        // Kích hoạt Getter & Phương thức
        myBook.displayInfo();
        myBook.play(); // Kế thừa từ class Media

        // Kích hoạt Setter
        myBook.authorName = "Jane Smith";
        console.log(`Tác giả sau khi cập nhật (qua Setter): ${myBook.authorName}`);

        // Tính năng: Call, Apply, Bind
        // Hàm độc lập không có sẵn thuộc tính 'title'
        function printBadge(prefix) {
            console.log(`${prefix}: ${this.title}`); 
        }
        
        // Dùng bind() để ép 'this' trỏ vào đối tượng myBook
        const boundLogger = printBadge.bind(myBook);
        boundLogger("🏷️ Nhãn thư viện"); 

    } catch (error) {
        console.error("Đã xảy ra lỗi:", error);
    }
};

// Khởi chạy ứng dụng
initApp();