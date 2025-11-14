import Head from 'next/head'
import styles from '../styles/Home.module.css'

export default function Home() {
  const handleContactClick = () => {
    window.location.href = 'mailto:sales@applesubscriptions.xyz'
  }

  return (
    <div className={styles.container}>
      <Head>
        <title>Apple Subscription Manager | Professional Subscription Services</title>
        <meta name="description" content="Expert Apple subscription management services. Streamline your Apple services and subscriptions with our professional solutions." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.logoContainer}>
            <svg 
              className={styles.appleLogo}
              viewBox="0 0 814 1000" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 68.8-87.5 137.1-157.4 137.1-67.6 0-84.7-44.1-157.4-44.1-72.7 0-91.1 44.1-157.4 44.1-69.9 0-114.6-68.3-157.4-137.1-48-70-68.1-138.7-68.7-141.9 4-1.3 134.2-53.8 134.2-202.2 0-128.3-102.4-186-108.2-190.5-5.8-4.5-47.1-7.1-47.1-7.1s-1.3-1.3-1.3-2.6c0-1.3.7-2.6 1.3-2.6 0 0 42.8-2.6 48.6-7.1 5.8-4.5 108.2-62.2 108.2-190.5 0-148.4-130.3-200.9-134.2-202.2.6-3.2 20.7-71.9 68.7-141.9 42.8-68.8 87.5-137.1 157.4-137.1 67.6 0 84.7 44.1 157.4 44.1 72.7 0 91.1-44.1 157.4-44.1 69.9 0 114.6 68.3 157.4 137.1 48 70 68.1 138.7 68.7 141.9-4 1.3-134.2 53.8-134.2 202.2 0 128.3 102.4 186 108.2 190.5 5.8 4.5 48.6 7.1 48.6 7.1s1.3 1.3 1.3 2.6c0 1.3-.7 2.6-1.3 2.6 0 0-42.8 2.6-48.6 7.1z" fill="#fff"/>
            </svg>
          </div>
          
          <h1 className={styles.title}>
            Apple Subscription Management
          </h1>
          
          <p className={styles.subtitle}>
            Professional subscription services for all your Apple needs
          </p>
        </section>

        <section className={styles.content}>
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>What We Do</h2>
            <p className={styles.sectionText}>
              We specialize in comprehensive Apple subscription management services. Our team helps individuals and businesses efficiently manage, organize, and optimize their Apple service subscriptions including iCloud, Apple Music, Apple TV+, Apple Arcade, and more.
            </p>
          </div>

          <div className={styles.features}>
            <div className={styles.featureCard}>
              <h3 className={styles.featureTitle}>Subscription Management</h3>
              <p className={styles.featureText}>
                Centralized management of all your Apple subscriptions in one place. Track renewals, manage billing, and optimize your service portfolio.
              </p>
            </div>

            <div className={styles.featureCard}>
              <h3 className={styles.featureTitle}>Cost Optimization</h3>
              <p className={styles.featureText}>
                Identify opportunities to reduce costs by analyzing your subscription usage and recommending the most cost-effective plans for your needs.
              </p>
            </div>

            <div className={styles.featureCard}>
              <h3 className={styles.featureTitle}>Expert Support</h3>
              <p className={styles.featureText}>
                Get professional assistance with subscription setup, troubleshooting, and ongoing management from our experienced team.
              </p>
            </div>
          </div>

          <div className={styles.ctaSection}>
            <h2 className={styles.ctaTitle}>Ready to Get Started?</h2>
            <p className={styles.ctaText}>
              Contact us today to learn how we can help streamline your Apple subscription management.
            </p>
            <button className={styles.contactButton} onClick={handleContactClick}>
              Contact Us
            </button>
            <p className={styles.emailText}>
              Email: <a href="mailto:sales@applesubscriptions.xyz" className={styles.emailLink}>sales@applesubscriptions.xyz</a>
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
