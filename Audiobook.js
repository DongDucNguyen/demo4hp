// Lớp cha (Parent Class)
class Media {
    constructor(title) {
        this.title = title;
    }
    
    play() {
        console.log(`Đang phát: ${this.title}`);
    }
}

// Tính năng: Lớp kế thừa (Class Inheritance)
// Default Export: Chỉ xuất ra một thành phần chính mỗi file
export default class Audiobook extends Media {
    constructor(title, author, duration) {
        super(title); // super() bắt buộc phải gọi trước khi dùng 'this' trong lớp con
        this._author = author; // Dùng dấu '_' quy ước đây là thuộc tính nội bộ
        this.duration = duration;
    }

    // Tính năng: Object Getters and Setters
    // Tự động chạy khi đọc thuộc tính (vd: book.authorName)
    get authorName() {
        return this._author.toUpperCase(); 
    }

    // Tự động chạy khi gán giá trị (vd: book.authorName = 'New Name')
    set authorName(newName) {
        if(newName.length > 2) {
            this._author = newName;
        } else {
            console.log("Tên tác giả quá ngắn!");
        }
    }

    // Tính năng: Arrow Functions & 'this'
    // Arrow function tự động kế thừa ngữ cảnh 'this' từ scope bao quanh nó
    displayInfo = () => {
        console.log(`Sách nói: ${this.title} | Tác giả: ${this.authorName} | Thời lượng: ${this.duration} phút`);
    }
}