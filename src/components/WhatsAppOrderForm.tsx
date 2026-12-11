"use client";

import { FormEvent } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { ORDER_CATEGORIES } from "@/data/factoryData";
import styles from "@/styles/home.module.css";

function getLocalGreeting(hour: number) {
  if (hour >= 4 && hour < 11) return "pagi";
  if (hour >= 11 && hour < 15) return "siang";
  if (hour >= 15 && hour < 18) return "sore";
  return "malam";
}

export default function WhatsAppOrderForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const brand = String(formData.get("brand") ?? "").trim();
    const category = String(formData.get("category") ?? "").trim();
    const quantity = String(formData.get("quantity") ?? "").trim();
    const reference = String(formData.get("reference") ?? "").trim();
    const greeting = getLocalGreeting(new Date().getHours());

    const message = [
      `Selamat ${greeting}, tim Makloon Sepatu.`,
      "",
      "Saya ingin konsultasi pembuatan sepatu / request sampel.",
      "",
      `Nama pemesan: ${name}`,
      `Brand / perusahaan: ${brand}`,
      `Kategori sepatu: ${category}`,
      `Estimasi jumlah: ${quantity} pasang`,
      `Catatan / link referensi: ${reference || "-"}`,
    ].join("\n");

    const phoneNumber = "6285111605776"; // Hanya angka, tanpa + atau -
const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <section id="order" className={styles.orderSection}>
      <div className={styles.orderContainer}>
        <div className={styles.orderIntro}>
          <p className={styles.orderEyebrow}>Mulai proyek sepatu Anda</p>
          <h2 className={styles.orderTitle}>
            Dari ide jadi sampel.
            <br />
            Kita mulai hari ini.
          </h2>
          <p className={styles.orderDescription}>
            Isi kebutuhan awal Anda. Pesan akan dirapikan otomatis dan
            diteruskan ke WhatsApp agar tim kami bisa menindaklanjuti.
          </p>
          <div className={styles.orderPrompt}>
            <MessageCircle size={19} aria-hidden="true" />
            <span>Respons langsung melalui WhatsApp</span>
          </div>
        </div>

        <form className={styles.orderForm} onSubmit={handleSubmit}>
          <div className={styles.formHeading}>
            <span>REQUEST FORM</span>
            <span>01 — 05</span>
          </div>

          <div className={styles.formGrid}>
            <div className={styles.formField}>
              <label htmlFor="order-name">Nama pemesan</label>
              <input
                id="order-name"
                name="name"
                type="text"
                placeholder="Nama lengkap"
                autoComplete="name"
                required
              />
            </div>
            <div className={styles.formField}>
              <label htmlFor="order-brand">Nama brand / perusahaan</label>
              <input
                id="order-brand"
                name="brand"
                type="text"
                placeholder="Nama brand atau perusahaan"
                autoComplete="organization"
                required
              />
            </div>
            <div className={styles.formField}>
              <label htmlFor="order-category">Kategori sepatu</label>
              <select id="order-category" name="category" defaultValue="" required>
                <option value="" disabled>Pilih kategori</option>
                {ORDER_CATEGORIES.map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            <div className={styles.formField}>
              <label htmlFor="order-quantity">Estimasi jumlah pasang</label>
              <input
                id="order-quantity"
                name="quantity"
                type="number"
                min="1"
                step="1"
                placeholder="Contoh: 300"
                inputMode="numeric"
                required
              />
            </div>
            <div className={`${styles.formField} ${styles.formFieldWide}`}>
              <label htmlFor="order-reference">Catatan / link referensi desain</label>
              <textarea
                id="order-reference"
                name="reference"
                rows={3}
                placeholder="Ceritakan kebutuhan, material, target waktu, atau tautan referensi..."
              />
            </div>
          </div>

          <button type="submit" className={styles.orderSubmit}>
            Konsultasi & kirim ke WhatsApp
            <ArrowUpRight size={17} aria-hidden="true" />
          </button>
          <p className={styles.formPrivacy}>
            Tombol akan membuka WhatsApp dengan detail pesanan yang sudah terisi.
          </p>
        </form>
      </div>
    </section>
  );
}
