
export default function vietnameseOfRole(role: string): string {
    switch(role) {
        case "collaborator":
           return "Cộng tác viên";
        case "admin": 
           return "Admin";
        case "user":
           return "Người dùng";
        default:
           return "Unidentified"
    }
}
