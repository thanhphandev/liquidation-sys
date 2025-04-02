export default function vietnameseOfRole(role: string| null | undefined): string {
    if(!role) return "";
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
