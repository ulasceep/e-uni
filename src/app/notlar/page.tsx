import { redirect } from "next/navigation";

// "Konu anlatımları" ayrı sayfası kaldırıldı: konu anlatımları her dersin hafta listesinde
export default function Notlar() {
  redirect("/dersler");
}
