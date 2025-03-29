export default function vietnameseOfRole(role: string): string {
    switch(role) {
        case "collaborator":
           return "Cộng tác viên";
        case "admin": 
           return "Quản trị viên";
        case "staff":
           return "Nhân viên";
        default:
           return "Unidentified"
    }
}
