export default function formatPhoneNumber(phone: string): string {
   const digits = phone.replace(/\D/g, "");

   if (digits.length !== 10) {
       throw new Error("Số điện thoại không hợp lệ");
   }

   return `${digits.slice(0, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
}


