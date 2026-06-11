export interface Book {
    id: string;
    title: string;
    author: string;
    isbn: string;
    quantity: number;
    available: number;
}
export interface Member {
    id: string;
    name: string;
    email: string;
    joinDate: string;
}
export interface Loan {
    id: string;
    bookId: string;
    memberId: string;
    loanDate: string;
    dueDate: string;
    returnDate?: string;
}
