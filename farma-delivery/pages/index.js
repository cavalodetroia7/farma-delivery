import Head from 'next/head';
import dynamic from 'next/dynamic';

const FarmaDelivery = dynamic(() => import('../components/FarmaDelivery'), { ssr: false });

export default function Home() {
  return (
    <>
      <Head>
        <title>Farma Delivery</title>
      </Head>
      <main>
        <FarmaDelivery />
      </main>
    </>
  );
}
