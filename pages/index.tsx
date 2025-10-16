import Head from 'next/head'
import styles from '../styles/Home.module.css'

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Apple Subscription Manager</title>
        <meta name="description" content="Manage your Apple subscriptions" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <div className={styles.logoContainer}>
          <svg 
            className={styles.appleLogo}
            viewBox="0 0 814 1000" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 68.8-87.5 137.1-157.4 137.1-67.6 0-84.7-44.1-157.4-44.1-72.7 0-91.1 44.1-157.4 44.1-69.9 0-114.6-68.3-157.4-137.1-48-70-68.1-138.7-68.7-141.9 4-1.3 134.2-53.8 134.2-202.2 0-128.3-102.4-186-108.2-190.5-5.8-4.5-47.1-7.1-47.1-7.1s-1.3-1.3-1.3-2.6c0-1.3.7-2.6 1.3-2.6 0 0 42.8-2.6 48.6-7.1 5.8-4.5 108.2-62.2 108.2-190.5 0-148.4-130.3-200.9-134.2-202.2.6-3.2 20.7-71.9 68.7-141.9 42.8-68.8 87.5-137.1 157.4-137.1 67.6 0 84.7 44.1 157.4 44.1 72.7 0 91.1-44.1 157.4-44.1 69.9 0 114.6 68.3 157.4 137.1 48 70 68.1 138.7 68.7 141.9-4 1.3-134.2 53.8-134.2 202.2 0 128.3 102.4 186 108.2 190.5 5.8 4.5 48.6 7.1 48.6 7.1s1.3 1.3 1.3 2.6c0 1.3-.7 2.6-1.3 2.6 0 0-42.8 2.6-48.6 7.1z" fill="#000"/>
          </svg>
        </div>
        
        <h1 className={styles.title}>
          Here we manage your Apple subscriptions
        </h1>
        
        <p className={styles.description}>
          Your one-stop solution for managing all your Apple services and subscriptions
        </p>
      </main>
    </div>
  )
}
