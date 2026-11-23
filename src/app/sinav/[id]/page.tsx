import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";
import { dersGetir, sinavGetir } from "@/lib/depo";
import { acikSoru, sinavSorulari } from "@/lib/sinav";
import SinavEkrani from "./SinavEkrani";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sınav · e-üni", robots: { index: false } };

export default async function SinavSayfasi({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sinav = await sinavGetir(id);
  if (!sinav) notFound();
  if (sinav.durum === "bitti") redirect(`/sinav/${id}/sonuc`);

  const [ders, sorular] = await Promise.all([dersGetir(sinav.dersId), sinavSorulari(sinav)]);
  return (
    <SinavEkrani
      sinavId={sinav.id}
      dersAdi={ders?.ad ?? ""}
      bitis={sinav.bitis}
      sunucuZamani={new Date().toISOString()}
      sorular={sorular.map(acikSoru)}
      not={sinav.not}
    />
  );
}
