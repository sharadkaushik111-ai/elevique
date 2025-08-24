import '@/styles/globals.css';
import Head from 'next/head';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/router';

export default function MyApp({ Component, pageProps }) {
  const router = useRouter();
  return (
    <>
      <Head>
        <title>Elevique – Cinematic AI Ads</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Cinematic AI Ads that Sell – micro-ads, growth campaigns, and hero films for D2C & premium brands." />
      </Head>
      <AnimatePresence mode="wait">
        <motion.div
          key={router.asPath}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
        >
          <Component {...pageProps} />
        </motion.div>
      </AnimatePresence>
    </>
  );
}
