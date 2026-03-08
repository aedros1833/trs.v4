import Head from "next/head";
export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>TheRealSyllabus</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#030303" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
