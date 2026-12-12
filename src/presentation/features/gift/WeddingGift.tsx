import React from 'react';
import { BankAccount } from './BankAccount';
import { GiftAddress } from './GiftAddress';
import styles from './WeddingGift.module.css';

export function WeddingGift(): JSX.Element {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>Wedding Gift</h2>
      </div>

      <div className={styles.bankGrid}>
        <BankAccount
          bankName="Bank BRI"
          accountName="Asrin"
          accountNumber="305601048504535"
          bankLogo="/assets/icon/bri.webp"
        />
        <BankAccount
          bankName="Bank BCA"
          accountName="Al Faathir Rasyid Sulaiman"
          accountNumber="7912053256"
          bankLogo="/assets/icon/bca.webp"
        />
      </div>

      <div className={styles.addressContainer}>
        <GiftAddress
          recipientName="Asrin & Lala"
          phone="0853-3302-7973"
          address="Bojonggede Parc Blok D1, Jl. Raya Bojong Gede No.47, Waringin Jaya, Kecamatan Bojonggede, Kabupaten Bogor, Jawa Barat 16920"
          mapsUrl="https://maps.app.goo.gl/dZCiWH7WK4JX8HQj7"
        />
      </div>
    </section>
  );
}
